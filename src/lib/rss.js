import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { setTimeout as sleep } from "node:timers/promises";
import { readFile } from "node:fs/promises";
import { decodeEntities } from "./escape.js";

function unwrap(raw) {
  const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  if (cdata) return cdata[1].trim();
  // Tistory는 제목을 이중 인코딩한다(&amp;quot;). 엔티티가 남아 있으면 한 번 더 푼다.
  let text = decodeEntities(raw.trim());
  if (/&(#x?[0-9a-f]+|[a-z]+);/i.test(text)) text = decodeEntities(text);
  return text;
}

function tag(block, name) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  return m ? unwrap(m[1]) : "";
}

/** pubDate를 피드에 적힌 시간대 기준 YYYY-MM-DD 로 바꾼다 (UTC 변환으로 날짜가 밀리지 않도록). */
export function isoDate(value) {
  const t = Date.parse(value);
  if (Number.isNaN(t)) return null;
  const tz = value.trim().match(/([+-])(\d{2}):?(\d{2})$/);
  const offsetMin = tz ? (tz[1] === "-" ? -1 : 1) * (Number(tz[2]) * 60 + Number(tz[3])) : 0;
  return new Date(t + offsetMin * 60_000).toISOString().slice(0, 10);
}

/** RSS 2.0 <item> 목록을 { title, link, date } 로 파싱한다. 의존성 없는 최소 파서. */
export function parseRss(xml) {
  const items = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map((m) => m[1]);
  return items
    .map((block) => ({
      title: tag(block, "title"),
      link: tag(block, "link"),
      date: isoDate(tag(block, "pubDate")),
    }))
    .filter((it) => it.title && /^https?:\/\//.test(it.link));
}

function validatedPosts(xml) {
  const items = parseRss(xml);
  if (!items.length) throw Object.assign(new Error("no items parsed"), { code: "EMPTY_FEED" });
  return items;
}

function checkStatus(status) {
  if (status < 200 || status >= 300) {
    throw Object.assign(new Error(`HTTP ${status}`), { code: `HTTP_${status}` });
  }
}

async function fetchXml(url, timeoutMs) {
  const res = await fetch(url, {
    headers: { Accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.1" },
    signal: AbortSignal.timeout(timeoutMs),
  });
  checkStatus(res.status);
  return res.text();
}

const run = promisify(execFile);

async function curlXml(url) {
  // 응답 본문과 마지막 HTTP 상태 코드를 함께 받아 리다이렉트 이후의 상태를 확인한다.
  const { stdout } = await run("curl", [
    "--disable", "--silent", "--show-error", "--location", "--proto", "=https",
    "--connect-timeout", "20", "--max-time", "30", "--write-out", "\\n%{http_code}", "--", url,
  ], { maxBuffer: 10 * 1024 * 1024, timeout: 32000 });
  const boundary = stdout.lastIndexOf("\n");
  if (boundary < 0 || !/^\d{3}$/.test(stdout.slice(boundary + 1))) throw new Error("Invalid curl output");
  checkStatus(Number(stdout.slice(boundary + 1)));
  return stdout.slice(0, boundary);
}

const retryDelays = [1000, 2000, 4000];

export async function loadFeed({ url, file, timeoutMs = 15000, wait = sleep, onAttempt = () => {} }) {
  if (file) return validatedPosts(await readFile(file, "utf8"));
  const host = new URL(url).hostname;
  const limit = retryDelays.length + 1;
  for (let i = 0; i <= limit; i++) {
    const fallback = i === limit;
    const method = fallback ? "curl" : "fetch";
    const start = performance.now();
    let code = "OK";
    try {
      return validatedPosts(await (fallback ? curlXml(url) : fetchXml(url, timeoutMs)));
    } catch (err) {
      code = err.cause?.code || err.cause?.errors?.[0]?.code || err.code || err.name;
      if (typeof code === "number") code = fallback ? `CURL_${code}` : err.name;
      if (fallback) throw new Error(`curl failed (${code})`, { cause: err });
    } finally {
      const ms = Math.round(performance.now() - start);
      const attempt = fallback ? "1/1" : `${i + 1}/${limit}`;
      console.error(`[RSS] ${host} ${method} ${attempt} ${ms}ms ${code}`);
      onAttempt({ method, ms, code });
    }
    if (i < retryDelays.length) await wait(retryDelays[i]);
  }
}
