import Link from "next/link";
import type { Industry } from "@/lib/industries";

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <article className="industry-card">
      <div className="industry-card-topline">
        <span className="industry-code">{industry.code}</span>
        <span className="industry-category">{industry.category}</span>
      </div>
      <div className="industry-card-heading">
        <h3>{industry.title}</h3>
        {industry.featured ? <span className="hot-badge">핵심</span> : null}
      </div>
      <p className="industry-description">{industry.description}</p>
      <div className="mini-flow" aria-label={`${industry.title} 핵심 밸류체인`}>
        {industry.flow.slice(0, 4).map((stage, index) => (
          <span className="mini-flow-item" key={stage}>
            <span>{stage}</span>
            {index < Math.min(industry.flow.length, 4) - 1 ? <b aria-hidden="true">→</b> : null}
          </span>
        ))}
        {industry.flow.length > 4 ? <span className="mini-flow-more">+{industry.flow.length - 4}</span> : null}
      </div>
      <p className="industry-question">“{industry.keyQuestion}”</p>
      <div className="industry-card-footer">
        <span>{industry.flow.length}개 주요 단계</span>
        <Link href={`/industries/${industry.slug}`} className="text-link" aria-label={`${industry.title} 산업지도 보기`}>
          산업지도 보기 <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
