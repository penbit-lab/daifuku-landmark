import { execFile } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { diversify, parseBoothProducts, SHOP_URL, USER_AGENT } from "../src/booth";

const execFileAsync = promisify(execFile);
const OUTPUT_PATH = new URL("../products.json", import.meta.url);

/**
 * BOOTH(booth.pm)側のCloudflareボット対策は、Node.jsのfetch(undici)のTLS
 * フィンガープリントをブロックする一方でcurlは通過する。そのためこのスクリプトは
 * Node.jsのfetchではなくcurlをサブプロセスとして呼び出す。
 */
async function fetchHtmlViaCurl(url: string): Promise<string> {
  const { stdout } = await execFileAsync(
    "curl",
    ["-sL", "-A", USER_AGENT, "--fail", url],
    { maxBuffer: 1024 * 1024 * 20 },
  );
  return stdout;
}

async function main() {
  const html = await fetchHtmlViaCurl(SHOP_URL);
  const products = diversify(parseBoothProducts(html));
  await writeFile(OUTPUT_PATH, JSON.stringify(products, null, 2));
  console.log(`Wrote ${products.length} products to ${OUTPUT_PATH.pathname}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
