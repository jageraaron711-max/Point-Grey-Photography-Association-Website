import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Aperture,
  BatteryCharging,
  Camera,
  Film,
  GripVertical,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  GEAR_INVENTORY,
  GEAR_LENDING_POLICIES,
  GEAR_UI_COPY,
  t,
} from '../data/siteConfig';
import type { Language } from '../utils/archiveFilter';
import {
  CATEGORY_SUBCATEGORIES,
  GEAR_SECTION_ORDER,
  filterGearItems,
  flattenGearInventory,
  getGearCategoryCounts,
  getParentCategoryForSubcategory,
  groupGearBySectionAndSubcategory,
  parseGearCategoryParam,
  parseGearSubcategoryParam,
  type GearCategory,
  type GearCategoryFilter,
  type GearItem,
  type GearSubcategory,
  type GearSubcategoryFilter,
} from '../utils/gearCatalog';

interface GearLendingViewProps {
  lang: Language;
}

const SECTION_INDEX: Record<GearCategory, string> = {
  dji: '01',
  camera: '02',
  lens: '03',
  accessories: '04',
};

function getSubcategoryIcon(subcategory: GearSubcategory) {
  switch (subcategory) {
    case 'canon-film':
    case 'sony-camera':
      return Camera;
    case 'instant-camera':
      return Sparkles;
    case 'sony-zoom':
    case 'sony-prime':
    case 'canon-zoom':
      return Aperture;
    case 'battery':
      return BatteryCharging;
    case 'grip':
      return GripVertical;
    case 'film-roll':
      return Film;
    case 'tripod-monopod':
    default:
      return Camera;
  }
}

export function GearLendingView({ lang }: GearLendingViewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const allItems = useMemo(() => flattenGearInventory(GEAR_INVENTORY), []);
  const counts = useMemo(() => getGearCategoryCounts(allItems), [allItems]);

  const initialCategory = parseGearCategoryParam(`?${searchParams.toString()}`);
  const initialSub = parseGearSubcategoryParam(`?${searchParams.toString()}`);

  const [selectedCategory, setSelectedCategory] = useState<GearCategoryFilter>(
    initialSub !== 'all' ? getParentCategoryForSubcategory(initialSub) : initialCategory
  );
  const [selectedSubcategory, setSelectedSubcategory] =
    useState<GearSubcategoryFilter>(initialSub);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(
    () =>
      filterGearItems(
        allItems,
        selectedCategory,
        availableOnly,
        searchQuery,
        selectedSubcategory
      ),
    [allItems, selectedCategory, availableOnly, searchQuery, selectedSubcategory]
  );

  const groupedSections = useMemo(
    () => groupGearBySectionAndSubcategory(filteredItems),
    [filteredItems]
  );

  const updateUrlFilter = (cat: GearCategoryFilter, sub: GearSubcategoryFilter) => {
    const next = new URLSearchParams();
    if (cat !== 'all') next.set('category', cat);
    if (sub !== 'all') next.set('sub', sub);
    setSearchParams(next, { replace: true });
  };

  const handleSelectCategory = (cat: GearCategoryFilter) => {
    setSelectedCategory(cat);
    setSelectedSubcategory('all');
    updateUrlFilter(cat, 'all');
  };

  const handleSelectSubcategory = (sub: GearSubcategoryFilter) => {
    if (sub === 'all') {
      setSelectedSubcategory('all');
      updateUrlFilter(selectedCategory, 'all');
      return;
    }
    const parent = getParentCategoryForSubcategory(sub);
    setSelectedCategory(parent);
    setSelectedSubcategory(sub);
    updateUrlFilter(parent, sub);
  };

  const activeCategorySubtypes: GearSubcategory[] =
    selectedCategory === 'all' || selectedCategory === 'dji'
      ? []
      : CATEGORY_SUBCATEGORIES[selectedCategory];

  const renderGearCard = (item: GearItem) => {
    const hasPhoto = Boolean(item.imageUrl);
    const SubIcon = getSubcategoryIcon(item.subcategory);

    return (
      <article
        key={item.id}
        data-testid={`gear-card-${item.id}`}
        className="border border-[#E2E8F0] hover:border-[#0B1F3F] bg-white flex flex-col justify-between transition-colors"
      >
        <div>
          {hasPhoto ? (
            <div
              data-keep-light="true"
              className="h-44 bg-white border-b border-[#E2E8F0] p-5 flex items-center justify-center overflow-hidden"
            >
              <img
                src={item.imageUrl}
                alt={t(item.name, lang)}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ) : (
            <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded bg-[#0B1F3F] text-[#7DD3FC] flex items-center justify-center shrink-0">
                  <SubIcon className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] truncate">
                    {t(GEAR_UI_COPY.subcategories[item.subcategory], lang)}
                  </p>
                  <p className="font-mono text-[11px] font-semibold text-[#0B1F3F] truncate">
                    {item.code} · {item.brand}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-[#CBD5E1] bg-white text-[#475569] shrink-0">
                {t(GEAR_UI_COPY.availability[item.availability], lang)}
              </span>
            </div>
          )}

          <div className="p-5 space-y-3">
            {hasPhoto && (
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="text-[#64748B]">
                  {item.code} · {item.brand}
                </span>
                <span className="px-2 py-0.5 rounded border border-[#00B4D8]/40 bg-[#00B4D8]/10 text-[#0B1F3F] font-semibold">
                  {t(GEAR_UI_COPY.availability[item.availability], lang)}
                </span>
              </div>
            )}

            <div>
              <h4 className="font-serif text-lg font-bold text-[#0B1F3F] leading-snug">
                {t(item.name, lang)}
              </h4>
              <p className="font-mono text-[11px] text-[#00B4D8] mt-1">
                {t(item.mountOrFormat, lang)}
              </p>
            </div>

            <p className="text-xs text-[#475569] leading-relaxed">{t(item.subtitle, lang)}</p>

            <ul className="space-y-1 text-xs text-[#475569]">
              {item.specs.map((spec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#00B4D8] font-mono">—</span>
                  <span>{t(spec, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between gap-3">
          {item.dailyRateCad !== null ? (
            <p className="font-mono text-sm font-bold text-[#0B1F3F]">
              ${item.dailyRateCad}{' '}
              <span className="text-[11px] font-normal text-[#64748B]">
                CAD / {lang === 'zh' ? '天' : 'day'}
              </span>
            </p>
          ) : (
            <p className="font-mono text-xs font-semibold text-[#475569]">
              {lang === 'zh' ? '按需确认 / 随单配套' : 'By Request / Add-on'}
            </p>
          )}
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
            {item.code}
          </span>
        </div>
      </article>
    );
  };

  return (
    <div className="bg-white">
      {/* Clean Institutional Dark Header */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? 'PGPA 器材租赁中心 · 温哥华'
              : 'PGPA EQUIPMENT LENDING · VANCOUVER'}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {t(GEAR_UI_COPY.title, lang)}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
                {t(GEAR_UI_COPY.subtitle, lang)}
              </p>
            </div>

            {/* 4-Section Quick Index */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 text-xs font-mono">
              {GEAR_SECTION_ORDER.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`text-left px-3 py-2.5 border transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'border-[#00B4D8] bg-[#00B4D8]/15 text-white'
                      : 'border-white/15 bg-white/[0.03] text-slate-200 hover:border-white/40'
                  }`}
                >
                  <span className="block text-[10px] text-[#7DD3FC]">
                    {SECTION_INDEX[cat]} · {counts[cat]}
                  </span>
                  <span className="font-semibold">{t(GEAR_UI_COPY.categories[cat], lang)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Four-Section Tab Bar + Contextual Subcategory Filter + Search */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-3.5">
          {/* Primary 4 Sections */}
          <div
            className="flex flex-wrap items-center justify-between gap-3"
            role="tablist"
            aria-label={lang === 'zh' ? '器材四大板块' : 'Equipment sections'}
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                role="tab"
                data-testid="gear-tab-all"
                aria-selected={selectedCategory === 'all'}
                onClick={() => handleSelectCategory('all')}
                className={`px-3.5 py-2 rounded text-xs font-mono transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#0B1F3F] text-white font-semibold'
                    : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
                }`}
              >
                {t(GEAR_UI_COPY.categories.all, lang)}{' '}
                <span className="opacity-70">({counts.total})</span>
              </button>

              {GEAR_SECTION_ORDER.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  data-testid={`gear-tab-${cat}`}
                  aria-selected={selectedCategory === cat}
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-3.5 py-2 rounded text-xs font-mono transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0B1F3F] text-white font-semibold'
                      : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
                  }`}
                >
                  {SECTION_INDEX[cat]} · {t(GEAR_UI_COPY.categories[cat], lang)}{' '}
                  <span className="opacity-70">({counts[cat]})</span>
                </button>
              ))}
            </div>

            {/* Search & In-Stock Toggle */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-64 lg:flex-none">
                <Search
                  className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="gear-search" className="sr-only">
                  {t(GEAR_UI_COPY.searchPlaceholder, lang)}
                </label>
                <input
                  id="gear-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(GEAR_UI_COPY.searchPlaceholder, lang)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-[#CBD5E1] rounded text-[#0B1F3F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B1F3F]"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-mono text-[#475569] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(e) => setAvailableOnly(e.target.checked)}
                  className="rounded border-[#CBD5E1] text-[#0B1F3F] focus:ring-[#00B4D8]"
                />
                <span>{t(GEAR_UI_COPY.availableOnly, lang)}</span>
              </label>
            </div>
          </div>

          {/* Contextual Subcategory Bar for Cameras / Lenses / Accessories */}
          {activeCategorySubtypes.length > 0 && (
            <div
              data-testid="gear-subcategory-bar"
              className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E2E8F0]"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] mr-1">
                {lang === 'zh' ? '细分品类：' : 'Subcategory:'}
              </span>
              <button
                type="button"
                data-testid="gear-sub-all"
                onClick={() => handleSelectSubcategory('all')}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                  selectedSubcategory === 'all'
                    ? 'bg-[#00B4D8]/20 text-[#0B1F3F] font-semibold border border-[#00B4D8]'
                    : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F]'
                }`}
              >
                {t(GEAR_UI_COPY.subcategories.all, lang)}
              </button>
              {activeCategorySubtypes.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  data-testid={`gear-sub-${sub}`}
                  onClick={() => handleSelectSubcategory(sub)}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                    selectedSubcategory === sub
                      ? 'bg-[#00B4D8]/20 text-[#0B1F3F] font-semibold border border-[#00B4D8]'
                      : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F]'
                  }`}
                >
                  {t(GEAR_UI_COPY.subcategories[sub], lang)}{' '}
                  <span className="opacity-70">({counts.subcategories[sub]})</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content: Full-Width 4 Structured Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="space-y-12">
          {groupedSections.length === 0 ? (
            <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center space-y-3">
              <p className="font-serif text-xl font-bold text-[#0B1F3F]">
                {lang === 'zh' ? '未找到匹配的器材条目' : 'No matching equipment found'}
              </p>
              <button
                type="button"
                onClick={() => {
                  handleSelectCategory('all');
                  setAvailableOnly(false);
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded bg-[#0B1F3F] text-white text-xs font-mono cursor-pointer"
              >
                {lang === 'zh' ? '重置全部筛选' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            groupedSections.map((section) => {
              const showSubheaders = section.category !== 'dji';
              return (
                <section
                  key={section.category}
                  data-testid={`gear-section-${section.category}`}
                  className="space-y-6"
                >
                  {/* Section Title Bar */}
                  <div className="pb-3 border-b-2 border-[#0B1F3F] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
                        {lang === 'zh'
                          ? `板块 ${SECTION_INDEX[section.category]}`
                          : `SECTION ${SECTION_INDEX[section.category]}`}
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3F]">
                        {t(GEAR_UI_COPY.categories[section.category], lang)}
                      </h2>
                      <p className="text-xs text-[#64748B] mt-1">
                        {t(GEAR_UI_COPY.sectionDescriptions[section.category], lang)}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#475569] shrink-0">
                      {section.items.length} {lang === 'zh' ? '项器材' : 'items'}
                    </span>
                  </div>

                  {/* Subcategory Groups */}
                  <div className="space-y-8">
                    {section.subgroups.map((group) => (
                      <div
                        key={group.subcategory}
                        data-testid={`gear-subgroup-${group.subcategory}`}
                        className="space-y-4"
                      >
                        {showSubheaders && (
                          <div className="flex items-center justify-between gap-3 bg-[#F8FAFC] border-l-3 border-[#00B4D8] px-3.5 py-2">
                            <h3 className="font-serif text-base font-bold text-[#0B1F3F]">
                              {t(GEAR_UI_COPY.subcategories[group.subcategory], lang)}
                            </h3>
                            <span className="font-mono text-[11px] text-[#64748B]">
                              {group.items.length} {lang === 'zh' ? '项' : 'item(s)'}
                            </span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {group.items.map(renderGearCard)}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </section>

      {/* Lending Terms & Payment Policy Strip */}
      <section className="bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00B4D8] font-semibold">
              {GEAR_UI_COPY.policyIndex} {lang === 'zh' ? '借用规范' : 'TERMS'}
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3F] mt-1">
              {t(GEAR_UI_COPY.policyHeading, lang)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GEAR_LENDING_POLICIES.map((policy) => (
              <div
                key={policy.number}
                className="bg-white border border-[#E2E8F0] p-6 space-y-2"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#00B4D8] font-semibold">
                  {policy.number}
                </p>
                <h3 className="font-serif text-lg font-bold text-[#0B1F3F]">
                  {t(policy.title, lang)}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {t(policy.body, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
