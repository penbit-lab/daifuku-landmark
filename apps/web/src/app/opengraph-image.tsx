import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "就労継続支援B型 ランドマーク";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGoogleFont(text: string, weight: number) {
  const url = `https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@${weight}&text=${encodeURIComponent(
    text,
  )}`;
  const css = await (
    await fetch(url, {
      headers: {
        // 古いUAを指定するとwoff2ではなくsatoriが扱えるttfが返る
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.6; rv:2.0.1) Gecko/20100101 Firefox/4.0.1",
      },
    })
  ).text();
  const match = css.match(
    /src: url\(([^)]+)\) format\('(?:opentype|truetype|woff)'\)/,
  );
  if (!match) throw new Error("Font source not found");
  const res = await fetch(match[1]);
  return res.arrayBuffer();
}

export default async function OpengraphImage() {
  const text = "就労継続支援B型ランドマークまた明日も来たいと思える作業所";
  const [bold, black] = await Promise.all([
    loadGoogleFont(text, 700),
    loadGoogleFont(text, 900),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #ffffff 0%, #fdf8c9 45%, #f5e1e2 100%)",
          position: "relative",
        }}
      >
        {/* パステルの水玉装飾 */}
        {[
          [90, 80, 34],
          [1080, 60, 26],
          [140, 520, 22],
          [1000, 540, 40],
          [560, 60, 18],
          [640, 570, 28],
        ].map(([x, y, s], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: s,
              height: s,
              borderRadius: "50%",
              background: "#f5e1e2",
            }}
          />
        ))}

        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 4,
            color: "#e8aeb4",
            fontFamily: "Zen Maru Gothic",
          }}
        >
          就労継続支援B型
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 128,
            fontWeight: 900,
            color: "#7a4a52",
            fontFamily: "Zen Maru Gothic",
          }}
        >
          ランドマーク
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 34,
            fontWeight: 700,
            color: "#333333",
            fontFamily: "Zen Maru Gothic",
          }}
        >
          また明日も来たいと思える作業所
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: 14,
            background:
              "linear-gradient(90deg, #e8aeb4, #f5e1e2, #fdf8c9)",
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Zen Maru Gothic", data: bold, weight: 700, style: "normal" },
        { name: "Zen Maru Gothic", data: black, weight: 900, style: "normal" },
      ],
    },
  );
}
