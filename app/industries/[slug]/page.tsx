import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getIndustry,
  getIndustryBadge,
  getIndustryById,
  getRelatedIndustries,
  industries,
} from "@/lib/industries";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return {
    title: `${industry.title} 밸류체인 지도`,
    description: `${industry.description} 주요 단계, 가격 결정력, 병목, 수익성 함정과 업황 선행지표를 확인하세요.`,
    keywords: [
      `${industry.title} 밸류체인`,
      `${industry.title} 관련 기업`,
      `${industry.title} 산업 구조`,
      ...industry.aliases,
      ...industry.searchKeywords,
    ],
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: `${industry.title} 밸류체인 지도`,
      description: industry.investorQuestion,
      type: "article",
      url: `/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const currentIndex = industries.findIndex((item) => item.slug === industry.slug);
  const previous = currentIndex > 0 ? industries[currentIndex - 1] : null;
  const next = currentIndex < industries.length - 1 ? industries[currentIndex + 1] : null;
  const related = getRelatedIndustries(industry, 4);
  const parent = industry.parentIndustryId ? getIndustryById(industry.parentIndustryId) : undefined;
  const badge = getIndustryBadge(industry);
  const analysisDate = industry.analysisDate?.replaceAll("-", ".") ?? "기준일 미표시";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${industry.title} 밸류체인 지도`,
    description: industry.description,
    dateModified: industry.analysisDate,
    inLanguage: "ko-KR",
    author: {
      "@type": "Organization",
      name: "J개미 가치투자연구소",
    },
    about: {
      "@type": "Thing",
      name: industry.title,
      alternateName: [industry.englishTitle, ...industry.aliases],
    },
  };

  return (
    <article className="industry-detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="detail-hero">
        <div className="shell">
          <nav className="breadcrumbs" aria-label="현재 위치">
            <Link href="/">산업지도</Link>
            <span aria-hidden="true">/</span>
            <span>{industry.sector}</span>
            <span aria-hidden="true">/</span>
            <strong>{industry.title}</strong>
          </nav>

          <div className="detail-hero-grid">
            <div className="detail-title-block">
              <div className="detail-badges">
                <span className="industry-code large-code">{industry.code}</span>
                <span className="detail-category">{industry.category}</span>
                <span className={industry.isCore ? "hot-badge detail-map-badge" : "map-type-badge detail-map-badge"}>{badge}</span>
              </div>
              <h1>{industry.title}<small>{industry.englishTitle}</small></h1>
              <p className="detail-description">{industry.description}</p>
              {parent ? (
                <p className="parent-industry-link">
                  상위 산업 <Link href={`/industries/${parent.slug}`}>{parent.title} →</Link>
                </p>
              ) : null}
            </div>

            <aside className="question-card">
              <span>투자자가 먼저 물어야 할 질문</span>
              <p>“{industry.investorQuestion}”</p>
            </aside>
          </div>

          <div className="detail-meta-row">
            <span>구조 분석 기준일 {analysisDate}</span>
            <span>{industry.stages.length}개 주요 단계</span>
            <span>{industry.sector} · {badge}</span>
            <span>투자 참고용</span>
          </div>
        </div>
      </section>

      <section className="detail-section chain-section">
        <div className="shell">
          <div className="section-heading-row compact-heading">
            <div>
              <span className="eyebrow">VALUE CHAIN</span>
              <h2>{industry.title}의 핵심 흐름</h2>
              <p>제품과 서비스는 왼쪽에서 오른쪽으로, 대금과 수요 신호는 주로 반대 방향으로 이동합니다.</p>
            </div>
          </div>

          <div className="value-chain-scroll" tabIndex={0} aria-label={`${industry.title} 밸류체인`}>
            <div className="value-chain-row">
              {industry.stages.map((stage, index) => (
                <div className="value-chain-unit" key={stage.id}>
                  <div className="stage-card">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{stage.title}</strong>
                    {stage.description ? <small>{stage.description}</small> : null}
                  </div>
                  {index < industry.stages.length - 1 ? (
                    <div className="flow-arrow" aria-hidden="true">
                      <span>→</span>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="flow-legend">
            <span><i className="legend-dot product-dot" />제품·서비스 흐름 →</span>
            <span><i className="legend-dot money-dot" />← 돈·수요 신호</span>
          </div>
        </div>
      </section>

      <section className="detail-section lens-analysis-section">
        <div className="shell">
          <div className="section-heading-row compact-heading">
            <div>
              <span className="eyebrow">INVESTMENT LENS</span>
              <h2>어디에서 돈이 남는가</h2>
              <p>아래 내용은 기업을 선별하기 위한 1차 산업 구조 가설입니다. 실제 기업 분석에서는 계약·점유율·재무를 추가 검증해야 합니다.</p>
            </div>
          </div>

          <div className="analysis-card-grid">
            <article className="analysis-card power-card">
              <span className="analysis-kicker">PRICING POWER</span>
              <h3>가격 결정력 후보</h3>
              <p>{industry.pricingPower}</p>
              <small>비용 상승을 고객에게 전가하거나 높은 전환비용을 만들 수 있는지 확인합니다.</small>
            </article>
            <article className="analysis-card bottleneck-card">
              <span className="analysis-kicker">BOTTLENECK</span>
              <h3>주요 병목 후보</h3>
              <p>{industry.bottleneck}</p>
              <small>구조적 병목과 일시적인 공급 부족을 구분해야 합니다.</small>
            </article>
            <article className="analysis-card trap-card">
              <span className="analysis-kicker">PROFIT TRAP</span>
              <h3>산업은 성장해도 돈을 못 벌 수 있는 구간</h3>
              <p>{industry.profitTrap}</p>
              <small>매출 성장보다 투자자본수익률과 잉여현금흐름을 우선 확인합니다.</small>
            </article>
          </div>
        </div>
      </section>

      <section className="detail-section indicators-section">
        <div className="shell indicator-grid">
          <div>
            <span className="eyebrow eyebrow-light">LEADING INDICATORS</span>
            <h2>업황을 먼저 보여주는 지표</h2>
            <p>기업의 분기 실적보다 앞서 움직이는 산업 데이터부터 확인합니다.</p>
          </div>
          <ol className="indicator-list">
            {industry.leadingIndicators.map((indicator, index) => (
              <li key={indicator}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{indicator}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="detail-section research-section">
        <div className="shell research-grid">
          <div className="research-intro">
            <span className="eyebrow">NEXT RESEARCH</span>
            <h2>기업을 연결할 때 확인할 항목</h2>
            <p>다음 콘텐츠 단계에서는 각 밸류체인 노드별 상장기업과 고객·공급자·마진·대체재를 연결합니다.</p>
          </div>
          <div className="research-checks">
            {[
              ["01", "산업 내 위치", "기업의 매출이 어느 단계에서 발생하는가"],
              ["02", "고객·공급자", "거래 상대가 분산되어 있는가, 한쪽에 힘이 집중되어 있는가"],
              ["03", "경제적 해자", "인증·브랜드·전환비용·네트워크 효과가 존재하는가"],
              ["04", "현금 전환", "성장에 필요한 설비투자와 운전자본을 제외하고 현금이 남는가"],
            ].map(([number, title, description]) => (
              <div className="research-check" key={number}>
                <span>{number}</span>
                <div><strong>{title}</strong><p>{description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="detail-section related-section">
          <div className="shell">
            <div className="section-heading-row compact-heading">
              <div>
                <span className="eyebrow">RELATED MAPS</span>
                <h2>함께 보면 좋은 산업</h2>
              </div>
            </div>
            <div className="related-grid">
              {related.map((item) => (
                <Link className="related-card" href={`/industries/${item.slug}`} key={item.id}>
                  <span>{item.code} · {getIndustryBadge(item)}</span>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <b>지도 보기 →</b>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="detail-navigation">
        <div className="shell detail-nav-grid">
          {previous ? (
            <Link className="detail-nav-link previous" href={`/industries/${previous.slug}`}>
              <span>← 이전 산업</span>
              <strong>{previous.title}</strong>
            </Link>
          ) : <span />}
          {next ? (
            <Link className="detail-nav-link next" href={`/industries/${next.slug}`}>
              <span>다음 산업 →</span>
              <strong>{next.title}</strong>
            </Link>
          ) : <span />}
        </div>
      </section>
    </article>
  );
}
