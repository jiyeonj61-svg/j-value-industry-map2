"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { IndustryCard } from "@/components/IndustryCard";
import { sectorOrder, type IndustryIndexItem, type IndustrySector, type IndustryStats } from "@/data/industries/types";

type ViewMode = "core" | "all" | "base" | "theme";
type SortMode = "recommended" | "alphabetical";
type SectorFilter = "all" | IndustrySector;

const PAGE_SIZE = 24;

function normalizeSearch(value: string): string {
  return value
    .normalize("NFKC")
    .toLocaleLowerCase("ko-KR")
    .replace(/[\s·•\-–—_/\\()[\]{}.,:;!?'"`~]/g, "");
}

const viewTabs: Array<{ id: ViewMode; label: string }> = [
  { id: "core", label: "핵심 산업 30" },
  { id: "all", label: "전체 산업" },
  { id: "base", label: "기본 산업" },
  { id: "theme", label: "융합·테마" },
];

export function IndustryExplorer({
  items,
  stats,
}: {
  items: IndustryIndexItem[];
  stats: IndustryStats;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("core");
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState<SectorFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("recommended");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const deferredQuery = useDeferredValue(query);

  const searchableItems = useMemo(() => items.map((item) => ({
    item,
    searchableText: normalizeSearch([
      item.title,
      item.englishTitle,
      item.code,
      item.sector,
      item.category,
      item.subcategory ?? "",
      ...item.aliases,
      ...item.searchKeywords,
    ].join(" ")),
  })), [items]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = normalizeSearch(deferredQuery);
    const result = searchableItems
      .filter(({ item, searchableText }) => {
        if (viewMode === "core" && !item.isCore) return false;
        if (viewMode === "base" && item.mapType !== "base") return false;
        if (viewMode === "theme" && item.mapType !== "theme") return false;
        if (sector !== "all" && item.sector !== sector) return false;
        if (normalizedQuery && !searchableText.includes(normalizedQuery)) return false;
        return true;
      })
      .map(({ item }) => item);

    return result.sort((left, right) => {
      if (sortMode === "alphabetical") {
        return left.title.localeCompare(right.title, "ko-KR");
      }
      if (left.isCore !== right.isCore) return left.isCore ? -1 : 1;
      if (left.priority !== right.priority) return left.priority - right.priority;
      return left.title.localeCompare(right.title, "ko-KR");
    });
  }, [deferredQuery, searchableItems, sector, sortMode, viewMode]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [deferredQuery, sector, sortMode, viewMode]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const remaining = Math.max(0, filteredItems.length - visibleItems.length);

  const tabCounts: Record<ViewMode, number> = {
    core: stats.core,
    all: stats.total,
    base: stats.base,
    theme: stats.theme,
  };

  function resetFilters() {
    setQuery("");
    setSector("all");
    setSortMode("recommended");
  }

  function showAllIndustries() {
    resetFilters();
    setViewMode("all");
  }

  return (
    <section className="industry-explorer" id="industries" aria-labelledby="industry-explorer-title">
      <div className="section-heading-row library-heading-row">
        <div>
          <span className="eyebrow">INDUSTRY LIBRARY</span>
          <h2 id="industry-explorer-title">산업 라이브러리</h2>
          <p>핵심 산업부터 전통 업종과 융합 테마까지 고른 뒤, 돈과 협상력이 이동하는 구조를 확인하세요.</p>
        </div>
        <div className="count-box" aria-label={`검색 결과 ${filteredItems.length}개`}>
          <strong>{String(filteredItems.length).padStart(2, "0")}</strong>
          <span>RESULTS</span>
        </div>
      </div>

      <div className="library-tabs" role="tablist" aria-label="산업 지도 보기 방식">
        {viewTabs.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === tab.id}
            className={viewMode === tab.id ? "library-tab active" : "library-tab"}
            onClick={() => setViewMode(tab.id)}
            key={tab.id}
          >
            <span>{tab.label}</span>
            <b>{tabCounts[tab.id]}</b>
          </button>
        ))}
      </div>

      <div className="library-toolbar">
        <label className="industry-search-field">
          <span className="sr-only">산업 검색</span>
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              const nextQuery = event.target.value;
              setQuery(nextQuery);
              if (nextQuery.trim() && viewMode === "core") setViewMode("all");
            }}
            placeholder="산업명·영문명·코드·별칭 검색"
            autoComplete="off"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="검색어 지우기">×</button>
          ) : null}
        </label>

        <label className="library-select-field">
          <span>대분류</span>
          <select value={sector} onChange={(event) => setSector(event.target.value as SectorFilter)}>
            <option value="all">전체 대분류</option>
            {sectorOrder.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>

        <label className="library-select-field">
          <span>정렬</span>
          <select value={sortMode} onChange={(event) => setSortMode(event.target.value as SortMode)}>
            <option value="recommended">추천순</option>
            <option value="alphabetical">가나다순</option>
          </select>
        </label>
      </div>

      <div className="library-result-row" aria-live="polite">
        <p>
          <strong>{filteredItems.length.toLocaleString("ko-KR")}</strong>개의 산업 지도를 찾았습니다.
          {deferredQuery ? <span> ‘{deferredQuery}’ 검색 결과</span> : null}
        </p>
        {(query || sector !== "all" || sortMode !== "recommended") ? (
          <button type="button" className="text-reset-button" onClick={resetFilters}>필터 초기화</button>
        ) : null}
      </div>

      {visibleItems.length > 0 ? (
        <div className="industry-grid" aria-live="polite">
          {visibleItems.map((industry) => (
            <IndustryCard industry={industry} key={industry.id} />
          ))}
        </div>
      ) : (
        <div className="empty-library-state">
          <strong>일치하는 산업이 없습니다.</strong>
          <p>검색어를 줄이거나 대분류 필터를 초기화해 보세요.</p>
          <button type="button" className="button button-secondary" onClick={showAllIndustries}>전체 산업 다시 보기</button>
        </div>
      )}

      {remaining > 0 ? (
        <div className="load-more-row">
          <button
            type="button"
            className="button load-more-button"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          >
            더 보기 <span>+{Math.min(PAGE_SIZE, remaining)}</span>
          </button>
          <small>{visibleItems.length} / {filteredItems.length}</small>
        </div>
      ) : null}
    </section>
  );
}
