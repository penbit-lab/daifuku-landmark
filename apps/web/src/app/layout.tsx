import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Zen_Maru_Gothic } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContactButton from "@/components/FloatingContactButton";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const zenMaruGothic = Zen_Maru_Gothic({
  variable: "--font-rounded",
  weight: ["700", "900"],
  subsets: ["latin"],
});

const SITE_URL = "https://daihuku-landmark.com";
const SITE_NAME = "就労継続支援B型 ランドマーク";
const DESCRIPTION =
  "横浜・関内エリアの就労継続支援B型事業所「ランドマーク」。イラスト・デザイン・動画制作など“好き”を活かした創作活動を通じて工賃を得られる、次世代エンターテインメント型の作業所です。見学・体験随時受付中。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    "就労継続支援B型",
    "横浜",
    "関内",
    "弁天通",
    "イラスト",
    "就労支援",
    "障害福祉サービス",
    "B型事業所",
    "ランドマーク",
  ],
  authors: [{ name: "大福株式会社" }],
  other: {
    "developer": "Penbit-Lab (takuto furuya)",
    "copyright": "© 2026 Penbit-Lab (takuto furuya)",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#e8aeb4",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  description: DESCRIPTION,
  url: SITE_URL,
  telephone: "+81-45-263-6821",
  address: {
    "@type": "PostalAddress",
    streetAddress: "弁天通2-29 森藤ビル301",
    addressLocality: "横浜市中区",
    addressRegion: "神奈川県",
    addressCountry: "JP",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.4476282,
    longitude: 139.6389726,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ],
    opens: "09:00",
    closes: "18:00",
  },
  employee: [
    { "@type": "Person", name: "K2(マレーバク)", jobTitle: "統括責任者・所長" },
    { "@type": "Person", name: "I.I", jobTitle: "サービス管理責任者" },
    { "@type": "Person", name: "ドローイングウォンバット(SSKY)", jobTitle: "生活支援員" },
    { "@type": "Person", name: "2ndペンギン", jobTitle: "職業指導員" },
    { "@type": "Person", name: "EVA", jobTitle: "生活支援員" },
    { "@type": "Person", name: "ねむ子", jobTitle: "目標工賃達成指導員" },
    { "@type": "Person", name: "MIYA", jobTitle: "職業指導員" },
    { "@type": "Person", name: "うさペン", jobTitle: "生活支援員" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} ${zenMaruGothic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `console.log("%cDeveloped by Penbit-Lab (takuto furuya)", "font-size:14px;font-weight:bold;color:#e8788a;");`,
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContactButton />
      </body>
    </html>
  );
}
