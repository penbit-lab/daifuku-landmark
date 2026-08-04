import { execFile } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import type { BoothProduct } from "@daihuku/shared-types";
import * as base from "../src/base";
import * as booth from "../src/booth";
import { diversify } from "../src/diversify";
import * as ttrinity from "../src/ttrinity";

const execFileAsync = promisify(execFile);
const OUTPUT_PATH = new URL("../products.json", import.meta.url);

/**
 * 各ショップともCloudflare等のボット対策により、Node.jsのfetch(undici)のTLS
 * フィンガープリントがブロックされる一方でcurlは通過する。そのためNode.jsの
 * fetchではなくcurlをサブプロセスとして呼び出す。
 */
const STATUS_MARKER = "\n___HTTP_STATUS___:";

async function fetchHtmlViaCurl(
  url: string,
  userAgent: string,
): Promise<string> {
  const { stdout } = await execFileAsync(
    "curl",
    ["-sL", "-A", userAgent, "-w", `${STATUS_MARKER}%{http_code}`, url],
    { maxBuffer: 1024 * 1024 * 20 },
  );
  const markerIndex = stdout.lastIndexOf(STATUS_MARKER);
  const html = stdout.slice(0, markerIndex);
  const status = stdout.slice(markerIndex + STATUS_MARKER.length).trim();

  if (status !== "200") {
    throw new Error(`HTTP ${status} for ${url}`);
  }
  return html;
}

const SOURCES = [
  { name: "booth", shop: booth, parse: booth.parseBoothProducts },
  { name: "ttrinity", shop: ttrinity, parse: ttrinity.parseTtrinityProducts },
  { name: "base", shop: base, parse: base.parseBaseProducts },
];

async function main() {
  const results: BoothProduct[] = [];

  for (const source of SOURCES) {
    try {
      const html = await fetchHtmlViaCurl(
        source.shop.SHOP_URL,
        source.shop.USER_AGENT,
      );
      const products = source.parse(html);
      console.log(`${source.name}: fetched ${products.length} products`);
      results.push(...products);
    } catch (err) {
      console.error(`${source.name}: fetch failed`, err);
    }
  }

  const diversified = diversify(results, 24);
  await writeFile(OUTPUT_PATH, JSON.stringify(diversified, null, 2));
  console.log(
    `Wrote ${diversified.length} products (from ${results.length} fetched) to ${OUTPUT_PATH.pathname}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
