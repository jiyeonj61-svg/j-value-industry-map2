import Link from "next/link";
import { IndustryExplorer } from "@/components/IndustryExplorer";
import { categories, industries } from "@/lib/industries";
import { siteUrl } from "@/lib/site-url";

export default function HomePage() {
  const totalStages = industries.reduce((sum, industry) => sum + industry.flow.length, 0);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "J개미 가치투자연구소 산업 밸류체인 지도",
    description: "산업의 제품, 돈, 협상력과 병목이 이동하는 구조를 보여주는 가치투자 산업 분석 플랫폼",
    inLanguage: "ko-KR",
    url: siteUrl,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero-section">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <span className="hero-label">J VALUE LAB · INDUSTRY MAP</span>
            <h1>
              산업 밸류체인 지도
              <small>기업 이해의 출발점</small>
            </h1>
            <p className="hero-lead">
              산업의 흐름을 알면, 기업의 숫자가 보입니다.
              <br />
              원재료부터 최종 고객까지 <strong>제품·돈·협상력·병목</strong>이 이동하는 구조를 살펴보세요.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#industries">산업 선택하기</a>
              <a className="button button-secondary" href="https://www.jvaluedcf.com/" target="_blank" rel="noreferrer">
                DCF 계산기 <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-proof" aria-label="서비스 핵심 정보">
              <div><strong>{industries.length}</strong><span>핵심 산업</span></div>
              <div><strong>{totalStages}+</strong><span>밸류체인 단계</span></div>
              <div><strong>{categories.length}</strong><span>산업 카테고리</span></div>
            </div>
          </div>

          <div className="hero-map-card" aria-label="AI 데이터센터 밸류체인 예시">
            <div className="map-card-header">
              <div>
                <span>FEATURED MAP</span>
                <strong>AI 데이터센터</strong>
              </div>
              <span className="live-dot">핵심 산업</span>
            </div>
            <div className="hero-chain">
              {[
                ["01", "전력 생산"],
                ["02", "송배전·변압기"],
                ["03", "냉각·전력관리"],
                ["04", "GPU·HBM·서버"],
                ["05", "클라우드"],
                ["06", "AI 소프트웨어"],
                ["07", "기업 고객"],
              ].map(([number, label], index, array) => (
                <div className="hero-chain-row" key={number}>
                  <span className="chain-number">{number}</span>
                  <span className="chain-label">{label}</span>
                  {index < array.length - 1 ? <span className="chain-line" aria-hidden="true" /> : null}
                </div>
              ))}
            </div>
            <div className="map-insight-grid">
              <div><span>가격 결정력</span><strong>핵심장비·플랫폼</strong></div>
              <div><span>주요 병목</span><strong>전력·냉각·가속기</strong></div>
            </div>
            <Link className="map-card-link" href="/industries/ai-data-center">AI 데이터센터 지도 보기 <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="lens-strip" aria-label="산업지도 분석 항목">
        <div className="shell lens-grid">
          {[
            ["01", "제품·서비스 흐름", "무엇이 어디로 이동하는가"],
            ["02", "돈의 흐름", "최종 고객의 지출은 누구에게 남는가"],
            ["03", "가격 결정력", "비용을 고객에게 전가할 수 있는가"],
            ["04", "병목 구간", "공급 확대가 가장 어려운 곳은 어디인가"],
            ["05", "수익성 함정", "산업은 성장해도 돈을 못 버는 곳은 어디인가"],
          ].map(([number, title, description]) => (
            <div className="lens-item" key={number}>
              <span>{number}</span>
              <strong>{title}</strong>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="shell">
        <IndustryExplorer />
      </div>

      <section className="philosophy-section">
        <div className="shell philosophy-grid">
          <div>
            <span className="eyebrow eyebrow-light">VALUE INVESTING LENS</span>
            <h2>성장하는 산업보다<br />돈을 가져가는 위치를 봅니다.</h2>
          </div>
          <div className="philosophy-copy">
            <p>
              산업 성장률만으로 좋은 투자가 결정되지는 않습니다. 고객과 공급자 사이에서 협상력이 강하고,
              적은 자본으로 현금을 재투자하며, 경쟁자가 쉽게 대체하지 못하는 위치를 찾아야 합니다.
            </p>
            <p>
              산업지도에서 구조를 이해한 뒤 DCF 계산기로 가격을 점검하면, 이야기와 숫자를 같은 판단체계 안에서 볼 수 있습니다.
            </p>
            <div className="philosophy-actions">
              <Link className="button button-light" href="/methodology">분석 방법 보기</Link>
              <a className="button button-outline-light" href="https://www.jvaluedcf.com/" target="_blank" rel="noreferrer">DCF 계산기로 이동</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
