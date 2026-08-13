"use client";

import { useMemo, useState } from "react";
import { categories, industriesByPriority, type CategoryId } from "@/lib/industries";
import { IndustryCard } from "@/components/IndustryCard";

type FilterId = "all" | CategoryId;

export function IndustryExplorer() {
  const [activeCategory, setActiveCategory] = useState<FilterId>("all");

  const visibleIndustries = useMemo(() => {
    if (activeCategory === "all") return industriesByPriority;
    return industriesByPriority.filter((industry) => industry.categoryId === activeCategory);
  }, [activeCategory]);

  return (
    <section className="industry-explorer" id="industries" aria-labelledby="industry-explorer-title">
      <div className="section-heading-row">
        <div>
          <span className="eyebrow">INDUSTRY LIBRARY</span>
          <h2 id="industry-explorer-title">핵심 산업 30개</h2>
          <p>검색어를 고민하지 말고 관심 분야를 고른 뒤, 산업의 돈과 협상력이 이동하는 구조를 살펴보세요.</p>
        </div>
        <div className="count-box" aria-label="현재 표시 산업 수">
          <strong>{String(visibleIndustries.length).padStart(2, "0")}</strong>
          <span>INDUSTRIES</span>
        </div>
      </div>

      <div className="category-tabs" role="tablist" aria-label="산업 카테고리">
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          className={activeCategory === "all" ? "category-tab active" : "category-tab"}
          onClick={() => setActiveCategory("all")}
        >
          전체 30
        </button>
        {categories.map((category) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === category.id}
            className={activeCategory === category.id ? "category-tab active" : "category-tab"}
            onClick={() => setActiveCategory(category.id)}
            key={category.id}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="industry-grid" aria-live="polite">
        {visibleIndustries.map((industry) => (
          <IndustryCard industry={industry} key={industry.slug} />
        ))}
      </div>
    </section>
  );
}
