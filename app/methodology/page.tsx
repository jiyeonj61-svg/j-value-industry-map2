import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "산업 분석 방법",
  description: "J개미 가치투자연구소 산업 밸류체인 지도가 산업을 분석하는 기준과 이용 방법을 설명합니다.",
  alternates: { canonical: "/methodology" },
};

const principles = [
  ["제품의 이동", "원재료와 부품, 서비스가 어떤 단계를 거쳐 최종 고객에게 전달되는지 확인합니다."],
  ["돈의 이동", "고객이 지급한 돈이 수수료·장비대금·서비스료·원재료비로 어떻게 나뉘는지 추적합니다."],
  ["협상력", "공급자와 고객 중 누가 가격과 계약조건을 결정하는지, 비용 상승을 전가할 수 있는지 봅니다."],
  ["병목", "생산능력·인허가·기술·인력·입지처럼 공급 확대를 늦추는 지점을 구분합니다."],
  ["수익성 함정", "매출은 성장하지만 설비투자·운전자본·가격경쟁 때문에 현금이 남지 않는 구간을 찾습니다."],
  ["선행지표", "수주잔고, 가동률, 투자예산, 가격, 재고 등 기업 실적보다 먼저 움직이는 지표를 관찰합니다."],
];

export default function MethodologyPage() {
  return (
    <div className="subpage">
      <section className="subpage-hero">
        <div className="shell narrow-shell">
          <span className="eyebrow">METHODOLOGY</span>
          <h1>산업을 이해하는<br />여섯 가지 질문</h1>
          <p>관련주를 나열하기 전에, 산업 성장의 이익이 누구에게 남는지 구조부터 확인합니다.</p>
        </div>
      </section>

      <section className="method-section">
        <div className="shell narrow-shell">
          <div className="method-grid">
            {principles.map(([title, description], index) => (
              <article className="method-card" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="decision-framework">
            <span className="eyebrow">DECISION FLOW</span>
            <h2>산업 → 기업 → 가치의 순서로 판단합니다.</h2>
            <div className="decision-steps">
              {[
                ["01", "산업 선택", "관심 산업의 전체 공급망을 확인합니다."],
                ["02", "좋은 위치 발견", "가격 결정력·병목·반복매출이 있는 구간을 찾습니다."],
                ["03", "기업 비교", "같은 구간의 기업을 해자·자본배분·재무로 비교합니다."],
                ["04", "가치평가", "정상화 현금흐름과 안전마진을 DCF로 점검합니다."],
              ].map(([number, title, description]) => (
                <div className="decision-step" key={number}>
                  <span>{number}</span>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </div>
              ))}
            </div>
            <div className="center-actions">
              <Link className="button button-primary" href="/#industries">산업 선택하기</Link>
              <a className="button button-secondary" href="https://www.jvaluedcf.com/" target="_blank" rel="noreferrer">DCF 계산기 ↗</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
