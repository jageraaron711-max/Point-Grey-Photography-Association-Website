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
  groupGearBySectionAndSubcategory,
  parseGearCategoryParam,
  parseGearSubcategoryParam,
  validateGearRequest,
  type GearInventoryByCategory,
} from './gearCatalog';

const SAMPLE_INVENTORY: GearInventoryByCategory = {
  dji: [
    {
      id: 'dji-mavic',
      code: 'DJI-01',
      category: 'dji',
      subcategory: 'dji-system',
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
      category: 'dji',
      subcategory: 'dji-system',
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
  camera: [
    {
      id: 'cam-a7r6',
      code: 'CAM-01',
      category: 'camera',
      subcategory: 'sony-camera',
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
    {
      id: 'cam-canon-film',
      code: 'CAM-04',
      category: 'camera',
      subcategory: 'canon-film',
      brand: 'Canon',
      availability: 'by-request',
      dailyRateCad: null,
      name: { en: 'Canon 35mm Film SLR', zh: '佳能 35mm 胶片单反相机' },
      subtitle: { en: 'Classic 35mm film camera', zh: '经典 35mm 胶片机身' },
      mountOrFormat: { en: '35mm Film', zh: '135 胶片' },
      specs: [{ en: 'Confirm model & film stock on request', zh: '按需确认具体机型与胶卷配套' }],
      notes: { en: 'Pairs with Canon zoom lens.', zh: '可搭配佳能变焦镜头与 135 胶卷。' },
    },
    {
      id: 'cam-instant',
      code: 'CAM-05',
      category: 'camera',
      subcategory: 'instant-camera',
      brand: 'Instant',
      availability: 'by-request',
      dailyRateCad: null,
      name: { en: 'Instant / Polaroid Camera', zh: '拍立得即时成像相机' },
      subtitle: { en: 'Instant print camera for events', zh: '活动与纪实即时成像相机' },
      mountOrFormat: { en: 'Instant Film', zh: '即时成像相纸' },
      specs: [{ en: 'Instant prints on location', zh: '现场即时出片' }],
      notes: { en: 'Confirm film pack availability.', zh: '相纸按需另配。' },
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
    {
      id: 'l3',
      code: 'LENS-05',
      category: 'lens',
      subcategory: 'canon-zoom',
      brand: 'Canon',
      availability: 'by-request',
      dailyRateCad: null,
      name: { en: 'Canon Zoom Lens', zh: '佳能变焦镜头' },
      subtitle: { en: 'Zoom optics for Canon film bodies', zh: '适配佳能胶片机的变焦镜头' },
      mountOrFormat: { en: 'Canon Mount', zh: '佳能卡口' },
      specs: [{ en: 'Confirm focal range on request', zh: '按需确认焦段与配套' }],
      notes: { en: 'Pairs with Canon film camera.', zh: '推荐与佳能胶片机一同借用。' },
    },
  ],
  accessories: [
    {
      id: 'acc-tripod',
      code: 'ACC-01',
      category: 'accessories',
      subcategory: 'tripod-monopod',
      brand: 'Support',
      availability: 'by-request',
      dailyRateCad: null,
      name: { en: 'Tripod & Sideline Monopod', zh: '三脚架与赛场独脚架' },
      subtitle: { en: 'Stable support for telephoto and video', zh: '长焦体育与视频稳定支撑' },
      mountOrFormat: { en: 'Arca-Swiss / 1/4"-20', zh: '阿卡快装 / 标准云台接口' },
      specs: [{ en: 'Lightweight field support', zh: '便携碳纤维/铝合金支撑' }],
      notes: { en: 'Recommended with 200-600mm.', zh: '推荐搭配 200-600mm 超长焦。' },
    },
    {
      id: 'acc-battery',
      code: 'ACC-02',
      category: 'accessories',
      subcategory: 'battery',
      brand: 'Power',
      availability: 'by-request',
      dailyRateCad: null,
      name: { en: 'Extra Camera & DJI Batteries', zh: '备用相机与 DJI 电池组' },
      subtitle: { en: 'Extended matchday power', zh: '长时赛事与外拍续航电池' },
      mountOrFormat: { en: 'NP-FZ100 / DJI Intelligent Battery', zh: '索尼 NP-FZ100 / DJI 智能电池' },
      specs: [{ en: 'Includes charger upon request', zh: '可随单配充电器' }],
      notes: { en: 'Specify camera or DJI model.', zh: '请在申请说明中注明所需型号。' },
    },
    {
      id: 'acc-grip',
      code: 'ACC-03',
      category: 'accessories',
      subcategory: 'grip',
      brand: 'Rig',
      availability: 'by-request',
      dailyRateCad: null,
      name: { en: 'Vertical & Handheld Grip', zh: '竖拍电池手柄与手持手柄' },
      subtitle: { en: 'Improved balance for vertical sports stills', zh: '提升长焦竖拍与手持操控稳定性' },
      mountOrFormat: { en: 'Camera / Gimbal Grip', zh: '机身竖拍手柄 / 稳定器提壶手柄' },
      specs: [{ en: 'Dual-battery vertical ergonomic handling', zh: '双电续航与舒适竖拍握持' }],
      notes: { en: 'Confirm body compatibility.', zh: '按机身型号随单配发。' },
    },
    {
      id: 'acc-film',
      code: 'ACC-04',
      category: 'accessories',
      subcategory: 'film-roll',
      brand: '35mm Film',
      availability: 'by-request',
      dailyRateCad: null,
      name: { en: '35mm Color / B&W Film Roll', zh: '135 彩色 / 黑白胶卷' },
      subtitle: { en: 'Film stock add-on for Canon film cameras', zh: '适配佳能胶片机的 135 胶卷配套' },
      mountOrFormat: { en: '35mm / 135 Format', zh: '135 标准胶卷' },
      specs: [{ en: 'Color negative & B&W options on request', zh: '彩色负片与黑白胶卷按需确认库存' }],
      notes: { en: 'Consumable stock confirmed at booking.', zh: '胶卷耗材按实际领用卷数核算。' },
    },
  ],
};

test('flattenGearInventory, four-section counts, grouping, and URL params work cleanly', () => {
  const flat = flattenGearInventory(SAMPLE_INVENTORY);
  assert.equal(flat.length, 12);

  const counts = getGearCategoryCounts(flat);
  assert.equal(counts.total, 12);
  assert.equal(counts.dji, 2);
  assert.equal(counts.camera, 3);
  assert.equal(counts.lens, 3);
  assert.equal(counts.accessories, 4);
  assert.equal(counts.subcategories['dji-system'], 2);
  assert.equal(counts.subcategories['sony-camera'], 1);
  assert.equal(counts.subcategories['canon-film'], 1);
  assert.equal(counts.subcategories['instant-camera'], 1);
  assert.equal(counts.subcategories['sony-zoom'], 1);
  assert.equal(counts.subcategories['sony-prime'], 1);
  assert.equal(counts.subcategories['canon-zoom'], 1);
  assert.equal(counts.subcategories['tripod-monopod'], 1);
  assert.equal(counts.subcategories.battery, 1);
  assert.equal(counts.subcategories.grip, 1);
  assert.equal(counts.subcategories['film-roll'], 1);

  const grouped = groupGearBySectionAndSubcategory(flat);
  assert.deepEqual(
    grouped.map((s) => s.category),
    ['dji', 'camera', 'lens', 'accessories']
  );
  assert.deepEqual(
    grouped[1].subgroups.map((g) => g.subcategory),
    ['sony-camera', 'canon-film', 'instant-camera']
  );
  assert.deepEqual(
    grouped[2].subgroups.map((g) => g.subcategory),
    ['sony-zoom', 'sony-prime', 'canon-zoom']
  );
  assert.deepEqual(
    grouped[3].subgroups.map((g) => g.subcategory),
    ['tripod-monopod', 'battery', 'grip', 'film-roll']
  );

  assert.equal(parseGearCategoryParam('?category=dji'), 'dji');
  assert.equal(parseGearCategoryParam('?category=camera'), 'camera');
  assert.equal(parseGearCategoryParam('?category=body'), 'camera');
  assert.equal(parseGearCategoryParam('?category=lenses'), 'lens');
  assert.equal(parseGearCategoryParam('?category=accessories'), 'accessories');
  assert.equal(parseGearSubcategoryParam('?sub=canon-film'), 'canon-film');
  assert.equal(parseGearSubcategoryParam('?sub=film-roll'), 'film-roll');
  assert.equal(parseGearSubcategoryParam('?sub=sony-body'), 'sony-camera');
  assert.equal(parseGearSubcategoryParam('?sub=invalid'), 'all');

  assert.equal(getParentCategoryForSubcategory('dji-system'), 'dji');
  assert.equal(getParentCategoryForSubcategory('instant-camera'), 'camera');
  assert.equal(getParentCategoryForSubcategory('canon-zoom'), 'lens');
  assert.equal(getParentCategoryForSubcategory('tripod-monopod'), 'accessories');
});

test('filterGearItems filters by category, subcategory, availability, and search', () => {
  const flat = flattenGearInventory(SAMPLE_INVENTORY);
  assert.equal(filterGearItems(flat, 'dji', false, '').length, 2);
  assert.equal(filterGearItems(flat, 'camera', false, '', 'canon-film').length, 1);
  assert.equal(filterGearItems(flat, 'lens', false, '', 'sony-prime').length, 1);
  assert.equal(filterGearItems(flat, 'accessories', false, '', 'battery').length, 1);
  assert.equal(filterGearItems(flat, 'all', true, '').length, 5);
  assert.equal(filterGearItems(flat, 'all', false, 'a7r6').length, 1);
  assert.equal(filterGearItems(flat, 'all', false, '胶卷').length, 2);
  assert.equal(filterGearItems(flat, 'all', false, '$225').length, 1);
});

test('calculateRentalDays and calculateRentalEstimate compute accurate CAD totals with quote items', () => {
  const flat = flattenGearInventory(SAMPLE_INVENTORY);
  assert.equal(calculateRentalDays('2026-12-05', '2026-12-05'), 1);
  assert.equal(calculateRentalDays('2026-12-05', '2026-12-08'), 3);

  const est = calculateRentalEstimate(flat, ['cam-a7r6', 'l1', 'acc-battery'], '2026-12-05', '2026-12-07');
  assert.equal(est.days, 2);
  assert.equal(est.dailySubtotalCad, 65);
  assert.equal(est.estimatedTotalCad, 130);
  assert.equal(est.hasQuoteItems, true);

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
    selectedIds: ['cam-a7r6', 'l1'],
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
