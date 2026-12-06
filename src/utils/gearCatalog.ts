import type { BilingualText, Language } from './archiveFilter';

export type GearCategory = 'body' | 'lens' | 'accessories';
export type GearCategoryFilter = 'all' | GearCategory;

export type GearSubcategory = 'sony-body' | 'sony-zoom' | 'sony-prime' | 'dji';

export type GearSubcategoryFilter = 'all' | GearSubcategory;

export type GearAvailability = 'available' | 'by-request' | 'on-assignment';
export type BorrowerRole = 'member' | 'student' | 'nonprofit';
export type PaymentMethod = 'etransfer' | 'wechat' | 'cash';

export interface GearItem {
  id: string;
  code: string;
  category: GearCategory;
  subcategory: GearSubcategory;
  brand: string;
  availability: GearAvailability;
  /** Daily lending fee in CAD, or null for complimentary add-on / by-request quote */
  dailyRateCad: number | null;
  /** Local uploaded product photo path */
  imageUrl: string;
  name: BilingualText;
  subtitle: BilingualText;
  mountOrFormat: BilingualText;
  specs: BilingualText[];
  notes: BilingualText;
}

export interface GearInventoryByCategory {
  body: GearItem[];
  lens: GearItem[];
  accessories: GearItem[];
}

export interface GearRequestFormInput {
  borrowerName: string;
  borrowerEmail: string;
  borrowerRole: BorrowerRole;
  paymentMethod: PaymentMethod;
  startDate: string;
  endDate: string;
  purpose: string;
  selectedIds: string[];
}

export interface GearRequestValidationResult {
  valid: boolean;
  errors: Partial<
    Record<'selectedIds' | 'borrowerName' | 'borrowerEmail' | 'dates' | 'purpose', BilingualText>
  >;
}

export interface RentalEstimate {
  days: number;
  dailySubtotalCad: number;
  estimatedTotalCad: number;
  hasQuoteItems: boolean;
}

export const CATEGORY_SUBCATEGORIES: Record<GearCategory, GearSubcategory[]> = {
  body: ['sony-body'],
  lens: ['sony-zoom', 'sony-prime'],
  accessories: ['dji'],
};

const VALID_SUBCATEGORIES = new Set<GearSubcategory>([
  'sony-body',
  'sony-zoom',
  'sony-prime',
  'dji',
]);

export function flattenGearInventory(inventory: GearInventoryByCategory): GearItem[] {
  return [...inventory.body, ...inventory.lens, ...inventory.accessories].filter(
    (item) => Boolean(item.imageUrl && item.imageUrl.trim())
  );
}

export function parseGearCategoryParam(search: string): GearCategoryFilter {
  const params = new URLSearchParams(search);
  const raw = params.get('category');
  if (raw === 'body' || raw === 'lens' || raw === 'accessories') {
    return raw;
  }
  if (raw === 'bodies' || raw === 'cameras') return 'body';
  if (raw === 'lenses') return 'lens';
  if (raw === 'assets') return 'accessories';
  return 'all';
}

export function parseGearSubcategoryParam(search: string): GearSubcategoryFilter {
  const params = new URLSearchParams(search);
  const raw = params.get('sub');
  if (raw && VALID_SUBCATEGORIES.has(raw as GearSubcategory)) {
    return raw as GearSubcategory;
  }
  return 'all';
}

export function getParentCategoryForSubcategory(sub: GearSubcategory): GearCategory {
  if (sub === 'sony-body') return 'body';
  if (sub === 'sony-zoom' || sub === 'sony-prime') return 'lens';
  return 'accessories';
}

export function getGearCategoryCounts(items: GearItem[]): {
  total: number;
  body: number;
  lens: number;
  accessories: number;
  subcategories: Record<GearSubcategory, number>;
} {
  let body = 0;
  let lens = 0;
  let accessories = 0;
  const subcategories: Record<GearSubcategory, number> = {
    'sony-body': 0,
    'sony-zoom': 0,
    'sony-prime': 0,
    dji: 0,
  };

  for (const item of items) {
    if (item.category === 'body') body += 1;
    else if (item.category === 'lens') lens += 1;
    else if (item.category === 'accessories') accessories += 1;
    if (item.subcategory in subcategories) {
      subcategories[item.subcategory] += 1;
    }
  }

  return { total: items.length, body, lens, accessories, subcategories };
}

export function filterGearItems(
  items: GearItem[],
  category: GearCategoryFilter,
  availableOnly: boolean,
  query: string,
  subcategory: GearSubcategoryFilter = 'all'
): GearItem[] {
  const q = query.trim().toLowerCase();

  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }
    if (subcategory !== 'all' && item.subcategory !== subcategory) {
      return false;
    }
    if (availableOnly && item.availability !== 'available') {
      return false;
    }
    if (!q) {
      return true;
    }
    const haystack = [
      item.code,
      item.brand,
      item.subcategory,
      item.name.en,
      item.name.zh,
      item.subtitle.en,
      item.subtitle.zh,
      item.mountOrFormat.en,
      item.mountOrFormat.zh,
      item.notes.en,
      item.notes.zh,
      item.dailyRateCad !== null ? `$${item.dailyRateCad}` : '',
      ...item.specs.flatMap((s) => [s.en, s.zh]),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function calculateRentalDays(startDate: string, endDate: string): number {
  if (!startDate || !endDate || endDate < startDate) {
    return 1;
  }
  const start = new Date(`${startDate}T00:00:00Z`).getTime();
  const end = new Date(`${endDate}T00:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end)) {
    return 1;
  }
  const diffDays = Math.round((end - start) / 86_400_000);
  return Math.max(1, diffDays);
}

export function calculateRentalEstimate(
  items: GearItem[],
  selectedIds: string[],
  startDate: string,
  endDate: string
): RentalEstimate {
  const selected = items.filter((item) => selectedIds.includes(item.id));
  const days = calculateRentalDays(startDate, endDate);
  let dailySubtotalCad = 0;
  let hasQuoteItems = false;

  for (const item of selected) {
    if (item.dailyRateCad !== null) {
      dailySubtotalCad += item.dailyRateCad;
    } else {
      hasQuoteItems = true;
    }
  }

  return {
    days,
    dailySubtotalCad,
    estimatedTotalCad: dailySubtotalCad * days,
    hasQuoteItems,
  };
}

export function validateGearRequest(input: GearRequestFormInput): GearRequestValidationResult {
  const errors: GearRequestValidationResult['errors'] = {};

  if (input.selectedIds.length === 0) {
    errors.selectedIds = {
      en: 'Select at least one camera body, lens, or accessory to submit a loan request.',
      zh: '请先在左侧器材表中至少选择一项相机、镜头或配件。',
    };
  }

  if (input.borrowerName.trim().length < 2) {
    errors.borrowerName = {
      en: 'Please enter your full name.',
      zh: '请填写您的姓名。',
    };
  }

  const emailTrimmed = input.borrowerEmail.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.borrowerEmail = {
      en: 'Please enter a valid contact email address.',
      zh: '请填写有效的联系邮箱地址。',
    };
  }

  if (!input.startDate || !input.endDate) {
    errors.dates = {
      en: 'Please select both pickup/start and return/end dates.',
      zh: '请选择取件/开始日期与归还/结束日期。',
    };
  } else if (input.endDate < input.startDate) {
    errors.dates = {
      en: 'Return date must be on or after the pickup date.',
      zh: '归还日期不能早于开始日期。',
    };
  }

  if (input.purpose.trim().length < 8) {
    errors.purpose = {
      en: 'Briefly describe the match, shoot, or assignment (at least 8 characters).',
      zh: '请简要说明拍摄赛事或外拍用途（至少 8 个字符）。',
    };
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getPaymentMethodLabel(method: PaymentMethod, lang: Language): string {
  if (method === 'wechat') {
    return lang === 'zh' ? '微信支付 (WeChat Pay)' : 'WeChat Pay (微信支付)';
  }
  if (method === 'cash') {
    return lang === 'zh' ? '现金支付 (Cash)' : 'Cash (CAD)';
  }
  return lang === 'zh' ? 'Interac e-Transfer 转账' : 'Interac e-Transfer';
}

export function formatGearRequestSummary(
  refCode: string,
  input: GearRequestFormInput,
  items: GearItem[],
  lang: Language
): string {
  const selectedItems = items.filter((item) => input.selectedIds.includes(item.id));
  const estimate = calculateRentalEstimate(items, input.selectedIds, input.startDate, input.endDate);
  const paymentLabel = getPaymentMethodLabel(input.paymentMethod, lang);

  const roleLabel =
    lang === 'zh'
      ? input.borrowerRole === 'member'
        ? 'PGPA 成员'
        : input.borrowerRole === 'student'
          ? '温哥华青年 / 学生创作者'
          : '合作社区 / 非营利机构'
      : input.borrowerRole === 'member'
        ? 'PGPA Member'
        : input.borrowerRole === 'student'
          ? 'Vancouver Youth / Student Creator'
          : 'Community / Non-Profit Partner';

  const lines =
    lang === 'zh'
      ? [
          `【PGPA 器材租借申请】`,
          `申请编号：${refCode}`,
          `接收专席：jageraaron711@gmail.com`,
          `申请人：${input.borrowerName.trim()} (${roleLabel})`,
          `联系邮箱：${input.borrowerEmail.trim()}`,
          `借用周期：${input.startDate} 至 ${input.endDate}（共 ${estimate.days} 天）`,
          `支付方式：${paymentLabel}`,
          `借用器材 (${selectedItems.length} 项)：`,
          ...selectedItems.map(
            (item) =>
              `- [${item.code}] ${item.name.zh} — ${
                item.dailyRateCad !== null ? `$${item.dailyRateCad} CAD/天` : '随单配套 / 按需确认'
              }`
          ),
          `预估费用：$${estimate.estimatedTotalCad} CAD（日租金合计 $${estimate.dailySubtotalCad} × ${estimate.days} 天${
            estimate.hasQuoteItems ? '，另含随单配套项' : ''
          }）`,
          `拍摄 / 外拍说明：${input.purpose.trim()}`,
        ]
      : [
          `[PGPA Equipment Loan Request]`,
          `Reference: ${refCode}`,
          `Recipient: jageraaron711@gmail.com`,
          `Applicant: ${input.borrowerName.trim()} (${roleLabel})`,
          `Email: ${input.borrowerEmail.trim()}`,
          `Loan Period: ${input.startDate} to ${input.endDate} (${estimate.days} day${
            estimate.days > 1 ? 's' : ''
          })`,
          `Payment Method: ${paymentLabel}`,
          `Requested Equipment (${selectedItems.length}):`,
          ...selectedItems.map(
            (item) =>
              `- [${item.code}] ${item.name.en} — ${
                item.dailyRateCad !== null ? `$${item.dailyRateCad} CAD/day` : 'Add-on / By Request'
              }`
          ),
          `Estimated Total: $${estimate.estimatedTotalCad} CAD ($${estimate.dailySubtotalCad}/day × ${
            estimate.days
          } day${estimate.days > 1 ? 's' : ''}${
            estimate.hasQuoteItems ? ' + add-on item(s)' : ''
          })`,
          `Shoot / Assignment Note: ${input.purpose.trim()}`,
        ];

  return lines.join('\n');
}
