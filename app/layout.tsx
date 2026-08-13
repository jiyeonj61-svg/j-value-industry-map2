import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "산업 밸류체인 지도 | J개미 가치투자연구소",
    template: "%s | J개미 가치투자연구소",
  },
  description: "원재료부터 최종 고객까지 제품, 돈, 협상력과 병목이 이동하는 구조를 보여주는 가치투자 산업 분석 플랫폼입니다.",
  keywords: ["산업 밸류체인", "가치투자", "산업지도", "기업분석", "밸류체인 분석", "J개미 가치투자연구소"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "산업 밸류체인 지도",
    description: "산업의 흐름을 알면, 기업의 숫자가 보입니다.",
    type: "website",
    locale: "ko_KR",
    siteName: "J개미 가치투자연구소",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "산업 밸류체인 지도",
    description: "기업 이해의 출발점 — 산업의 돈과 협상력이 이동하는 구조를 살펴보세요.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <a className="skip-link" href="#main-content">본문 바로가기</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
