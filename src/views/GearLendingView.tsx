import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Check, Copy, Mail, Search, ShieldCheck } from 'lucide-react';
import { t } from '../data/siteConfig';
import {
  EQUIPMENT_CATEGORIES,
  EQUIPMENT_OWNERSHIP_LABELS,
  EQUIPMENT_SHOWCASE_ITEMS,
  INSTITUTIONAL_IDENTITY,
} from '../data/institutionalData';
import type { Language } from '../utils/archiveFilter';
import { buildMailtoUrl } from '../utils/emailLinks';
import {
  filterEquipmentShowcase,
  type EquipmentCategoryId,
  type EquipmentOwnershipStatus,
} from '../utils/institutional';

interface GearLendingViewProps {
  lang: Language;
  onCopySuccess: (message: string) => void;
}

export function GearLendingView({ lang, onCopySuccess }: GearLendingViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | EquipmentCategoryId>('all');
  const [selectedOwnership, setSelectedOwnership] = useState<'all' | EquipmentOwnershipStatus>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredItems = useMemo(
    () =>
      filterEquipmentShowcase(
        EQUIPMENT_SHOWCASE_ITEMS,
        selectedCategory,
        selectedOwnership,
        searchQuery
      ),
    [selectedCategory, selectedOwnership, searchQuery]
  );

  const ownershipBadgeStyle = (status: EquipmentOwnershipStatus) => {
    switch (status) {
      case 'association-owned':
        return 'bg-[#0B1F3F] text-white border-[#0B1F3F]';
      case 'member-owned':
        return 'bg-[#00B4D8]/12 text-[#0B1F3F] border-[#00B4D8]/50';
      case 'partner-access':
        return 'bg-[#B89758]/15 text-[#0B1F3F] border-[#B89758]/50';
      case 'planned':
        return 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]';
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(INSTITUTIONAL_IDENTITY.primaryContactEmail);
    } catch {
      // ignore clipboard errors
    }
    setCopiedEmail(true);
    onCopySuccess(
      lang === 'zh'
        ? `已复制 ${INSTITUTIONAL_IDENTITY.primaryContactEmail}`
        : `Copied ${INSTITUTIONAL_IDENTITY.primaryContactEmail}`
    );
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="bg-white">
      {/* Sony Alpha / Cinema Line Inspired Dark Institutional Header */}
      <section className="bg-[#07152D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18 space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
            {lang === 'zh'
              ? 'PGPA 专业影像设备与制作能力体系'
              : 'PGPA EQUIPMENT & PRODUCTION CAPABILITIES'}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {lang === 'zh'
                  ? '面向新闻摄影与纪录影视的专业制作系统'
                  : 'Production-Ready Imaging & Cinema Systems'}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
                {lang === 'zh'
                  ? '展示 PGPA 支撑体育新闻报道、大型青年活动与纪录短片制作的核心 Sony Alpha 摄影系统、超长焦镜头、DJI 影视稳定器及后期工作流，并透明区分成员自有共享设备、合作调用渠道与未来计划扩充方向。'
                  : 'An institutional overview of the Sony Alpha cameras, telephoto optics, DJI stabilization systems, and editorial workflows supporting PGPA sports journalism and filmmaking — transparently distinguishing member-owned kits, partner access, and planned acquisitions.'}
              </p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-4 lg:pt-0 lg:pl-6 space-y-2 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-2 text-[#7DD3FC]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'zh' ? '资产权属与隐私透明声明' : 'TRANSPARENCY & SECURITY'}</span>
              </div>
              <p className="leading-relaxed">
                {lang === 'zh'
                  ? '每项设备均明确标注权属与可用状态，绝不公开私人序列号、存放地址或资产估值，亦不将规划中设备虚构为协会现有资产。'
                  : 'Every listing states its true ownership or roadmap status. No private serial numbers, residential locations, or asset valuations are published.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Equipment categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#0B1F3F] text-white font-semibold'
                  : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
              }`}
            >
              {lang === 'zh' ? '全部系统' : 'All Systems'} ({EQUIPMENT_SHOWCASE_ITEMS.length})
            </button>
            {EQUIPMENT_CATEGORIES.map((cat) => {
              const count = EQUIPMENT_SHOWCASE_ITEMS.filter((i) => i.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#0B1F3F] text-white font-semibold'
                      : 'bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#0B1F3F] hover:text-[#0B1F3F]'
                  }`}
                >
                  {t(cat.label, lang)} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Ownership Status Filter + Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0]">
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setSelectedOwnership('all')}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                  selectedOwnership === 'all'
                    ? 'bg-[#0B1F3F] text-white'
                    : 'text-[#475569] hover:text-[#0B1F3F]'
                }`}
              >
                {lang === 'zh' ? '全部权属状态' : 'All Ownership Status'}
              </button>
              {(
                [
                  'member-owned',
                  'association-owned',
                  'partner-access',
                  'planned',
                ] as EquipmentOwnershipStatus[]
              ).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedOwnership(status)}
                  className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    selectedOwnership === status
                      ? 'bg-[#00B4D8]/20 text-[#0B1F3F] font-semibold border border-[#00B4D8]'
                      : 'text-[#64748B] hover:text-[#0B1F3F] border border-transparent'
                  }`}
                >
                  {t(EQUIPMENT_OWNERSHIP_LABELS[status], lang)}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="equipment-search" className="sr-only">
                {lang === 'zh' ? '搜索设备型号或用途' : 'Search equipment model or use case'}
              </label>
              <input
                id="equipment-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'zh' ? '搜索 Sony、DJI、长焦、稳定器...' : 'Search Sony, DJI, telephoto, gimbal...'
                }
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-[#CBD5E1] rounded text-[#0B1F3F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B1F3F]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {filteredItems.length === 0 ? (
          <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center space-y-3">
            <p className="font-serif text-xl font-bold text-[#0B1F3F]">
              {lang === 'zh' ? '未找到匹配的设备条目' : 'No matching equipment entries'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedOwnership('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded bg-[#0B1F3F] text-white text-xs font-mono cursor-pointer"
            >
              {lang === 'zh' ? '重置筛选' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => {
              const catLabel = EQUIPMENT_CATEGORIES.find((c) => c.id === item.category)?.label;
              return (
                <article
                  key={item.id}
                  data-testid={`equipment-card-${item.id}`}
                  className="border border-[#E2E8F0] bg-white flex flex-col justify-between overflow-hidden hover:border-[#0B1F3F] transition-colors"
                >
                  <div>
                    {/* Studio Image Stage OR Architectural Spec Plate for Roadmap Items */}
                    {item.imageUrl ? (
                      <div
                        data-keep-light="true"
                        className="h-56 bg-white border-b border-[#E2E8F0] p-6 flex items-center justify-center overflow-hidden"
                      >
                        <img
                          src={item.imageUrl}
                          alt={t(item.name, lang)}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="h-36 bg-[#07152D] border-b border-[#E2E8F0] p-6 flex flex-col justify-between text-white">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#7DD3FC]">
                          <span>{item.code}</span>
                          <span>{catLabel ? t(catLabel, lang) : item.category}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Camera className="w-5 h-5 text-[#00B4D8] shrink-0" aria-hidden="true" />
                          <span className="font-mono text-xs text-slate-200">{item.model}</span>
                        </div>
                      </div>
                    )}

                    {/* Specs & Metadata */}
                    <div className="p-6 space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                        <span className="text-[#64748B]">
                          {item.brand} · {item.model}
                        </span>
                        <span
                          className={`px-2 py-0.5 border font-semibold ${ownershipBadgeStyle(
                            item.ownershipStatus
                          )}`}
                        >
                          {t(EQUIPMENT_OWNERSHIP_LABELS[item.ownershipStatus], lang)}
                        </span>
                      </div>

                      <div>
                        <h2 className="font-serif text-xl font-bold text-[#0B1F3F] leading-snug">
                          {t(item.name, lang)}
                        </h2>
                        <p className="font-mono text-[11px] text-[#00B4D8] mt-1">
                          {t(item.mountOrSystem, lang)}
                        </p>
                      </div>

                      <ul className="space-y-1.5 text-xs text-[#475569] leading-relaxed">
                        {item.specs.map((spec, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#00B4D8] font-mono">—</span>
                            <span>{t(spec, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      {lang === 'zh' ? '核心应用场景' : 'PRIMARY EDITORIAL USE'}
                    </p>
                    <p className="text-xs text-[#0B1F3F] leading-relaxed">
                      {t(item.primaryUse, lang)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Institutional Production & Equipment Inquiry Strip */}
        <section className="bg-[#0B1F3F] text-white p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC]">
              {lang === 'zh' ? '成员制作协作与器材咨询' : 'PRODUCTION COORDINATION & EQUIPMENT INQUIRIES'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {lang === 'zh'
                ? '如需为 PGPA 报道任务或合作项目咨询器材配置'
                : 'Coordinating Equipment for Assigned Coverage or Youth Productions'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {lang === 'zh'
                ? 'PGPA 现有设备体系主要用于支持协会新闻报道、影视制作与成员教学实践。成员或非营利合作项目如有拍摄配置需求，请直接邮件联系总编辑专席核实可用档期与使用规范。'
                : 'PGPA equipment supports assigned visual journalism, documentary production, and PGPA Academy training. For internal assignment allocation or non-profit collaboration inquiries, contact our coordination desk directly by email.'}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <a
              href={buildMailtoUrl({
                to: INSTITUTIONAL_IDENTITY.primaryContactEmail,
                subject:
                  lang === 'zh'
                    ? '[PGPA 设备与制作协作咨询]'
                    : '[PGPA Equipment & Production Inquiry]',
              })}
              data-keep-light="true"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-white text-[#0B1F3F] text-sm font-semibold hover:bg-slate-100 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
              <span>{lang === 'zh' ? '发送邮件咨询器材档期' : 'Email Equipment Desk'}</span>
            </a>

            <div className="flex items-center justify-between gap-2 px-3 py-2 border border-white/20 rounded text-xs font-mono">
              <span className="truncate text-slate-200">
                {INSTITUTIONAL_IDENTITY.primaryContactEmail}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 text-[#7DD3FC] hover:text-white cursor-pointer shrink-0"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? (lang === 'zh' ? '已复制' : 'Copied') : lang === 'zh' ? '复制' : 'Copy'}</span>
              </button>
            </div>

            <Link
              to="/policies#conduct"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-mono text-slate-300 hover:text-white pt-1"
            >
              <span>{lang === 'zh' ? '查看成员行为与场馆规范' : 'View Member Conduct & Venue Rules'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </section>
    </div>
  );
}
