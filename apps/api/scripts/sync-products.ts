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
async function fetchHtmlViaCurl(
  url: string,
  userAgent: string,
): Promise<string> {
  const { stdout } = await execFileAsync(
    "curl",
    ["-sL", "-A", userAgent, "--fail", url],
    { maxBuffer: 1024 * 1024 * 20 },
  );
  return stdout;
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
