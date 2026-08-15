"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { sectorOrder, type IndustryIndexItem } from "@/data/industries/types";

const DEFAULT_FEATURED_SLUG = "ai-data-center";
const PICKER_LISTBOX_ID = "featured-industry-listbox";

function normalizeSearch(value: string): string {
  return value
    .normalize("NFKC")
    .toLocaleLowerCase("ko-KR")
    .replace(/[\s·•\-–—_/\\()[\]{}.,:;!?'"`~]/g, "");
}

function getBadge(industry: IndustryIndexItem): string {
  if (industry.isCore) return "핵심 산업";
  return industry.mapType === "base" ? "기본 산업" : "융합·테마";
}

function sampleFeaturedStages(stages: string[]): string[] {
  if (stages.length <= 7) return stages;

  const indexes = Array.from({ length: 7 }, (_, index) => Math.round((index * (stages.length - 1)) / 6));
  const uniqueIndexes = [...new Set(indexes)];

  for (let index = 0; uniqueIndexes.length < 7 && index < stages.length; index += 1) {
    if (!uniqueIndexes.includes(index)) uniqueIndexes.push(index);
  }

  return uniqueIndexes
    .sort((left, right) => left - right)
    .slice(0, 7)
    .map((index) => stages[index]);
}

function updateFeaturedQuery(slug: string, mode: "push" | "replace") {
  const url = new URL(window.location.href);
  if (slug === DEFAULT_FEATURED_SLUG) {
    url.searchParams.delete("featured");
  } else {
    url.searchParams.set("featured", slug);
  }
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  if (mode === "push") {
    window.history.pushState({ featured: slug }, "", nextUrl);
  } else {
    window.history.replaceState({ featured: slug }, "", nextUrl);
  }
}

function FeaturedIndustryPicker({
  items,
  selected,
  open,
  onOpenChange,
  onSelect,
}: {
  items: IndustryIndexItem[];
  selected: IndustryIndexItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (industry: IndustryIndexItem) => void;
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({});

  const searchableItems = useMemo(() => items.map((item) => ({
    item,
    text: normalizeSearch([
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

  const normalizedQuery = normalizeSearch(query);
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return searchableItems
      .filter(({ text }) => text.includes(normalizedQuery))
      .map(({ item }) => item)
      .sort((left, right) => {
        if (left.isCore !== right.isCore) return left.isCore ? -1 : 1;
        return left.title.localeCompare(right.title, "ko-KR");
      });
  }, [normalizedQuery, searchableItems]);

  const coreItems = useMemo(() => items
    .filter((item) => item.isCore)
    .sort((left, right) => left.priority - right.priority), [items]);

  const sectorGroups = useMemo(() => sectorOrder
    .map((sector) => ({
      sector,
      items: items
        .filter((item) => !item.isCore && item.sector === sector)
        .sort((left, right) => left.title.localeCompare(right.title, "ko-KR")),
    }))
    .filter((group) => group.items.length > 0), [items]);

  const baseOptions = useMemo(() => [
    ...coreItems,
    ...sectorGroups.flatMap((group) => group.items),
  ], [coreItems, sectorGroups]);

  const flatOptions = useMemo(() => (
    normalizedQuery ? searchResults : baseOptions
  ), [baseOptions, normalizedQuery, searchResults]);

  const optionIndex = useMemo(() => new Map(flatOptions.map((item, index) => [item.id, index])), [flatOptions]);

  const positionPanel = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger || window.innerWidth <= 760) {
      setPanelStyle({});
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const width = Math.min(430, window.innerWidth - 32);
    const left = Math.min(Math.max(16, rect.right - width), window.innerWidth - width - 16);
    const desiredHeight = Math.min(450, window.innerHeight - 32);
    const below = window.innerHeight - rect.bottom - 16;
    const top = below >= Math.min(330, desiredHeight)
      ? rect.bottom + 10
      : Math.max(16, rect.top - desiredHeight - 10);

    setPanelStyle({ top, left, width });
  }, []);

  const closePicker = useCallback((restoreFocus = true) => {
    onOpenChange(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, [onOpenChange]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return undefined;

    setQuery("");
    const currentIndex = baseOptions.findIndex((item) => item.id === selected.id);
    setActiveIndex(Math.max(0, currentIndex));
    positionPanel();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    const handleResize = () => positionPanel();
    const handleDialogKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePicker();
        return;
      }

      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = [...panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      )].filter((element) => !element.hasAttribute("hidden"));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleResize, true);
    window.addEventListener("keydown", handleDialogKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleResize, true);
      window.removeEventListener("keydown", handleDialogKeyDown);
    };
  }, [baseOptions, closePicker, open, positionPanel, selected.id]);

  useEffect(() => {
    setActiveIndex(0);
  }, [normalizedQuery]);

  useEffect(() => {
    if (!open) return;
    const active = flatOptions[activeIndex];
    if (!active) return;
    document.getElementById(`featured-option-${active.id}`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, flatOptions, open]);

  function choose(industry: IndustryIndexItem) {
    onSelect(industry);
    closePicker();
  }

  function handleListKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(Math.max(0, flatOptions.length - 1), index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(0, flatOptions.length - 1));
    } else if (event.key === "Enter") {
      const active = flatOptions[activeIndex];
      if (active) {
        event.preventDefault();
        choose(active);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      closePicker();
    }
  }

  function renderOption(industry: IndustryIndexItem) {
    const index = optionIndex.get(industry.id) ?? -1;
    const active = index === activeIndex;
    const isSelected = selected.id === industry.id;

    return (
      <button
        type="button"
        id={`featured-option-${industry.id}`}
        role="option"
        aria-selected={isSelected}
        className={active ? "featured-option active" : "featured-option"}
        onMouseEnter={() => setActiveIndex(index)}
        onClick={() => choose(industry)}
        tabIndex={-1}
        key={industry.id}
      >
        <span className="featured-option-check" aria-hidden="true">{isSelected ? "✓" : ""}</span>
        <span className="featured-option-copy">
          <strong>{industry.title}</strong>
          <small>{industry.code} · {industry.category}</small>
        </span>
        <span className="featured-option-badge">{getBadge(industry)}</span>
      </button>
    );
  }

  const picker = open && mounted ? createPortal(
    <div className="featured-picker-portal">
      <button
        type="button"
        className="featured-picker-backdrop"
        aria-label="산업 선택창 닫기"
        onClick={() => closePicker()}
      />
      <section
        ref={panelRef}
        className="featured-picker-panel"
        style={panelStyle}
        role="dialog"
        aria-modal="true"
        aria-labelledby="featured-picker-title"
      >
        <div className="featured-picker-header">
          <div>
            <span>FEATURED MAP</span>
            <strong id="featured-picker-title">산업 선택</strong>
          </div>
          <button type="button" onClick={() => closePicker()} aria-label="닫기">×</button>
        </div>

        <label className="featured-picker-search">
          <span aria-hidden="true">⌕</span>
          <input
            ref={inputRef}
            type="search"
            role="searchbox"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleListKeyDown}
            placeholder="산업명·영문명·코드·별칭 검색"
            aria-controls={PICKER_LISTBOX_ID}
            aria-activedescendant={flatOptions[activeIndex] ? `featured-option-${flatOptions[activeIndex].id}` : undefined}
            autoComplete="off"
          />
          {query ? <button type="button" onClick={() => setQuery("")} aria-label="검색어 지우기">×</button> : null}
        </label>

        <div className="featured-picker-list" id={PICKER_LISTBOX_ID} role="listbox" aria-label="산업 목록">
          {normalizedQuery ? (
            <div className="featured-picker-section">
              <div className="featured-picker-section-title">
                <strong>검색 결과</strong>
                <span>{searchResults.length}개</span>
              </div>
              {searchResults.length > 0 ? searchResults.map(renderOption) : (
                <div className="featured-picker-empty">일치하는 산업이 없습니다.</div>
              )}
            </div>
          ) : (
            <>
              <div className="featured-picker-section">
                <div className="featured-picker-section-title">
                  <strong>핵심 산업 30개</strong>
                  <span>{coreItems.length}개</span>
                </div>
                {coreItems.map(renderOption)}
              </div>
              <div className="featured-picker-section featured-picker-all-section">
                <div className="featured-picker-section-title">
                  <strong>전체 산업 · 대분류별</strong>
                  <span>나머지 {items.length - coreItems.length}개</span>
                </div>
                {sectorGroups.map((group) => (
                  <div className="featured-picker-sector" key={group.sector}>
                    <h4>{group.sector}<span>{group.items.length}</span></h4>
                    {group.items.map(renderOption)}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="featured-picker-footer">
          <span>↑↓ 이동 · Enter 선택 · ESC 닫기</span>
          <button type="button" onClick={() => closePicker()}>닫기</button>
        </div>
      </section>
    </div>,
    document.body,
  ) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="featured-picker-trigger"
        role="combobox"
        aria-expanded={open}
        aria-controls={PICKER_LISTBOX_ID}
        aria-haspopup="dialog"
        onClick={() => onOpenChange(!open)}
      >
        산업 선택 <span aria-hidden="true">▾</span>
      </button>
      {picker}
    </>
  );
}

export function FeaturedMap({
  items,
  initialSlug,
}: {
  items: IndustryIndexItem[];
  initialSlug: string;
}) {
  const itemBySlug = useMemo(() => new Map(items.map((item) => [item.slug, item])), [items]);
  const defaultIndustry = (itemBySlug.get(DEFAULT_FEATURED_SLUG) ?? items[0])!;
  const safeInitial = itemBySlug.get(initialSlug) ?? defaultIndustry;
  const [selectedSlug, setSelectedSlug] = useState(safeInitial.slug);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    const syncFromUrl = () => {
      const url = new URL(window.location.href);
      const slug = url.searchParams.get("featured");
      const valid = slug ? itemBySlug.get(slug) : defaultIndustry;

      if (valid) {
        setSelectedSlug(valid.slug);
      } else {
        setSelectedSlug(defaultIndustry.slug);
        updateFeaturedQuery(defaultIndustry.slug, "replace");
      }
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [defaultIndustry, itemBySlug]);

  const selected = itemBySlug.get(selectedSlug) ?? defaultIndustry;
  const stages = sampleFeaturedStages(selected.stageTitles);

  function selectIndustry(industry: IndustryIndexItem) {
    if (industry.slug === selected.slug) return;
    setSelectedSlug(industry.slug);
    updateFeaturedQuery(industry.slug, "push");
  }

  return (
    <div className="hero-map-card" aria-label={`${selected.title} 밸류체인 미리보기`}>
      <div className="map-card-header">
        <span>FEATURED MAP</span>
        <FeaturedIndustryPicker
          items={items}
          selected={selected}
          open={pickerOpen}
          onOpenChange={setPickerOpen}
          onSelect={selectIndustry}
        />
      </div>

      <div className="map-card-title-row">
        <div>
          <small>{selected.code}</small>
          <strong>{selected.title}</strong>
        </div>
        <span className={selected.isCore ? "live-dot" : "featured-map-type-badge"}>{getBadge(selected)}</span>
      </div>

      <div className="hero-chain">
        {stages.map((label, index) => (
          <div className="hero-chain-row" key={`${selected.slug}-featured-stage-${index}`}>
            <span className="chain-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="chain-label">{label}</span>
            {index < stages.length - 1 ? <span className="chain-line" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>

      <div className="map-insight-grid">
        <div><span>가격 결정력</span><strong>{selected.pricingPower}</strong></div>
        <div><span>주요 병목</span><strong>{selected.bottleneck}</strong></div>
      </div>
      <Link className="map-card-link" href={`/industries/${selected.slug}`}>
        {selected.title} 지도 보기 <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
