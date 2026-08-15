import Link from "next/link";
import type { IndustryIndexItem } from "@/data/industries/types";

function getBadge(industry: IndustryIndexItem): string {
  if (industry.isCore) return "핵심";
  return industry.mapType === "base" ? "기본 산업" : "융합·테마";
}

export function IndustryCard({ industry }: { industry: IndustryIndexItem }) {
  const badge = getBadge(industry);

  return (
    <article className="industry-card">
      <div className="industry-card-topline">
        <span className="industry-code">{industry.code}</span>
        <span className="industry-category">{industry.category}</span>
      </div>
      <div className="industry-card-heading">
        <h3>{industry.title}</h3>
        <span className={industry.isCore ? "hot-badge" : "map-type-badge"}>{badge}</span>
      </div>
      <p className="industry-description">{industry.description}</p>
      <div className="mini-flow" aria-label={`${industry.title} 핵심 밸류체인`}>
        {industry.stageTitles.slice(0, 4).map((stage, index) => (
          <span className="mini-flow-item" key={`${industry.slug}-stage-${index}`}>
            <span>{stage}</span>
            {index < Math.min(industry.stageTitles.length, 4) - 1 ? <b aria-hidden="true">→</b> : null}
          </span>
        ))}
        {industry.stageTitles.length > 4 ? <span className="mini-flow-more">+{industry.stageTitles.length - 4}</span> : null}
      </div>
      <p className="industry-question">“{industry.investorQuestion}”</p>
      <div className="industry-card-footer">
        <span>{industry.stageTitles.length}개 주요 단계</span>
        <Link href={`/industries/${industry.slug}`} className="text-link" aria-label={`${industry.title} 산업지도 보기`}>
          산업지도 보기 <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
