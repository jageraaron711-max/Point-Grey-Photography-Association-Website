import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRentalDays,
  calculateRentalEstimate,
  filterGearItems,
  flattenGearInventory,
  formatGearRequestSummary,
  getGearCategoryCounts,
  getParentCategoryForSubcategory,
  parseGearCategoryParam,
  parseGearSubcategoryParam,
  validateGearRequest,
  type GearInventoryByCategory,
} from './gearCatalog';

const SAMPLE_INVENTORY: GearInventoryByCategory = {
  body: [
    {
      id: 'b1',
      code: 'BODY-01',
      category: 'body',
      subcategory: 'sony-body',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 40,
      imageUrl: '/assets/aistudio/a7r6_6ad335fa.webp',
      name: { en: 'Sony A7R VI (a7r6)', zh: 'Sony A7R VI (a7r6) 全画幅机身' },
      subtitle: { en: 'High-resolution flagship', zh: '高像素旗舰机身' },
      mountOrFormat: { en: 'Sony E-Mount', zh: 'Sony E 卡口' },
      specs: [{ en: 'Dual card slots', zh: '双卡槽备份' }],
      notes: { en: 'Bring SD/CFexpress.', zh: '请自备存储卡。' },
    },
  ],
  lens: [
    {
      id: 'l1',
      code: 'LENS-01',
      category: 'lens',
      subcategory: 'sony-zoom',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 25,
      imageUrl: '/assets/aistudio/200-600_34b42c14.webp',
      name: { en: 'Sony FE 200-600mm F5.6-6.3 G OSS', zh: 'Sony FE 200-600mm 超长焦变焦' },
      subtitle: { en: 'Super-telephoto zoom', zh: '体育赛场超长焦' },
      mountOrFormat: { en: 'Sony E-Mount', zh: 'Sony E 卡口' },
      specs: [{ en: 'Internal zoom', zh: '内变焦结构' }],
      notes: { en: 'Includes tripod collar.', zh: '含脚架环。' },
    },
    {
      id: 'l2',
      code: 'LENS-04',
      category: 'lens',
      subcategory: 'sony-prime',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 15,
      imageUrl: '/assets/aistudio/101633_original_local_1200x1050_v3_converted_d4696872.webp',
      name: { en: 'Sony FE 14mm F1.8 GM', zh: 'Sony FE 14mm F1.8 GM 超广角定焦' },
      subtitle: { en: 'Ultra-wide prime', zh: '超广角大光圈定焦' },
      mountOrFormat: { en: 'Sony E-Mount', zh: 'Sony E 卡口' },
      specs: [{ en: 'F1.8 aperture', zh: 'F1.8 大光圈' }],
      notes: { en: 'Soft case included.', zh: '含镜头软包。' },
    },
  ],
  accessories: [
    {
      id: 'dji-mavic',
      code: 'DJI-01',
      category: 'accessories',
      subcategory: 'dji',
      brand: 'DJI',
      availability: 'available',
      dailyRateCad: 225,
      imageUrl: '/assets/aistudio/d99bb612d093709739762b240dfc0709_ultra_2f1b19a3.png',
      name: { en: 'DJI Mavic 3 Pro', zh: 'DJI Mavic 3 Pro 航拍无人机' },
      subtitle: { en: 'Triple-camera aerial kit', zh: '哈苏三摄航拍套装' },
      mountOrFormat: { en: 'DJI Aerial', zh: 'DJI 航拍' },
      specs: [{ en: 'DJI RC + extra batteries', zh: '带屏遥控器 + 多块电池' }],
      notes: { en: 'Airspace compliance required.', zh: '须遵守空域法规。' },
    },
    {
      id: 'dji-rs4',
      code: 'DJI-02',
      category: 'accessories',
      subcategory: 'dji',
      brand: 'DJI',
      availability: 'available',
      dailyRateCad: 100,
      imageUrl: '/assets/aistudio/b4a891ecf797c26ae9bc51d523ec166e_ultra_89032bc6.jpg',
      name: { en: 'DJI RS 4 Pro', zh: 'DJI RS 4 Pro 稳定器' },
      subtitle: { en: 'Carbon fiber cinema gimbal', zh: '碳纤维三轴稳定器' },
      mountOrFormat: { en: 'DJI Stabilizer', zh: 'DJI 稳定器' },
      specs: [{ en: '4.5kg payload', zh: '4.5kg 负载' }],
      notes: { en: 'Includes quick-release plate.', zh: '含快装板。' },
    },
  ],
};

test('flattenGearInventory, category/subcategory params and counts work cleanly', () => {
  const flat = flattenGearInventory(SAMPLE_INVENTORY);
  assert.equal(flat.length, 5);
  assert.ok(flat.every((item) => Boolean(item.imageUrl)));
  const counts = getGearCategoryCounts(flat);
  assert.equal(counts.total, 5);
  assert.equal(counts.body, 1);
  assert.equal(counts.lens, 2);
  assert.equal(counts.accessories, 2);
  assert.equal(counts.subcategories['sony-zoom'], 1);
  assert.equal(counts.subcategories['sony-prime'], 1);
  assert.equal(counts.subcategories.dji, 2);

  assert.equal(parseGearCategoryParam('?category=body'), 'body');
  assert.equal(parseGearCategoryParam('?category=lenses'), 'lens');
  assert.equal(parseGearSubcategoryParam('?sub=sony-prime'), 'sony-prime');
  assert.equal(parseGearSubcategoryParam('?sub=dji'), 'dji');
  assert.equal(parseGearSubcategoryParam('?sub=battery'), 'all');
  assert.equal(parseGearSubcategoryParam('?sub=invalid'), 'all');
  assert.equal(getParentCategoryForSubcategory('sony-prime'), 'lens');
  assert.equal(getParentCategoryForSubcategory('dji'), 'accessories');
});

test('filterGearItems filters by category, subcategory, availability, and search', () => {
  const flat = flattenGearInventory(SAMPLE_INVENTORY);
  assert.equal(filterGearItems(flat, 'lens', false, '', 'sony-zoom').length, 1);
  assert.equal(filterGearItems(flat, 'lens', false, '', 'sony-prime').length, 1);
  assert.equal(filterGearItems(flat, 'accessories', false, '', 'dji').length, 2);
  assert.equal(filterGearItems(flat, 'all', true, '').length, 5);
  assert.equal(filterGearItems(flat, 'all', false, 'a7r6').length, 1);
  assert.equal(filterGearItems(flat, 'all', false, 'Mavic 3 Pro').length, 1);
  assert.equal(filterGearItems(flat, 'all', false, '$225').length, 1);
});

test('calculateRentalDays and calculateRentalEstimate compute accurate CAD totals', () => {
  const flat = flattenGearInventory(SAMPLE_INVENTORY);
  assert.equal(calculateRentalDays('2026-12-05', '2026-12-05'), 1);
  assert.equal(calculateRentalDays('2026-12-05', '2026-12-08'), 3);

  const est = calculateRentalEstimate(flat, ['b1', 'l1'], '2026-12-05', '2026-12-07');
  assert.equal(est.days, 2);
  assert.equal(est.dailySubtotalCad, 65);
  assert.equal(est.estimatedTotalCad, 130);
  assert.equal(est.hasQuoteItems, false);

  const djiEst = calculateRentalEstimate(flat, ['dji-mavic', 'dji-rs4'], '2026-12-05', '2026-12-07');
  assert.equal(djiEst.days, 2);
  assert.equal(djiEst.dailySubtotalCad, 325);
  assert.equal(djiEst.estimatedTotalCad, 650);
  assert.equal(djiEst.hasQuoteItems, false);
});

test('validateGearRequest and formatGearRequestSummary include payment & recipient', () => {
  const flat = flattenGearInventory(SAMPLE_INVENTORY);
  const bad = validateGearRequest({
    borrowerName: 'A',
    borrowerEmail: 'invalid',
    borrowerRole: 'member',
    paymentMethod: 'wechat',
    startDate: '2026-12-06',
    endDate: '2026-12-05',
    purpose: 'hi',
    selectedIds: [],
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.selectedIds);
  assert.ok(bad.errors.dates);

  const validInput = {
    borrowerName: 'Justin Zhang',
    borrowerEmail: 'justin930408@gmail.com',
    borrowerRole: 'member' as const,
    paymentMethod: 'wechat' as const,
    startDate: '2026-12-05',
    endDate: '2026-12-07',
    purpose: 'Swangard Stadium matchday coverage.',
    selectedIds: ['b1', 'l1'],
  };
  assert.equal(validateGearRequest(validInput).valid, true);

  const zhSummary = formatGearRequestSummary('PGPA-GEAR-101', validInput, flat, 'zh');
  assert.match(zhSummary, /jageraaron711@gmail\.com/);
  assert.match(zhSummary, /微信支付/);
  assert.match(zhSummary, /\$130 CAD/);

  const enSummary = formatGearRequestSummary('PGPA-GEAR-101', validInput, flat, 'en');
  assert.match(enSummary, /jageraaron711@gmail\.com/);
  assert.match(enSummary, /WeChat Pay/);
  assert.match(enSummary, /\$130 CAD/);
});
