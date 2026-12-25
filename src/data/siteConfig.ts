import type {
  ArchiveItem,
  BilingualText,
  Language,
  MediumType,
  PublishStatus,
} from '../utils/archiveFilter';
import type { GearInventoryByCategory, PaymentMethod } from '../utils/gearCatalog';

/**
 * ============================================================================
 * POINT GREY PHOTOGRAPHY ASSOCIATION (PGPA) — CENTRALIZED SITE CONFIGURATION
 * ============================================================================
 * Publish only team-approved names, original work, verified coverage, and
 * confirmed partnerships. Set `publishStatus: 'published'` when an item is
 * verified and ready for public release.
 */

/**
 * Global preview gate.
 * Keep `false` in production so only `publishStatus: 'published'` items appear.
 */
export const SHOW_PREVIEW_DEMOS = false;

export const BRAND_ASSETS = {
  /** Clean transparent Greyhound-Aperture emblem uploaded by PGPA */
  emblemPath: '/assets/aistudio/a0a0e36ec5be61919b44205f78b6c9c8_a31b2e26.png',
  /** Official high-resolution square PGPA emblem ready for social media download */
  officialLogoDownloadPath: '/assets/pgpa-official-logo.jpg',
};

/**
 * [CONFIGURATION — PASTE REAL PRODUCTION URLS WHEN READY]
 * Any URL left blank or pointing to a generic platform homepage is
 * automatically hidden by `isValidExternalUrl()` across the entire app.
 */
export const EXTERNAL_LINKS = {
  /** Official external Visual Newsroom URL */
  pgNewsUrl: 'https://pgpavisualnewsroom.netlify.app/',
  /** Verified Selected Coverage index on Visual Newsroom */
  selectedCoverageUrl: 'https://pgpavisualnewsroom.netlify.app/selected-coverage/',
  /** Optional featured external article shown on Home only when pgNewsUrl is configured */
  featuredNewsStory: null as null | {
    title: BilingualText;
    date: string;
    url: string;
  },
  /** Official Instagram handle & URL (originated as student photography club account; operated independently of school administration) */
  instagramHandle: '@pg_photography_club',
  instagramUrl:
    'https://www.instagram.com/pg_photography_club?fqnt=djA5ejYzOXV3NGJ1&utm_source=qr',
  /** Member WeChat group — invite-only after member review (no public QR exposed) */
  wechatGroupName: {
    en: 'PGPA Member WeChat Group (Invite-Only)',
    zh: 'PGPA 成员微信社群（审核通过后邀请）',
  },
  wechatQrUrl: '',
  /** Official RedNotes (小红书) profile URL */
  redNotesUrl: 'https://xhslink.cn/m/7B1bQ9fJgbH',
  /** Official Video Channel (YouTube / Bilibili) profile URL (hidden until configured) */
  videoChannelUrl: '',
  /** External Google Form for Academy Workshop registration (hidden until configured) */
  workshopFormUrl: '',
  /** External Google Form for Contest Submissions (hidden until configured) */
  contestFormUrl: '',
  /** Media Partner official website */
  ctdImagesWebsiteUrl: 'https://www.ctdimages.com/',
  /** Optional formal society/non-profit registration number if obtained later */
  formalRegistrationNumber: '',
};

/**
 * UNIFIED PUBLIC CONTACT CONFIGURATION
 * Only approved public work channels are bundled to the frontend.
 * Youth members' personal email addresses are excluded from public pages.
 */
export const PUBLIC_CONTACT_CONFIG = {
  primaryEmail: 'jageraaron711@gmail.com',
  primaryLeadName: 'Aaron Peng',
  primaryLeadRole: {
    en: 'Founder & President · Editor-in-Chief',
    zh: '创始人兼主席 · 总编辑',
  },
  organizationEmailStatusNote: {
    en: 'Dedicated organization domain email (e.g. editors@...) is pending setup by PGPA leadership; until active, all public press, editorial, corrections, and membership inquiries route through the approved interim work address above.',
    zh: '协会独立域名邮箱正在由管理层筹备配置中；在正式启用前，所有媒体联络、采编勘误与加入咨询均统一由上述已核准工作邮箱收件分流。',
  },
};

export interface ContactDesk {
  id: string;
  code: string;
  contactName?: string;
  role: BilingualText;
  description: BilingualText;
  email: string;
  additionalEmails?: string[];
  subjectPreset: BilingualText;
}

export const CONTACT_DESKS: ContactDesk[] = [
  {
    id: 'press',
    code: 'DESK 01',
    contactName: PUBLIC_CONTACT_CONFIG.primaryLeadName,
    role: {
      en: 'Press, Accreditation & Coverage Requests',
      zh: '媒体资质、委派核验与报道邀约',
    },
    description: {
      en: 'Verify a PGPA photographer assignment, request event or matchday coverage, or coordinate media accreditation.',
      zh: '核实摄影师采访委派、邀请赛事或活动报道，以及协调单场/赛季媒体资质。',
    },
    email: PUBLIC_CONTACT_CONFIG.primaryEmail,
    subjectPreset: {
      en: '[PGPA Press Inquiry] Assignment Verification / Coverage Request',
      zh: '[PGPA 媒体联络] 采访委派核验 / 报道邀约',
    },
  },
  {
    id: 'editorial',
    code: 'DESK 02',
    contactName: PUBLIC_CONTACT_CONFIG.primaryLeadName,
    role: {
      en: 'Editorial, Corrections & Partnerships',
      zh: '编辑部、事实更正与机构合作',
    },
    description: {
      en: 'Report a factual or attribution correction, pitch an editorial story, or discuss non-profit media collaborations.',
      zh: '反馈事实或署名更正、联系编辑部沟通报道选题，或探讨非营利媒体协作。',
    },
    email: PUBLIC_CONTACT_CONFIG.primaryEmail,
    subjectPreset: {
      en: '[PGPA Editorial / Correction] Inquiry',
      zh: '[PGPA 编辑部 / 勘误更正] 联系说明',
    },
  },
  {
    id: 'operations',
    code: 'DESK 03',
    contactName: PUBLIC_CONTACT_CONFIG.primaryLeadName,
    role: {
      en: 'Membership, Activities & Youth Inquiries',
      zh: '青年加入、协会活动与未成年人事务',
    },
    description: {
      en: 'Unified intake for Join PGPA inquiries, activity RSVPs, youth safeguarding questions, and invite-only member group onboarding.',
      zh: '统一受理青年成员加入咨询、活动报名确认、未成年人保护问询及审核后成员群邀请。',
    },
    email: PUBLIC_CONTACT_CONFIG.primaryEmail,
    subjectPreset: {
      en: '[PGPA Membership & Activities] Inquiry',
      zh: '[PGPA 加入与活动咨询]',
    },
  },
];

/**
 * ARCHIVE & STORIES
 * Every published story gets a permanent shareable URL at `/work/:slug`.
 * Items with `publishStatus: 'preview'` stay hidden when SHOW_PREVIEW_DEMOS = false.
 */
export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: 'work-00',
    slug: 'bc-lions-vs-redblacks-bc-place',
    publishStatus: 'published',
    featured: true,
    vertical: 'sports',
    medium: 'photo',
    title: {
      en: 'BC Lions Celebration vs. Ottawa Redblacks — BC Place',
      zh: 'BC Place 赛场庆祝——BC Lions 对阵 Redblacks',
    },
    event: {
      en: 'CFL — BC Lions vs. Ottawa Redblacks',
      zh: 'CFL 赛事 · BC Lions 对阵 Ottawa Redblacks',
    },
    date: '2026-10-09',
    venue: {
      en: 'BC Place, Vancouver',
      zh: '温哥华 · BC Place 体育馆',
    },
    credit: 'Aaron Peng',
    creditRole: {
      en: 'Editor-in-Chief · Sports Photojournalism',
      zh: '总编辑 · 体育新闻摄影',
    },
    caption: {
      en: 'BC Lions players celebrate together on the turf at BC Place during their matchup against the Ottawa Redblacks, captured from the sideline with a super-telephoto lens.',
      zh: '温哥华 BC Place 体育馆赛场边线实拍：BC Lions 球员在对阵 Ottawa Redblacks 的比赛中同框庆祝，记录职业美式橄榄球主场热烈瞬间。',
    },
    storyBody: [
      {
        en: 'Photographed from the sideline at BC Place in downtown Vancouver during the BC Lions matchup against the Ottawa Redblacks, capturing players gathering in celebration on the field.',
        zh: '本组作品拍摄于温哥华市中心 BC Place 体育馆边线位，记录 BC Lions 对阵 Ottawa Redblacks 比赛期间球员在场内集结庆祝的真实瞬间。',
      },
      {
        en: 'Delivered under PGPA editorial photojournalism standards with original colour and no generative retouching or composite edits.',
        zh: '遵循 PGPA 体育新闻摄影采编准则交付，保留现场真实色彩与瞬间，未进行任何合成或生成式修饰。',
      },
    ],
    imageUrl: '/assets/aistudio/DSC04002_83e1b42e.jpg',
    galleryImages: [
      {
        url: '/assets/aistudio/DSC04002_83e1b42e.jpg',
        caption: {
          en: 'BC Lions players celebrating on the turf at BC Place against the Ottawa Redblacks.',
          zh: 'BC Place 体育馆内，BC Lions 球员在对阵 Ottawa Redblacks 的比赛中热烈庆祝。',
        },
      },
    ],
    specs: {
      camera: 'Sony A7R VI',
      lens: 'FE 200-600mm F5.6-6.3 G OSS',
    },
  },
  {
    id: 'work-01',
    slug: 'march-hounds-sideline-series',
    publishStatus: 'published',
    priorMemberWork: true,
    featured: true,
    vertical: 'sports',
    medium: 'photo',
    title: {
      en: 'Floodlights & Pacific Rain — March Hounds Touchline Series',
      zh: '夜雨与球场聚光灯——三月边线实拍专题',
    },
    event: {
      en: 'March Hounds Fixture Coverage',
      zh: '三月足球赛事边线记录',
    },
    date: '2026-03-14',
    venue: {
      en: 'Swangard Stadium, Greater Vancouver',
      zh: '大温哥华 · 斯旺加德体育场',
    },
    credit: 'Aaron Peng',
    creditRole: {
      en: 'Editor-in-Chief · Sports Photojournalism',
      zh: '总编辑 · 体育新闻摄影',
    },
    caption: {
      en: 'Sideline action study photographed in steady coastal rain, focusing on fast-shutter turf spray, second-half pace, and stadium atmosphere from pitch level.',
      zh: '在持续海岸夜雨中于场边底线位拍摄，以高速快门凝固草坪水花、下半场对抗节奏与球场现场氛围。',
    },
    storyBody: [
      {
        en: 'Photographed from touchline level during a rain-soaked spring evening in Greater Vancouver, this still series documents the speed and footing challenges of Pacific Northwest outdoor football.',
        zh: '本组作品拍摄于大温哥华春季雨夜的场边机位，忠实记录了太平洋西北部户外雨战中的对抗速度与赛场张力。',
      },
      {
        en: 'Maintained under PGPA’s member archive with transparent pre-founding attribution; no generative retouching or composite edits were applied.',
        zh: '作为协会成立前成员过往实拍档案透明署名收录，全组保持新闻摄影真实性标准，未进行任何合成或生成式修饰。',
      },
    ],
    imageUrl: '/src/assets/images/sports_soccer_floodlights_1795623669111.jpg',
    galleryImages: [
      {
        url: '/src/assets/images/sports_soccer_floodlights_1795623669111.jpg',
        caption: {
          en: 'Frame 01 — Second-half strike under stadium floodlights in light Pacific rain.',
          zh: '图 01 — 雨夜球场聚光灯下的下半场凌空击球瞬间。',
        },
      },
      {
        url: '/src/assets/images/sports_track_varsity_1795623670496.jpg',
        caption: {
          en: 'Frame 02 — Companion outdoor athletics study on a rain-dampened Vancouver oval.',
          zh: '图 02 — 同季温哥华雨天户外田径弯道冲刺纪实。',
        },
      },
    ],
    specs: {
      camera: 'Full-Frame Mirrorless',
      lens: '70-200mm f/2.8',
      exposure: '1/2000s · f/2.8 · ISO 3200',
    },
  },
  {
    id: 'work-02',
    slug: 'vancouver-ballpark-dusk-essay',
    publishStatus: 'published',
    priorMemberWork: true,
    featured: true,
    vertical: 'sports',
    medium: 'photo',
    title: {
      en: 'Sixth-Inning Delivery at Dusk — Ballpark Stills',
      zh: '黄昏第六局——温哥华棒球场纪实平面',
    },
    event: {
      en: 'Summer Ballpark Evening Coverage',
      zh: '夏季棒球晚场视觉记录',
    },
    date: '2026-08-24',
    venue: {
      en: 'Nat Bailey Stadium, Vancouver',
      zh: '温哥华 · 纳特贝利球场',
    },
    credit: 'Aaron Peng',
    creditRole: {
      en: 'Editor-in-Chief · Sports Photojournalism',
      zh: '总编辑 · 体育新闻摄影',
    },
    caption: {
      en: 'Golden-hour baseline still capturing pitching mechanics against backlit infield dust and the evergreen treeline beyond the outfield fence.',
      zh: '于本垒侧黄金时刻低角度捕捉投手发力瞬间，逆光红土尘雾与外野常青林构成典型温哥华球场画面。',
    },
    storyBody: [
      {
        en: 'Shot during late-summer golden hour from the baseline photo well, emphasizing crisp shutter discipline and natural Pacific Northwest evening light.',
        zh: '拍摄于夏末黄金时刻的边线摄影区，注重高速快门定格与自然暮色光线层次。',
      },
    ],
    imageUrl: '/src/assets/images/sports_baseball_dusk_1795623668872.jpg',
    galleryImages: [
      {
        url: '/src/assets/images/sports_baseball_dusk_1795623668872.jpg',
        caption: {
          en: 'Frame 01 — Pitcher mid-delivery with golden-hour dust lifting off the mound.',
          zh: '图 01 — 投手丘扬尘与暮色逆光下的投球动作定格。',
        },
      },
    ],
    specs: {
      camera: 'Full-Frame Mirrorless',
      lens: '300mm f/2.8 Telephoto',
      exposure: '1/3200s · f/2.8 · ISO 640',
    },
  },
  {
    id: 'work-03',
    slug: 'burrard-inlet-marine-fog',
    publishStatus: 'published',
    featured: true,
    vertical: 'urban',
    medium: 'photo',
    title: {
      en: 'Marine Inversion Over Burrard Inlet',
      zh: '布勒内湾的晨间平流雾',
    },
    event: {
      en: 'Vancouver Coastal Architecture Monograph',
      zh: '温哥华海岸与城市建筑影像志',
    },
    date: '2026-11-02',
    venue: {
      en: 'Coal Harbour & Burrard Inlet, Vancouver',
      zh: '温哥华 · 煤港与布勒内湾',
    },
    credit: 'Aaron Peng',
    creditRole: {
      en: 'Editor-in-Chief · Documentary Photography',
      zh: '总编辑 · 纪实摄影',
    },
    caption: {
      en: 'Quiet autumn morning study of downtown Vancouver glass towers and harbour vessels emerging through coastal fog beneath the Coast Mountains.',
      zh: '深秋清晨记录温哥华市中心玻璃建筑群与海湾船只从海岸平流雾中浮现的静谧时刻。',
    },
    storyBody: [
      {
        en: 'Part of PGPA’s ongoing Vancouver urban documentary archive examining how Pacific weather systems reshape glass-and-concrete skylines along Burrard Inlet and Point Grey.',
        zh: '收录于 PGPA 长期推进的温哥华城市纪实档案，观察太平洋沿岸气象如何重塑布勒内湾与灰点区的玻璃与混凝土天际线。',
      },
    ],
    imageUrl: '/src/assets/images/urban_vancouver_harbour_1795623671372.jpg',
    galleryImages: [
      {
        url: '/src/assets/images/urban_vancouver_harbour_1795623671372.jpg',
        caption: {
          en: 'Frame 01 — Marine fog drifting past Coal Harbour beneath the North Shore peaks.',
          zh: '图 01 — 漫过煤港与北岸山脚的清晨平流雾。',
        },
      },
      {
        url: '/src/assets/images/urban_concrete_geometry_1795623671787.jpg',
        caption: {
          en: 'Frame 02 — West Coast concrete geometry and overcast glass study in Point Grey.',
          zh: '图 02 — 灰点区西海岸现代主义清水混凝土与阴天玻璃几何研究。',
        },
      },
    ],
    specs: {
      camera: 'Full-Frame Mirrorless',
      lens: '50mm Prime',
      exposure: '1/250s · f/5.6 · ISO 200',
    },
  },
  // --- PREVIEW / DRAFT ITEMS (Hidden when SHOW_PREVIEW_DEMOS === false) ---
  {
    id: 'preview-film-01',
    slug: 'touchline-matchday-reel-preview',
    publishStatus: 'preview',
    vertical: 'sports',
    medium: 'film',
    title: {
      en: 'Matchday Touchline Short Film (Draft Layout Preview)',
      zh: '赛场边线纪录短片（排版预览）',
    },
    event: {
      en: 'Upcoming Sports Film Release',
      zh: '待发布体育纪录短片',
    },
    date: '2026-12-01',
    venue: {
      en: 'Vancouver, BC',
      zh: '加拿大温哥华',
    },
    credit: 'PGPA Film Unit',
    creditRole: {
      en: 'Draft Preview Entry',
      zh: '预览占位条目',
    },
    caption: {
      en: 'Preview template for upcoming PGPA sports documentary short films. Hidden in production until original video release is published.',
      zh: '用于展示后续体育短片页面的预览模板，在正式原创短片发布前于生产环境自动隐藏。',
    },
    imageUrl: '/src/assets/images/sports_cinema_sideline_1795623671854.jpg',
    duration: 'TBD',
    specs: {
      format: '4K · 24fps',
    },
  },
  {
    id: 'preview-film-02',
    slug: 'vancouver-rain-study-preview',
    publishStatus: 'preview',
    vertical: 'urban',
    medium: 'film',
    title: {
      en: 'Vancouver Twilight Rain Reel (Draft Layout Preview)',
      zh: '温哥华雨夜城市短片（排版预览）',
    },
    event: {
      en: 'Upcoming Urban Film Release',
      zh: '待发布城市影像短片',
    },
    date: '2026-12-10',
    venue: {
      en: 'Downtown Vancouver',
      zh: '温哥华市中心',
    },
    credit: 'PGPA Film Unit',
    creditRole: {
      en: 'Draft Preview Entry',
      zh: '预览占位条目',
    },
    caption: {
      en: 'Preview template for upcoming PGPA urban documentary films. Hidden in production until final cut is uploaded.',
      zh: '用于展示后续城市短片的预览模板，在成片正式上传前自动隐藏。',
    },
    imageUrl: '/src/assets/images/urban_rain_cinema_1795623673114.jpg',
    duration: 'TBD',
    specs: {
      format: '4K · 24fps',
    },
  },
];

export interface ActivityItem {
  id: string;
  publishStatus: PublishStatus;
  timing: 'upcoming' | 'past';
  date: string;
  location: BilingualText;
  category: BilingualText;
  title: BilingualText;
  description: BilingualText;
  status: BilingualText;
  statusType: 'open' | 'editorial' | 'completed';
  storySlug?: string;
}

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-01',
    publishStatus: 'published',
    timing: 'upcoming',
    date: '2026.12.14 · 07:30 PST',
    location: { en: 'Coal Harbour → Gastown, Vancouver', zh: '温哥华 · 煤港至煤气镇' },
    category: { en: 'Urban Photowalk', zh: '城市纪实外拍' },
    title: {
      en: 'Winter Fog & Waterfront Architecture — Morning Photowalk',
      zh: '冬日海雾与滨海建筑——清晨城市外拍',
    },
    description: {
      en: 'Open youth documentary walk along Burrard Inlet focused on clean perspective framing, winter coastal light, and cohesive photo-essay sequencing.',
      zh: '面向青年成员开放的布勒内湾纪实外拍，聚焦建筑透视控制、冬季海岸光线观察与组照叙事编排。',
    },
    status: { en: 'Open to Youth Members', zh: '面向青年成员开放' },
    statusType: 'open',
  },
  {
    id: 'act-02',
    publishStatus: 'published',
    timing: 'upcoming',
    date: '2027.01.18 · 14:00 PST',
    location: { en: 'Point Grey / West Side, Vancouver', zh: '温哥华西区 · 灰点区' },
    category: { en: 'Technical Workshop', zh: '器材与流程分享' },
    title: {
      en: 'Sideline Autofocus, Weather Protection & Editorial Culling',
      zh: '赛场追焦设置、雨战防护与新闻选片工作流',
    },
    description: {
      en: 'Peer-led session covering fast-shutter exposure choices for outdoor Vancouver sports, rain-sleeve setup, and basic IPTC captioning.',
      zh: '由编辑部主导的实操交流，涵盖温哥华户外雨战高速快门设定、防雨罩架设及规范新闻图注撰写。',
    },
    status: { en: 'Open to Youth Members', zh: '面向青年成员开放' },
    statusType: 'open',
  },
  {
    id: 'act-03',
    publishStatus: 'published',
    timing: 'past',
    date: '2026.11.02',
    location: { en: 'Coal Harbour & Point Grey, Vancouver', zh: '温哥华 · 煤港与灰点区' },
    category: { en: 'Urban Monograph', zh: '城市专题拍摄' },
    title: {
      en: 'Marine Inversion Over Burrard Inlet — Autumn Photo Essay',
      zh: '布勒内湾晨雾——深秋城市建筑纪实',
    },
    description: {
      en: 'Early-morning architectural and atmospheric study published in the PGPA visual archive.',
      zh: '已完成清晨建筑与海岸平流雾拍摄，并正式发布于 PGPA 影像归档库。',
    },
    status: { en: 'Published', zh: '已发布归档' },
    statusType: 'completed',
    storySlug: 'burrard-inlet-marine-fog',
  },
  {
    id: 'act-04',
    publishStatus: 'preview',
    timing: 'upcoming',
    date: 'TBD',
    location: { en: 'Metro Vancouver', zh: '大温哥华地区' },
    category: { en: 'Draft Assignment', zh: '待确认任务' },
    title: {
      en: 'Upcoming Matchday Assignment (Draft Preview)',
      zh: '待确认体育赛事拍摄任务（预览）',
    },
    description: {
      en: 'Placeholder schedule entry hidden until assignment confirmation.',
      zh: '待确认后公开的排期占位条目。',
    },
    status: { en: 'Pending Confirmation', zh: '待确认' },
    statusType: 'editorial',
  },
];

export interface AcademyModule {
  id: string;
  index: string;
  level: BilingualText;
  duration: BilingualText;
  mediumFocus: MediumType | 'both';
  title: BilingualText;
  summary: BilingualText;
  takeaways: BilingualText[];
  instructor: string;
  prerequisites: BilingualText;
  syllabusOutline: {
    session: string;
    topic: BilingualText;
    detail: BilingualText;
  }[];
}

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 'mod-01',
    index: '01',
    level: { en: 'Foundational · Sports Stills', zh: '基础 · 体育平面摄影' },
    duration: { en: '3 Sessions', zh: '3 节专题课' },
    mediumFocus: 'photo',
    title: {
      en: 'Sports Action & Sideline Framing',
      zh: '体育动态摄影与边线构图规范',
    },
    summary: {
      en: 'Learn play anticipation, fast-shutter exposure under outdoor floodlights, telephoto stability, and disciplined sideline conduct.',
      zh: '系统学习赛场动作预判、夜间球场高速快门曝光、长焦持机稳定性及场边媒体区合规礼仪。',
    },
    takeaways: [
      { en: 'Autofocus tracking & subject-lock setup for telephoto zooms', zh: '长焦镜头连续追焦与主体锁定配置' },
      { en: 'Managing rain, stadium flicker, and high-ISO exposure discipline', zh: '应对雨战、球场频闪与高感光度曝光控制' },
      { en: 'Clean IPTC captioning and rapid post-match culling', zh: '规范 IPTC 新闻图注与赛后快速选片' },
    ],
    instructor: 'Aaron Peng — Editor-in-Chief',
    prerequisites: {
      en: 'Open to youth photographers; interchangeable-lens camera helpful but not mandatory to audit.',
      zh: '面向青年摄影爱好者开放，自备可换镜头相机为佳，亦欢迎旁听交流。',
    },
    syllabusOutline: [
      {
        session: 'Session 01',
        topic: { en: 'Sideline Positioning & Anticipation', zh: '边线选位与动作预判' },
        detail: { en: 'Reading movement lanes and clean backgrounds in outdoor field sports.', zh: '读懂户外球类运动攻防路线与简洁背景构图。' },
      },
      {
        session: 'Session 02',
        topic: { en: 'Floodlights & Fast Shutter Consistency', zh: '夜场灯光与高速快门一致性' },
        detail: { en: 'Manual exposure locking, shutter speed baselines, and consistent color balance.', zh: '手动曝光锁定、高速快门阈值选择与色温统一。' },
      },
      {
        session: 'Session 03',
        topic: { en: 'Venue Conduct & Press Ethics', zh: '场馆合规守则与新闻伦理' },
        detail: { en: 'Respecting media zones, athlete space, and host PR guidelines.', zh: '遵守媒体区域限制、尊重运动员空间与主办方公关要求。' },
      },
    ],
  },
  {
    id: 'mod-02',
    index: '02',
    level: { en: 'Intermediate · Video & Film', zh: '进阶 · 影视短片流程' },
    duration: { en: '3 Sessions', zh: '3 节专题课' },
    mediumFocus: 'film',
    title: {
      en: 'Documentary Short Film & Field Audio Basics',
      zh: '纪实短片叙事与同期声采集基础',
    },
    summary: {
      en: 'Practical introduction to purposeful camera movement, 24fps/60fps pacing, natural ambient audio capture, and clean media management.',
      zh: '聚焦克制有效的运镜语言、帧率节奏搭配、自然环境同期声录制以及清晰的素材归档流程。',
    },
    takeaways: [
      { en: '180° shutter angle discipline and natural-light exposure', zh: '180 度快门法则与自然光曝光控制' },
      { en: 'Sequencing wide, medium, and detail shots for short stories', zh: '全景、中景与细节镜头的纪实叙事组接' },
      { en: 'Clean ambient audio capture and dual-copy card offload habits', zh: '清晰环境声采集与双备份拷卡习惯' },
    ],
    instructor: 'PGPA Editorial & Film Desk',
    prerequisites: {
      en: 'Basic familiarity with manual exposure on any mirrorless or video-capable camera.',
      zh: '需了解基础手动曝光，不限具体机型。',
    },
    syllabusOutline: [
      {
        session: 'Session 01',
        topic: { en: 'Visual Sequencing & Pacing', zh: '镜头组接与叙事节奏' },
        detail: { en: 'Building cohesive 90-second documentary sequences without relying on heavy effects.', zh: '摆脱繁杂特效，用扎实的镜头组接讲好 90 秒纪实故事。' },
      },
      {
        session: 'Session 02',
        topic: { en: 'Handheld Stability & Audio Discipline', zh: '手持稳定与同期声纪律' },
        detail: { en: 'Capturing authentic venue acoustics and steady observational framing.', zh: '记录真实场馆与街道声景，保持克制稳定的观察式取景。' },
      },
    ],
  },
  {
    id: 'mod-03',
    index: '03',
    level: { en: 'Foundational · Urban & Architecture', zh: '基础 · 城市与建筑' },
    duration: { en: '2 Sessions', zh: '2 节专题课' },
    mediumFocus: 'photo',
    title: {
      en: 'Vancouver Urban Composition & Pacific Light',
      zh: '温哥华城市建筑构图与太平洋光线',
    },
    summary: {
      en: 'Observe architectural geometry, overcast coastal diffusion, and human scale across Vancouver’s waterfront and neighbourhoods.',
      zh: '深入观察温哥华滨海与街区的建筑几何、阴雨海岸散射光及人物尺度，创作克制的城市专题。',
    },
    takeaways: [
      { en: 'Controlling vertical lines and geometric balance in cityscapes', zh: '城市建筑拍摄中的垂直线校正与几何平衡' },
      { en: 'Sequencing 6–10 frames into an editorial monograph', zh: '将 6–10 张照片编排为连贯的视觉专题' },
      { en: 'Photographing productively in fog, drizzle, and blue hour', zh: '在海雾、细雨与蓝调时刻高效创作' },
    ],
    instructor: 'Aaron Peng — Editor-in-Chief',
    prerequisites: {
      en: 'Open to all youth photographers with any digital or film camera.',
      zh: '面向所有青年摄影爱好者开放，不限数码或胶片机型。',
    },
    syllabusOutline: [
      {
        session: 'Session 01',
        topic: { en: 'Grid, Scale & Weather Atmosphere', zh: '建筑网格、尺度与气象氛围' },
        detail: { en: 'Using coastal fog and negative space to simplify busy urban scenes.', zh: '善用海雾与留白提炼高密度城市空间结构。' },
      },
      {
        session: 'Session 02',
        topic: { en: 'Editing a Cohesive Photo Series', zh: '组照编辑与影调统一' },
        detail: { en: 'Selecting complementary frames and writing accurate editorial captions.', zh: '筛选互补画面并撰写克制准确的纪实图注。' },
      },
    ],
  },
];

export const CONTEST_CONFIG = {
  season: '2027',
  title: {
    en: 'PGPA Youth Visual Open Call',
    zh: 'PGPA 青年视觉影像征稿计划',
  },
  nextOpeningWindow: {
    en: 'Spring 2027 (Opening Announcement Planned for February 2027)',
    zh: '2027 年春季（预计 2027 年 2 月公布正式征稿细则与通道）',
  },
  subtitle: {
    en: 'An open, non-profit youth showcase for original sports photojournalism, urban documentary photography, and short films across Greater Vancouver.',
    zh: '面向大温哥华青年创作者的非营利影像征稿，聚焦原创体育新闻摄影、城市纪实平面及纪实短片。',
  },
  entryFee: {
    en: 'Free (Non-Profit Youth Initiative)',
    zh: '免费参与（非营利青年公益项目）',
  },
  tracks: [
    {
      id: 'sports' as const,
      code: 'TRACK 01',
      name: { en: 'Sports Photojournalism & Film', zh: '体育新闻摄影与短片单元' },
      detail: {
        en: 'Original game-day stills, sideline documentary frames, and athletic short films captured without generative alteration.',
        zh: '原创赛场平面摄影、边线纪实画面及体育纪实短片，恪守影像真实性原则。',
      },
    },
    {
      id: 'urban' as const,
      code: 'TRACK 02',
      name: { en: 'Urban & Coastal Documentary', zh: '城市建筑与海岸纪实单元' },
      detail: {
        en: 'Architectural geometry, Pacific Northwest atmospheric landscapes, street essays, and observational city reels.',
        zh: '聚焦建筑几何、太平洋西北风光、街头视觉随笔与观察式城市短片。',
      },
    },
  ],
  technicalRules: [
    {
      label: { en: 'Still Photography', zh: '平面摄影要求' },
      rule: {
        en: 'Single frame or cohesive series (3–8 frames). Finalists must provide original RAW files upon request for authenticity verification.',
        zh: '支持单幅或组照（3–8 张）。入围作者须按要求提供原始 RAW 文件以供真实性核验。',
      },
    },
    {
      label: { en: 'Short Films', zh: '影视短片要求' },
      rule: {
        en: 'Original observational or documentary short films (1–8 minutes, 1080p or 4K) with cleared or original audio.',
        zh: '1–8 分钟原创纪实或观察式短片（1080p 或 4K），配乐与音频须无版权争议。',
      },
    },
    {
      label: { en: 'Zero Generative AI Policy', zh: '真实性原则与零 AI 生成规范' },
      rule: {
        en: 'All submissions must be 100% camera-captured original work. Generative AI imagery or composite additions/removals are strictly excluded.',
        zh: '所有投稿须为 100% 实拍原创，严禁生成式 AI 图像或增删画面主体的合成修饰。',
      },
    },
  ],
};

export interface MastheadMember {
  id: string;
  publishStatus: PublishStatus;
  initials: string;
  name: string;
  role: BilingualText;
  responsibilities: BilingualText;
  bio: BilingualText;
  isAssignmentVerifier?: boolean;
  email?: string;
}

/**
 * EDITORIAL MASTHEAD (Founding Leadership Team)
 */
export const MASTHEAD_MEMBERS: MastheadMember[] = [
  {
    id: 'm-01',
    publishStatus: 'published',
    initials: 'AP',
    name: 'Aaron Peng',
    role: {
      en: 'Co-Editor-in-Chief & Sports Editor',
      zh: '联席总主编 · 体育报道总监',
    },
    responsibilities: {
      en: 'Editorial direction · Sports photojournalism · Press credential verification',
      zh: '编辑部统筹 · 体育新闻摄影 · 官方媒体资质与采访指派核验',
    },
    bio: {
      en: 'Vancouver youth photojournalist co-leading PGPA’s editorial standards, regional sports coverage desk, and formal venue accreditation correspondence. Coverage includes Vancouver Canadians, Vancouver Rise FC, Vancouver FC, and BC Lions.',
      zh: '温哥华青年摄影记者，共同统筹 PGPA 编辑部视觉标准，主导大温体育赛事报道及场馆官方媒体资质核验联络。曾拍摄报道 Vancouver Canadians、Vancouver Rise FC、Vancouver FC 及 BC Lions 等赛事。',
    },
    isAssignmentVerifier: true,
    email: 'jageraaron711@gmail.com',
  },
  {
    id: 'm-02',
    publishStatus: 'published',
    initials: 'JZ',
    name: 'Justin Zhang',
    role: {
      en: 'Co-Editor-in-Chief & Urban & Landscape Editor',
      zh: '联席总主编 · 城市与风景视觉总监',
    },
    responsibilities: {
      en: 'Editorial direction · Urban & landscape documentary · Youth operations & photowalks',
      zh: '编辑部统筹 · 城市建筑与风景纪实 · 日常运营与青年事务协调',
    },
    bio: {
      en: 'Vancouver youth photographer co-leading PGPA’s editorial direction, coastal and architectural visual monographs, and youth operations across Greater Vancouver.',
      zh: '温哥华青年摄影师，共同统筹 PGPA 编辑部方向，负责城市建筑与太平洋海岸风景专题策划及协会日常运营与青年外拍活动。',
    },
  },
  {
    id: 'm-03',
    publishStatus: 'published',
    initials: 'AH',
    name: 'Amber Hao',
    role: {
      en: 'Managing Editor & Director of Partnerships',
      zh: '执行主编 · 编辑部与机构合作总监',
    },
    responsibilities: {
      en: 'Editorial workflow · Institutional partnerships · Bilingual press coordination',
      zh: '编辑部统筹 · 机构合作与媒体对接 · 双语审校与公关协调',
    },
    bio: {
      en: 'Directs PGPA’s editorial partnerships, institutional collaborations, bilingual editorial workflow, and community outreach across Greater Vancouver.',
      zh: '负责 PGPA 编辑部与机构合作对接、双语内容审校、专题协作以及大温社区与活动对外联络。',
    },
  },
  {
    id: 'm-04',
    publishStatus: 'published',
    initials: 'BG',
    name: 'Bruce Guo',
    role: {
      en: 'Director of Campus Photography · Point Grey Secondary School',
      zh: '校园摄影总监 · Point Grey 中学校内活动负责人',
    },
    responsibilities: {
      en: 'Point Grey Secondary School events · Campus assemblies, clubs & school athletics coverage',
      zh: 'Point Grey 中学校内活动拍摄统筹 · 校园集会、社团演出与校队赛事记录',
    },
    bio: {
      en: 'Directs on-campus photography and event coverage at Point Grey Secondary School. Primary contact for all school activities, assemblies, student clubs, and campus athletics.',
      zh: '统筹 Point Grey Secondary School 校内各类活动与视觉记录，凡涉及学校活动、校园集会、社团演出及校内赛事的拍摄需求，均可直接联系对接。',
    },
  },
];

export interface VenueCoverageRecord {
  id: string;
  publishStatus: PublishStatus;
  venue: BilingualText;
  category: BilingualText;
  note: BilingualText;
  priorMemberWork?: boolean;
}

/**
 * COVERED VENUES & EVENTS (Honest geographic & operational record)
 */
export const COVERED_VENUES: VenueCoverageRecord[] = [
  {
    id: 'v-01',
    publishStatus: 'published',
    venue: { en: 'Swangard Stadium, Burnaby', zh: '本拿比 · 斯旺加德体育场 (Swangard Stadium)' },
    category: { en: 'Vancouver Rise FC · Pro Soccer', zh: 'Vancouver Rise FC · 职业足球' },
    note: {
      en: 'Home venue for Vancouver Rise FC (Northern Super League); touchline action and floodlit outdoor matchday coverage.',
      zh: 'Vancouver Rise FC（加拿大女子职业足球超级联赛）主场，专注边线动作与夜场赛事平面报道。',
    },
    priorMemberWork: true,
  },
  {
    id: 'v-02',
    publishStatus: 'published',
    venue: { en: 'BC Place, Downtown Vancouver', zh: '温哥华市中心 · BC Place 体育场' },
    category: { en: 'BC Lions · CFL Football', zh: 'BC Lions · CFL 加拿大职业橄榄球' },
    note: {
      en: 'Home stadium for the BC Lions (Canadian Football League); large-scale stadium football coverage in downtown Vancouver.',
      zh: 'BC Lions（CFL 职业橄榄球队）主场，覆盖温哥华市中心大型体育场赛事报道。',
    },
  },
  {
    id: 'v-04',
    publishStatus: 'published',
    venue: { en: 'Langley Events Centre (Willoughby Stadium)', zh: '兰里 · 兰里活动中心球场 (Langley Events Centre)' },
    category: { en: 'Vancouver FC (VFC) · CPL Soccer', zh: 'Vancouver FC (VFC) · CPL 职业足球' },
    note: {
      en: 'Home ground for Vancouver FC (Canadian Premier League) at Willoughby Community Park within the Langley Events Centre complex.',
      zh: 'Vancouver FC（加拿大足球超级联赛 VFC）主场，位于兰里活动中心 Willoughby 球场。',
    },
  },
  {
    id: 'v-05',
    publishStatus: 'published',
    venue: { en: 'Nat Bailey Stadium, Vancouver', zh: '温哥华 · 纳特贝利球场 (Nat Bailey Stadium)' },
    category: { en: 'Vancouver Canadians · Baseball', zh: 'Vancouver Canadians · 职业棒球' },
    note: {
      en: 'Historic home ballpark for the Vancouver Canadians (High-A MiLB); golden-hour pitching and dusk ballpark photojournalism.',
      zh: 'Vancouver Canadians 棒球队历史主场，专注黄昏自然光投打动作与球场纪实平面。',
    },
    priorMemberWork: true,
  },
  {
    id: 'v-06',
    publishStatus: 'published',
    venue: { en: 'Thunderbird Stadium, UBC', zh: 'UBC · 雷鸟体育场 (Thunderbird Stadium)' },
    category: { en: 'UBC Thunderbirds · Varsity Athletics', zh: 'UBC 校队 (Thunderbirds) · 高校竞技体育' },
    note: {
      en: 'University of British Columbia varsity stadium hosting UBC Thunderbirds collegiate football, rugby, and track fixtures.',
      zh: '不列颠哥伦比亚大学（UBC）校队主场，涵盖 UBC Thunderbirds 大学橄榄球、英式橄榄球及田径赛事。',
    },
  },
  {
    id: 'v-07',
    publishStatus: 'published',
    venue: { en: 'Point Grey Soccer Turf, Vancouver', zh: '温哥华 · Point Grey 足球人工草坪球场' },
    category: { en: 'Point Grey Athletics · Youth Soccer', zh: 'Point Grey 校园与青年足球赛事' },
    note: {
      en: 'Community and secondary-school turf pitch in Point Grey / Kerrisdale for local youth fixtures, training documentation, and sideline drills.',
      zh: '位于灰点与克里斯戴尔社区的人工草坪足球场，长期记录本土青年足球赛事、校园联赛与边线实践。',
    },
  },
];

export interface MediaPartner {
  id: string;
  publishStatus: PublishStatus;
  name: string;
  handle: string;
  url: string;
  websiteUrl?: string;
  websiteLabel?: string;
  logoUrl?: string;
  role: BilingualText;
  description: BilingualText;
  coPublishedStorySlug?: string;
}

/**
 * CONFIRMED MEDIA PARTNERS
 * Keep `publishStatus: 'preview'` until partnership is mutually confirmed and/or
 * linked to a co-published work. Only `'published'` partners appear in production.
 */
export const MEDIA_PARTNERS: MediaPartner[] = [
  {
    id: 'partner-ctd',
    publishStatus: 'published',
    name: 'CTD Images',
    handle: '@ctd_images_sh',
    url: 'https://www.instagram.com/ctd_images_sh?dmpr=MXBlaWg2MDUwNTNlZQ%3D%3D&utm_source=qr',
    websiteUrl: 'https://www.ctdimages.com/',
    websiteLabel: 'ctdimages.com',
    logoUrl: '/assets/aistudio/1b9da1ddc51345ddca65099293511742_dce06db3.jpg',
    role: {
      en: 'Sports & Documentary Media Partner',
      zh: '体育与纪实合作媒体',
    },
    description: {
      en: 'Independent sports photojournalism, documentary essays & visual press collaboration.',
      zh: '独立体育新闻摄影、长篇纪实影像专题与视觉新闻协作。',
    },
  },
];

export interface CharterClause {
  number: string;
  title: BilingualText;
  body: BilingualText;
}

export const PRESS_CHARTER_CLAUSES: CharterClause[] = [
  {
    number: 'ARTICLE I',
    title: {
      en: 'Youth-Led Non-Profit & Non-Commercial Mission',
      zh: '青年主导的非营利与非商业宗旨',
    },
    body: {
      en: 'Point Grey Photography Association (PGPA) operates as a youth- and student-led non-profit visual media association in Vancouver, BC, dedicated to educational mentorship, editorial journalism, and community visual archives. Accredited event photographs and video footage are never resold commercially or licensed to third-party advertisers without express rights-holder permission.',
      zh: 'Point Grey 青年摄影协会（PGPA）是立足加拿大温哥华的青年与学生主导非营利视觉媒体协会，专注于青年影像教育、新闻纪实报道与社区视觉归档。所有持证拍摄之平面与视频素材均不用于未经授权的商业转售或第三方广告授权。',
    },
  },
  {
    number: 'ARTICLE II',
    title: {
      en: 'Photojournalism Ethics & Authenticity',
      zh: '新闻摄影伦理与影像真实性',
    },
    body: {
      en: 'PGPA adheres to documentary photojournalism standards. Post-processing of news and sports stills is restricted to honest cropping, exposure balance, and natural color calibration. Generative AI imagery, synthetic subject additions/removals, and staged alterations presented as news are strictly prohibited.',
      zh: 'PGPA 恪守纪实与新闻摄影真实性准则。新闻及体育平面后期仅限于合理裁切、曝光均衡与自然色彩还原，严禁在新闻报道或归档作品中使用生成式 AI 图像、增删关键主体或摆拍造假。',
    },
  },
  {
    number: 'ARTICLE III',
    title: {
      en: 'Sideline & Venue Conduct Protocol',
      zh: '赛场边线与场馆合规守则',
    },
    body: {
      en: 'Credentialed PGPA photographers and filmmakers remain strictly within host-designated media zones, follow communications staff and broadcast rightsholder instructions at all times, observe warm-up and embargo windows, wear visible press identification, and maintain unobtrusive professional conduct.',
      zh: '持证执行任务的 PGPA 摄影师与影视制作人严格遵守主办方划定的媒体工作区，全程服从公关官与转播方现场调度，尊重热身界线与禁发窗口，清晰佩戴证件并保持克制专业的工作举止。',
    },
  },
  {
    number: 'ARTICLE IV',
    title: {
      en: 'Transparent Attribution & Archive Standards',
      zh: '透明署名与归档发布标准',
    },
    body: {
      en: 'Every published story clearly states event name, date, venue, photographer or director credit, and whether archival images originated from prior member work. Original high-resolution RAW files are retained internally to support editorial verification and league compliance upon request.',
      zh: '每篇公开发表的视觉报道均清晰标注赛事或活动名称、拍摄日期、场馆地点及作者署名，并对协会成立前的成员过往实拍予以明确标注。内部保留原始高分辨率 RAW 文件以备机构核验。',
    },
  },
  {
    number: 'ARTICLE V',
    title: {
      en: 'Assignment Verification & Press Contact',
      zh: '采访指派核验与媒体联络专席',
    },
    body: {
      en: 'League PR officers, collegiate athletics communications staff, and venue managers can verify any PGPA photographer assignment directly with Editor-in-Chief Aaron Peng at jageraaron711@gmail.com prior to granting single-match or seasonal press credentials.',
      zh: '各体育联赛公关部门、高校体育传媒处及场馆主办方在审核单场或赛季媒体证前，均可直接致信总编辑兼采访指派确认人 Aaron Peng（jageraaron711@gmail.com）核验摄影师身份与任务指派。',
    },
  },
];

export const MEDIA_KIT_PLEDGE_BULLETS: BilingualText[] = [
  {
    en: 'Non-Commercial Editorial Use: Accredited photos and video are used strictly for youth journalism, education, and community reporting—never resold commercially.',
    zh: '非商业新闻用途：持证拍摄影像仅用于青年新闻报道、教育交流与社区记录，严禁未经许可的商业转售。',
  },
  {
    en: 'Strict Venue & Broadcast Compliance: Photographers remain inside designated media zones, follow host PR directives, and observe all embargo and rights-holder rules.',
    zh: '严格遵守场馆与转播规范：摄影师全程停留在划定媒体区，服从主办方公关调度并遵守禁发与版权规定。',
  },
  {
    en: 'Documentary Authenticity: Zero generative AI manipulation on news/sports stills; original RAW files retained for verification upon league request.',
    zh: '恪守纪实真实性：新闻与体育平面零 AI 生成篡改，保留原始 RAW 文件以供联赛方随时核验。',
  },
];

export const UI_COPY = {
  brand: {
    short: 'PGPA',
    full: {
      en: 'Point Grey Photography Association',
      zh: 'Point Grey 青年摄影协会',
    },
    positioning: {
      en: 'Independent, youth-led visual media organization with a non-profit mission in Vancouver, BC',
      zh: '立足温哥华、秉持非营利使命的独立青年主导视觉媒体机构',
    },
    slogan: {
      en: 'The Next Generation of Visual Journalism.',
      zh: '新一代视觉新闻力量。',
    },
    copyright: {
      en: '© 2026 Point Grey Photography Association (PGPA)',
      zh: '© 2026 Point Grey 青年摄影协会 (PGPA)',
    },
  },
  priorMemberLabel: {
    en: 'Prior Member Work · Captured outside PGPA institutional assignments',
    zh: '成员过往实拍作品 · 非新协会正式机构报道',
  },
  previewBadge: {
    en: 'PREVIEW DRAFT',
    zh: '预览草稿',
  },
  nav: {
    home: { en: 'Home', zh: '首页' },
    about: { en: 'About', zh: '关于协会' },
    coverage: { en: 'Coverage', zh: '报道范围' },
    equipment: { en: 'Equipment', zh: '器材租赁' },
    archive: { en: 'Editorial Archive', zh: '影像档案' },
    activities: { en: 'Activities', zh: '协会活动' },
    academy: { en: 'Academy', zh: '摄影学院' },
    gear: { en: 'Equipment', zh: '器材租赁' },
    press: { en: 'Press & Media', zh: '媒体与公关' },
    join: { en: 'Join PGPA', zh: '加入 PGPA' },
    pgNews: { en: 'Visual Newsroom', zh: '视觉新闻室' },
    contact: { en: 'Join & Contact', zh: '加入与联系' },
    mediaKit: { en: 'Media Kit', zh: '媒体手册' },
    langToggleAria: { en: 'Switch language to Simplified Chinese', zh: '切换语言为英文' },
    menuOpen: { en: 'Open navigation menu', zh: '打开导航菜单' },
    menuClose: { en: 'Close navigation menu', zh: '关闭导航菜单' },
  },
  home: {
    kicker: {
      en: 'Point Grey Photography Association · Vancouver, BC',
      zh: 'Point Grey 青年摄影协会 · 加拿大温哥华',
    },
    headline: {
      en: 'The Next Generation of Visual Journalism.',
      zh: '新一代视觉新闻力量。',
    },
    subhead: {
      en: 'Point Grey Photography Association is an independent, youth-led visual media organization based in Vancouver, dedicated to sports journalism, editorial photography, filmmaking, and major youth events.',
      zh: 'Point Grey 青年摄影协会（PGPA）是一家立足温哥华的独立青年主导视觉媒体机构，专注于体育新闻报道、编辑与纪实摄影、影视制作以及大型青年赛事与活动记录。',
    },
    primaryCta: { en: 'Explore Our Coverage', zh: '探索报道范围' },
    filmCta: { en: 'Visual Newsroom', zh: '视觉新闻室' },
    pressCta: { en: 'Press & Media', zh: '媒体合作' },
    heroCaptionAction: { en: 'Read Story', zh: '阅读报道' },
    matrixIndex: '01 /',
    matrixTitle: {
      en: 'Dual-Track Coverage Focus',
      zh: '双媒介与双垂直报道方向',
    },
    matrixLead: {
      en: 'Structured around two core editorial verticals—Sports and Urban & Landscape—across still photography and documentary film.',
      zh: '围绕“体育竞技”与“城市风景”两大垂直领域，同步推进平面新闻摄影与纪实短片创作。',
    },
    matrixRows: [
      {
        vertical: { en: 'Sports Coverage', zh: '体育竞技报道' },
        verticalKey: 'sports' as const,
        verticalTag: 'SPORTS',
        photoTitle: { en: 'Sideline Action & Matchday Stills', zh: '边线动作与赛事平面摄影' },
        photoDesc: {
          en: 'Touchline and baseline still photojournalism focused on peak athletic motion, venue atmosphere, and honest editorial captioning.',
          zh: '专注边线与底线平面新闻摄影，记录赛场关键瞬间、现场氛围与准确纪实图注。',
        },
        filmTitle: { en: 'Matchday Short Documentaries & BTS', zh: '赛场纪实短片与幕后记录' },
        filmDesc: {
          en: 'Observational short films highlighting pre-match preparation, sideline craft, and community sport stories.',
          zh: '以克制的观察式短片记录赛前备战、边线工作实景与社区体育故事。',
        },
      },
      {
        vertical: { en: 'Urban & Landscape', zh: '城市建筑与风景' },
        verticalKey: 'urban' as const,
        verticalTag: 'URBAN & LANDSCAPE',
        photoTitle: { en: 'Vancouver Architecture & Documentary Essays', zh: '温哥华建筑美学与城市专题' },
        photoDesc: {
          en: 'Measured still monographs documenting Pacific coastal weather, West Coast modernist geometry, and neighbourhood life.',
          zh: '以冷静克制的影调记录太平洋海岸气象、西海岸现代主义建筑几何与社区日常。',
        },
        filmTitle: { en: 'Observational City Reels', zh: '城市观察短片与影像随笔' },
        filmDesc: {
          en: 'Ambient visual studies pairing natural coastal soundscapes with disciplined framing across Metro Vancouver.',
          zh: '结合自然环境声景与沉稳构图，刻画大温哥华四季光影变化。',
        },
      },
    ],
    ethosIndex: '02 /',
    ethosKicker: {
      en: 'CREATIVE ETHOS & OFFICIAL EMBLEM',
      zh: '创作理念与徽标释义',
    },
    ethosTitle: {
      en: 'Infinite Progress — Why We Picked Up the Camera',
      zh: '无限进步——我们的影视初心与品牌徽标',
    },
    ethosQuoteBadge: {
      en: 'INSPIRED BY MEDIASTORM · 影视飓风理念共鸣',
      zh: '受影视飓风（Mediastorm）启发 · 创作座右铭',
    },
    ethosQuoteMain: {
      en: '“Infinite Progress. Every frame we capture is never the finish line—it is the starting point for a sharper, truer story.”',
      zh: '「无限进步。」每一帧画面都不是终点，而是下一次更真实、更动人表达的起点。',
    },
    ethosQuoteBody: {
      en: 'We started filming because of Mediastorm (影视飓风). Their spirit of “Infinite Progress”—relentless technical curiosity, honest craft, and making visual stories that matter—became the exact philosophy behind PGPA. Whether tracking a rain-soaked matchday touchline or editing a short documentary in Vancouver, we keep pushing every frame forward and passing that spark to fellow youth creators.',
      zh: '我们正是因为影视飓风（Mediastorm）才开始真正拿起摄影机拍片。他们一直践行的「无限进步」与「拍出更有价值的影像」的精神，同样也是Point Grey 青年摄影协会（PGPA）的创作底色——无论是在温哥华雨夜的赛场边线，还是在剪辑台前反复打磨短片，我们始终对画面保持敬畏与好奇，把这份热爱传递给更多青年创作者。',
    },
    ethosTenets: [
      {
        code: '01',
        title: { en: 'Infinite Progress · 无限进步', zh: '无限进步 · 精进不止' },
        desc: {
          en: 'Treat every shoot, color grade, and cut as a craft upgrade—always raising the bar from the last frame.',
          zh: '把每一次外拍、每一次调色与剪辑都当作自我突破，让下一部片子永远比上一部更好。',
        },
      },
      {
        code: '02',
        title: { en: 'Story Before Spectacle · 真实为本', zh: '内容为王 · 真实纪实' },
        desc: {
          en: 'Gear serves emotion and truth. We focus on honest framing, natural sound, and real moments worth remembering.',
          zh: '器材服务于故事与真实情感，拒绝空洞炫技，用克制的镜头记录值得被记住的瞬间。',
        },
      },
      {
        code: '03',
        title: { en: 'Open Sharing · 薪火相传', zh: '开放共创 · 分享热爱' },
        desc: {
          en: 'Just as Mediastorm inspired us to shoot film, we share lenses, workflows, and field experience openly across our youth community.',
          zh: '如同前辈点燃了我们的拍片梦想，我们通过器材共享、外拍实战与技术交流，让更多青年迈出第一步。',
        },
      },
    ],
    logoSectionKicker: {
      en: 'OFFICIAL EMBLEM · DESIGN PHILOSOPHY',
      zh: 'PGPA 官方徽标 · 设计理念与蕴意',
    },
    logoSectionTitle: {
      en: 'Greyhound × Optical Aperture',
      zh: '跃动灵缇 × 光学六叶光圈',
    },
    logoDownloadJpg: {
      en: 'Download High-Res Logo (JPG)',
      zh: '下载高清方形 Logo (JPG)',
    },
    logoDownloadAvatar: {
      en: 'Download Social Avatar (PNG)',
      zh: '下载社媒圆形头像 (PNG)',
    },
    logoUsageNote: {
      en: 'Ready for Instagram, WeChat, RedNotes, YouTube & press watermarks.',
      zh: '可直接用于 Instagram、微信群头像、小红书、B站及新闻水印。',
    },
    logoElements: [
      {
        code: 'FORM',
        title: { en: 'Leaping Greyhound (Point Grey Hounds)', zh: '中心跃动灵缇（Point Grey 精神）' },
        desc: {
          en: 'Honors Point Grey’s Greyhound heritage while embodying athletic speed, anticipation, and leaping forward at the decisive split-second.',
          zh: '致敬温哥华灰点区（Point Grey）的灵缇传统，奔跃向前的姿态象征体育摄影所需的敏捷预判、速度感与「无限进步」的冲劲。',
        },
      },
      {
        code: 'OPTICS',
        title: { en: 'Six-Blade Deep Navy Aperture', zh: '深海蓝六叶机械光圈' },
        desc: {
          en: 'Crisp interlocking shutter/aperture blades represent optical discipline, focused storytelling, and unity across both still photography and cinema.',
          zh: '凌厉咬合的六叶光圈叶片构成圆形取景视野，象征严谨的光学素养、平面与影视双修的创作格局以及纪实克制。',
        },
      },
      {
        code: 'PALETTE',
        title: { en: 'Brass Gold & Pacific Cyan Dual Rings', zh: '暖金与太平洋青双外环' },
        desc: {
          en: 'Outer warm brass evokes timeless cinema lens barrels and archival permanence; inner Pacific cyan reflects Vancouver’s coast, rain, and youth energy.',
          zh: '外圈暖铜金取自经典电影镜头镜身刻环，寓意将瞬间铸成永恒；内圈太平洋青呼应温哥华海岸与青年锐气。',
        },
      },
    ],
    pgNewsKicker: { en: 'PGPA VISUAL NEWSROOM', zh: 'PGPA 官方视觉新闻室' },
    pgNewsTitle: { en: 'PGPA Visual Newsroom — Dispatches & Coverage', zh: 'Visual Newsroom — 官方视觉新闻与赛事报道' },
    pgNewsDesc: {
      en: 'Read published match reports, sideline photojournalism, and urban visual stories on our dedicated standalone Visual Newsroom.',
      zh: '访问独立运营的 PGPA Visual Newsroom（pgpavisualnewsroom.netlify.app），浏览完整赛事战报、边线新闻摄影与温哥华城市报道。',
    },
    pgNewsCta: { en: 'Open Visual Newsroom', zh: '进入 Visual Newsroom' },
    pressStripIndex: '03 /',
    pressStripTitle: { en: 'Press Verification & 1-Page Press Dossier', zh: '媒体资质核验与一页式新闻手册' },
    pressStripDesc: {
      en: 'Evaluating a PGPA photographer accreditation request? Review our editorial archive, verify assignments directly with Editor-in-Chief Aaron Peng, or download our 1-page US Letter Press Dossier.',
      zh: '如需核验 PGPA 摄影师赛事采访申请，可直接查阅已发表报道索引、联系总编辑 Aaron Peng 核实指派，或打印一页式 US Letter 新闻手册。',
    },
    pressStripOpenKit: { en: 'Open 1-Page Press Dossier', zh: '打开一页式新闻手册' },
    pressStripOpenPress: { en: 'Press & Archive', zh: '媒体与影像档案' },
  },
  archive: {
    index: 'EDITORIAL ARCHIVE /',
    title: { en: 'Editorial Archive & Dispatch Index', zh: '采编档案与报道索引' },
    subtitle: {
      en: 'Rather than a decorative gallery, PGPA maintains an editorial index documenting our coverage methodology, venue records, story context, and verified dispatches available for press reference.',
      zh: 'PGPA 的档案库并非以堆砌照片的作品集为目的，而是系统呈现报道定位、采编流程、场馆实拍背景与完整文字说明，方便赛事主办方、编辑与读者查阅与核验。',
    },
    verticalLabel: { en: 'Vertical', zh: '垂直领域' },
    mediumLabel: { en: 'Medium', zh: '影像媒介' },
    allVerticals: { en: 'All', zh: '全部领域' },
    sports: { en: 'Sports', zh: '体育' },
    urban: { en: 'Urban & Landscape', zh: '城市风景' },
    allMedia: { en: 'All Media', zh: '全部媒介' },
    photo: { en: 'Photography', zh: '平面摄影' },
    film: { en: 'Film & BTS', zh: '短片与幕后' },
    showingCount: {
      en: (shown: number, total: number) => `Showing ${shown} of ${total} published works`,
      zh: (shown: number, total: number) => `当前显示 ${shown} / ${total} 件已发表作品`,
    },
    resetFilters: { en: 'Reset Filters', zh: '重置筛选' },
    emptyUpdatingTitle: {
      en: 'Archive updating — new coverage publishing soon',
      zh: '影像归档更新中——最新报道即将发布',
    },
    emptyUpdatingBody: {
      en: 'PGPA publishes only original, team-approved photography and film work. New releases in this category will appear here once finalized.',
      zh: 'PGPA 仅公开发表经团队审核确认的原创实拍作品。该分类下的最新成片将在定稿后第一时间上线。',
    },
    stillTag: { en: 'STILL', zh: '平面' },
    filmTag: { en: 'FILM', zh: '短片' },
    openStory: { en: 'Open Story', zh: '打开专题页' },
    quickInspect: { en: 'Quick Lightbox', zh: '大图预览' },
    lightbox: {
      close: { en: 'Close lightbox (Esc)', zh: '关闭预览 (Esc)' },
      prev: { en: 'Previous image (Left Arrow)', zh: '上一张 (左方向键)' },
      next: { en: 'Next image (Right Arrow)', zh: '下一张 (右方向键)' },
      keyboardHint: { en: '← / → navigate · Esc close', zh: '← / → 切换 · Esc 关闭' },
      openFullStory: { en: 'Open Shareable Story Page', zh: '打开可分享专题页' },
      specsHeading: { en: 'Capture Details & Specs', zh: '拍摄信息与器材规格' },
      event: { en: 'Event / Series', zh: '赛事 / 专题' },
      venue: { en: 'Venue', zh: '拍摄地点' },
      date: { en: 'Date', zh: '拍摄日期' },
      credit: { en: 'Credit', zh: '署名作者' },
      camera: { en: 'Camera', zh: '机身' },
      lens: { en: 'Lens', zh: '镜头' },
      exposure: { en: 'Exposure', zh: '曝光参数' },
      format: { en: 'Format', zh: '视频规格' },
    },
  },
  workDetail: {
    backToArchive: { en: 'Back to Press & Archive', zh: '返回媒体与影像档案' },
    copyLink: { en: 'Copy Story Link', zh: '复制专题链接' },
    copiedLink: { en: 'Link Copied', zh: '链接已复制' },
    galleryHeading: { en: 'Story Gallery', zh: '专题图集' },
    galleryHint: {
      en: 'Click any frame to open fullscreen lightbox (Arrow keys to navigate, Esc to close).',
      zh: '点击任意照片打开全屏灯箱（支持左右方向键切换，Esc 键关闭）。',
    },
    notFoundTitle: { en: 'Story Not Found', zh: '未找到该专题' },
    notFoundBody: {
      en: 'This story link may have moved or has not yet been published.',
      zh: '该专题链接可能已变更，或作品尚未正式公开发布。',
    },
    moreStories: { en: 'More Published Stories', zh: '更多已发表专题' },
  },
  activities: {
    index: 'ACTIVITIES /',
    title: { en: 'Activities & Field Schedule', zh: '活动与外拍安排' },
    subtitle: {
      en: 'Upcoming urban photowalks, peer-led technical sessions, and completed documentary outings across Metro Vancouver.',
      zh: '汇总大温哥华地区的城市纪实外拍、青年摄影技术交流及已完成归档的拍摄活动。',
    },
    upcomingHeading: { en: 'Upcoming Schedule', zh: '近期安排' },
    pastHeading: { en: 'Past Highlights', zh: '往期回顾' },
    emptyNotice: {
      en: 'Schedule updating — new activities will be posted here soon.',
      zh: '活动日程更新中——近期外拍与交流安排将陆续发布。',
    },
    viewPublishedStory: { en: 'View Published Story', zh: '查看已发表专题' },
    joinNoteTitle: { en: 'Join an Upcoming Photowalk or Session', zh: '报名外拍或咨询成员加入' },
    joinNoteBody: {
      en: 'Youth photographers and filmmakers in Greater Vancouver are welcome to reach out to our Operations desk for meeting times and guidelines.',
      zh: '欢迎大温地区青年摄影与影视创作者联系运营专席，获取具体集合时间与参与说明。',
    },
    joinCta: { en: 'Contact Operations Desk', zh: '联系运营专席' },
  },
  academy: {
    index: 'ACADEMY & CONTESTS /',
    title: { en: 'Academy & Open Calls', zh: '摄影与影视课堂 · 竞赛征稿' },
    subtitle: {
      en: 'Structured youth workshops covering sports photojournalism, urban documentary framing, and short-film basics, plus updates on PGPA open calls.',
      zh: '涵盖体育新闻摄影、城市建筑纪实与短片基础的青年实践课程，以及 PGPA 年度视觉征稿官方公告。',
    },
    tabAcademy: { en: 'Academy Curriculum', zh: '摄影与影视课堂' },
    tabContests: { en: 'Contests & Open Calls', zh: '竞赛与征稿公告' },
    takeawaysHeading: { en: 'Core Technical Takeaways', zh: '核心学习要点' },
    viewSyllabus: { en: 'View Syllabus', zh: '查看课程大纲' },
    registerWorkshop: { en: 'Register via External Form', zh: '前往外部报名表' },
    inquireWorkshop: { en: 'Inquire via Email', zh: '邮件咨询排期' },
    syllabusModal: {
      instructor: { en: 'Lead / Desk', zh: '主讲 / 负责组' },
      prerequisites: { en: 'Prerequisites', zh: '参与说明' },
      outline: { en: 'Session Breakdown', zh: '分节课程大纲' },
      close: { en: 'Close Syllabus', zh: '关闭大纲' },
    },
    contest: {
      statusOpenKicker: { en: 'OPEN CALL · EXTERNAL SUBMISSION FORM', zh: '征稿进行中 · 官方外部投稿通道' },
      statusUpcomingKicker: { en: 'NEXT CALL FOR ENTRIES', zh: '下一期征稿开放时间' },
      nextWindowLabel: { en: 'Scheduled Opening Window', zh: '预计开放时间' },
      feeLabel: { en: 'Entry Fee', zh: '参与费用' },
      tracksHeading: { en: 'Official Tracks', zh: '官方征稿单元' },
      rulesHeading: { en: 'Technical & Editorial Standards', zh: '技术规格与真实性规范' },
      externalSubmitTitle: { en: 'Submit via Official Google Form', zh: '通过官方表单提交作品' },
      externalSubmitDesc: {
        en: 'Submissions and confirmation receipts are handled directly through PGPA’s official external registration form.',
        zh: '作品登记与提交回执由 PGPA 官方外部表单系统直接处理。',
      },
      externalFormCta: { en: 'Open Submission Form', zh: '打开官方投稿表单' },
      upcomingNoticeTitle: {
        en: 'Next Call for Entries Opening in Spring 2027',
        zh: '下一期征稿将于 2027 年春季开放',
      },
      upcomingNoticeBody: {
        en: 'Our external submission form is currently closed between seasons. Full guidelines and the official submission form link will be published here once the Spring 2027 window opens. For early questions, contact our Operations desk directly.',
        zh: '目前处于休赛筹备期，官方外部投稿表单暂未开启。2027 年春季征稿启动后，本页将直接公布正式外部表单链接与完整细则。如有提前咨询，请直接邮件联系运营专席。',
      },
      upcomingContactCta: { en: 'Email Operations Desk', zh: '发送邮件联系运营专席' },
    },
  },
  press: {
    index: 'PRESS & NEWSROOM /',
    title: { en: 'Press Desk, Newsroom & Charter', zh: '媒体资质、新闻网站与准则' },
    subtitle: {
      en: 'Unified institutional hub for sports communications offices, event organizers, and readers—linking directly to our official Visual Newsroom (pgpavisualnewsroom.netlify.app), verified masthead, Metro Vancouver venues, and 5-clause charter.',
      zh: '面向体育联赛公关部、赛事活动主办方及公众设立的统一机构页面，提供官方 Visual Newsroom 视觉新闻室直达入口、编辑团队名录、大温实拍场馆与完整五项采编准则。',
    },
    actionStrip: {
      kicker: { en: 'PRIMARY PRESS & ASSIGNMENT VERIFICATION', zh: '官方媒体联络与采访指派确认' },
      openKit: { en: 'Open 1-Page Press Dossier / Print PDF', zh: '打开一页式新闻手册 / 导出 PDF' },
      repStoriesLabel: { en: 'Representative Published Coverage:', zh: '代表性已发表报道：' },
    },
    subnav: {
      newsroom: { en: 'Visual Newsroom', zh: '视觉新闻室' },
      masthead: { en: 'Masthead', zh: '编辑团队' },
      coverage: { en: 'Covered Venues', zh: '实拍场馆' },
      charter: { en: 'Editorial Charter', zh: '完整采编准则' },
    },
    newsroomSection: {
      number: '01 /',
      kicker: { en: 'OFFICIAL VISUAL NEWSROOM · PGPA', zh: '官方视觉新闻室 · VISUAL NEWSROOM' },
      title: { en: 'Visual Newsroom — Official Dispatches & Coverage', zh: 'Visual Newsroom — 官方视觉新闻与赛事报道' },
      subtitle: {
        en: 'All PGPA match reports, sideline photojournalism, and urban visual stories are published on our standalone Visual Newsroom platform.',
        zh: 'PGPA 的全部赛事战报、边线新闻摄影与温哥华城市报道均统一发布于我们的独立视觉新闻网站，点击下方即可直接跳转查阅。',
      },
      ctaOpen: { en: 'Visit Visual Newsroom', zh: '直接前往 Visual Newsroom' },
      ctaPending: { en: 'Visual Newsroom URL Pending Setup', zh: '视觉新闻室链接待绑定' },
      pendingHint: {
        en: 'Our standalone Visual Newsroom URL is ready to be linked here.',
        zh: '此处已预留官方视觉新闻室直达跳转入口。',
      },
    },
    mastheadSection: {
      number: '02 /',
      title: { en: 'Editorial Masthead', zh: '编辑团队名录' },
      subtitle: {
        en: 'Founding youth editorial leadership responsible for assignment verification, sports coverage, and non-profit governance.',
        zh: '负责采访指派核验、体育与城市专题采编及协会非营利治理的核心编辑团队。',
      },
      verifierBadge: { en: 'Assignment Verification Contact', zh: '采访指派确认人' },
      repWorkLabel: { en: 'Representative Published Story', zh: '代表性已发表作品' },
      leanTeamNote: {
        en: 'PGPA publishes only confirmed, team-approved names. Additional youth photographers and film contributors are added as their stories publish.',
        zh: 'PGPA 仅公开经团队确认的真实成员姓名；更多青年摄影与影视创作者将在其正式作品发表后陆续列入名录。',
      },
    },
    coverageSection: {
      number: '03 /',
      title: { en: 'Covered Venues', zh: '实拍场馆' },
      publishedHeading: { en: 'Published Coverage', zh: '已发表报道' },
      filterAll: { en: 'All Published', zh: '全部已发表' },
      filterSportsStills: { en: 'Sports Photojournalism (Stills)', zh: '体育新闻摄影（平面）' },
      viewStory: { en: 'View Story', zh: '查看报道' },
      venuesHeading: { en: 'Covered Venues & Locations', zh: '实拍场馆与报道区域' },
      partnersHeading: { en: 'Confirmed Media Partners', zh: '已确认合作媒体' },
      noPartnersNote: {
        en: 'PGPA lists media partners only after mutual confirmation or co-published work. For editorial collaboration inquiries, contact our Editorial desk.',
        zh: 'PGPA 仅在双方正式确认或产生联合发稿作品后展示合作媒体。如需探讨联合报道，请联系编辑部专席。',
      },
    },
    charterSection: {
      number: '04 /',
      title: { en: 'Press & Non-Profit Editorial Charter', zh: '完整采编准则与非营利声明' },
      subtitle: {
        en: 'Operational standards governing every PGPA youth photographer and filmmaker on assignment.',
        zh: '适用于每一位执行任务的 PGPA 青年摄影师与影视制作人的行为与采编规范。',
      },
      compactKitCta: { en: 'Open 1-Page Printable Press Dossier', zh: '打开一页式可打印新闻手册' },
    },
  },
  mediaKit: {
    backToPress: { en: 'Back to Press & Archive', zh: '返回媒体与影像档案' },
    printButton: { en: 'Print / Save 1-Page PDF (US Letter)', zh: '打印 / 导出单页 PDF (US Letter)' },
    dossierCode: 'PGPA · 1-PAGE PRESS DOSSIER',
    profileHeading: { en: 'Association Profile', zh: '机构简介' },
    profileBody: {
      en: 'Point Grey Photography Association (PGPA) is a Vancouver youth- and student-led non-profit visual media association focused on sports photojournalism, urban documentary photography, and observational short films. Operating strictly for educational mentorship and non-commercial community journalism, PGPA trains emerging visual storytellers to meet real-world sideline, attribution, and editorial authenticity standards.',
      zh: 'Point Grey 青年摄影协会（PGPA）是一家扎根加拿大温哥华的青年与学生主导非营利视觉媒体协会，专注于体育新闻摄影、城市纪实平面与观察式短片创作。协会严格服务于青年影像教育与非商业社区新闻报道，培养新生代创作者恪守专业赛场规范、透明署名与纪实真实性标准。',
    },
    coverageHeading: { en: 'Editorial Leadership & Core Venues', zh: '编辑团队与核心覆盖场馆' },
    contactHeading: { en: 'Press Contact & Assignment Verification', zh: '媒体联络与采访指派核验' },
    pledgeHeading: { en: 'Editorial & Venue Conduct Pledge', zh: '采编伦理与赛场行为承诺' },
    fullCharterNote: {
      en: 'Full 5-clause Press & Non-Profit Charter and editorial archive available at:',
      zh: '完整五项采编准则与采编档案索引请查阅：',
    },
  },
  contact: {
    index: 'JOIN & CONTACT /',
    title: { en: 'Join & Contact PGPA', zh: '加入与联系 PGPA' },
    subtitle: {
      en: 'Explore open youth roles in sports journalism and visual media, or contact Point Grey Photography Association directly for press credentials, collaborations, and official channels.',
      zh: '查看大温哥华青年视觉新闻开放招募岗位，或直接联系 Point Grey 青年摄影协会洽谈赛事媒体资质、专题合作与官方渠道。',
    },
    emails: {
      kicker: 'PUBLIC CONTACT CHANNELS',
      subtitle: {
        en: 'To protect youth privacy, personal emails are not published. All press, editorial, corrections, and membership inquiries route through our unified public desk (Aaron Peng) until a dedicated organization domain email is provisioned.',
        zh: '为保护青年成员隐私，本站不公开成员个人邮箱。在协会独立域名邮箱启用前，媒体联络、编辑勘误与成员加入咨询均统一由公开联络窗口（Aaron Peng）受理分流。',
      },
      openMail: { en: 'Open Mail Draft', zh: '打开邮件草稿' },
      copy: { en: 'Copy', zh: '复制' },
      copied: { en: 'Copied', zh: '已复制' },
    },
    channelsHeading: { en: 'PUBLIC CHANNELS & COMMUNITY ACCESS', zh: '公开渠道与成员社群说明' },
    redNotes: {
      kicker: 'REDNOTES (小红书)',
      title: { en: 'PGPA Official Column', zh: 'Point Grey 青年摄影协会官方专栏' },
      desc: {
        en: 'Vancouver documentary notes, matchday behind-the-scenes stories, and youth photography updates.',
        zh: '温哥华纪实图文、赛事拍摄幕后笔记与青年摄影动态。',
      },
      cta: { en: 'Open RedNotes', zh: '打开小红书主页' },
    },
    instagram: {
      kicker: 'INSTAGRAM · @PG_PHOTOGRAPHY_CLUB',
      desc: {
        en: 'Published matchday highlights and community updates. Note: This account retains its historical student photography club handle (@pg_photography_club) while PGPA operates independently of Point Grey Secondary School.',
        zh: '发布精选赛事与社区更新。说明：该账号沿用了早期学生摄影社团名称（@pg_photography_club），PGPA 现作为独立青年视觉媒体运作，不代表 Point Grey 中学校方。',
      },
      cta: { en: 'Open Instagram', zh: '打开 Instagram' },
    },
    wechat: {
      kicker: 'MEMBER WECHAT GROUP · 审核后邀请',
      title: { en: 'Invite-Only Member Community', zh: 'PGPA 成员微信群（仅限审核后邀请）' },
      desc: {
        en: 'To safeguard youth members and keep group coordination reliable, PGPA does not publish public WeChat QR codes online.',
        zh: '为保护青年成员隐私与群内交流安全，协会不在公开网页放置微信群二维码。',
      },
      note: {
        en: 'After completing an initial email introduction or member review, approved contributors receive a direct invitation to the PGPA member group.',
        zh: '完成邮件自我介绍或成员审核后，负责人将直接向您发送 PGPA 成员群邀请。',
      },
    },
    video: {
      kicker: 'VIDEO & FILM CHANNEL',
      title: { en: 'PGPA Documentary Films', zh: 'PGPA 纪实影视频道' },
      desc: {
        en: 'Original short documentaries, touchline stories, and Vancouver city reels.',
        zh: '发布原创纪实短片、边线故事与温哥华城市影像随笔。',
      },
      cta: { en: 'Watch Films', zh: '观看影视作品' },
    },
    pressKitCallout: {
      kicker: 'FOR SPORTS PR & COMMUNICATIONS OFFICERS',
      title: { en: 'Need our 1-page Press Dossier?', zh: '需要一页式官方新闻手册？' },
      desc: {
        en: 'View our Masthead, editorial archive, and printable US Letter Press Dossier for fast credential verification.',
        zh: '查阅编辑团队名录、采编档案索引及单页 US Letter 新闻手册，快速完成媒体证核验。',
      },
      cta: { en: 'Open 1-Page Press Dossier', zh: '打开一页式新闻手册' },
    },
  },
  footer: {
    links: {
      press: { en: 'Press & News', zh: '媒体与新闻' },
      gear: { en: 'Gear Lending', zh: '器材租借' },
      mediaKit: { en: 'Press Dossier', zh: '新闻手册' },
      pgNews: { en: 'Visual Newsroom', zh: '视觉新闻室' },
      archive: { en: 'Newsroom', zh: '新闻网站' },
      contact: { en: 'Contact', zh: '联系我们' },
    },
  },
};

/**
 * ============================================================================
 * PGPA EQUIPMENT LOAN & EDITORIAL ASSETS INVENTORY
 * ============================================================================
 * Structured strictly by category: `body`, `lens`, and `accessories` (including
 * field accessories & editorial media assets). All requests route directly to
 * `jageraaron711@gmail.com`.
 */
export const GEAR_REQUEST_EMAIL = 'jageraaron711@gmail.com';

export const GEAR_PAYMENT_METHODS: Array<{
  id: PaymentMethod;
  label: BilingualText;
  detail: BilingualText;
}> = [
  {
    id: 'etransfer',
    label: { en: 'Interac e-Transfer', zh: 'Interac e-Transfer' },
    detail: { en: 'Canadian bank transfer to Aaron Peng', zh: '加拿大银行电子转账' },
  },
  {
    id: 'wechat',
    label: { en: 'WeChat Pay (微信支付)', zh: '微信支付 (WeChat Pay)' },
    detail: { en: 'QR settlement at handover or booking', zh: '预约或现场交接微信扫码结算' },
  },
  {
    id: 'cash',
    label: { en: 'Cash (CAD)', zh: '现金支付 (Cash)' },
    detail: { en: 'In-person CAD settlement at pickup', zh: '温哥华取件交接时现金结算' },
  },
];

export const GEAR_INVENTORY: GearInventoryByCategory = {
  dji: [
    {
      id: 'dji-mavic-3-pro',
      code: 'DJI-01',
      category: 'dji',
      subcategory: 'dji-system',
      brand: 'DJI',
      availability: 'available',
      dailyRateCad: 225,
      imageUrl: '/assets/aistudio/d99bb612d093709739762b240dfc0709_ultra_2f1b19a3.png',
      name: {
        en: 'DJI Mavic 3 Pro (Triple-Camera Aerial Kit)',
        zh: 'DJI Mavic 3 Pro 哈苏三摄航拍无人机套装',
      },
      subtitle: {
        en: 'Hasselblad 4/3 CMOS + dual tele-camera flagship aerial cinema drone with DJI RC & multi-battery pack',
        zh: '哈苏 4/3 CMOS 主摄 + 双长焦旗舰航拍套装，配带屏遥控器与多块飞行电池',
      },
      mountOrFormat: {
        en: 'DJI Aerial · 5.1K / 4K 120fps D-Log M',
        zh: 'DJI 航拍无人机 · 哈苏三摄 · 带屏控与多电套装',
      },
      specs: [
        { en: 'Includes DJI RC controller + extra flight batteries', zh: '含 DJI 带屏遥控器与多块智能飞行电池' },
        { en: 'Transport Canada airspace compliance required', zh: '飞行须严格遵守加拿大交通部空域与法规要求' },
      ],
      notes: {
        en: 'Ideal for coastal landscapes, urban establishing shots & approved outdoor coverage.',
        zh: '适用于海岸风光、城市空镜及合规户外短片航拍。',
      },
    },
    {
      id: 'dji-rs4-pro',
      code: 'DJI-02',
      category: 'dji',
      subcategory: 'dji-system',
      brand: 'DJI',
      availability: 'available',
      dailyRateCad: 100,
      imageUrl: '/assets/aistudio/b4a891ecf797c26ae9bc51d523ec166e_ultra_89032bc6.jpg',
      name: {
        en: 'DJI RS 4 Pro (Carbon Fiber Cinema Gimbal)',
        zh: 'DJI RS 4 Pro 旗舰碳纤维手持三轴稳定器',
      },
      subtitle: {
        en: 'Flagship 4.5kg payload carbon-fiber stabilizer with native vertical switching & automated axis locks',
        zh: '4.5kg 强劲负载旗舰碳纤维云台，支持原生竖拍切换与自动轴锁，专为影视级运镜打造',
      },
      mountOrFormat: {
        en: 'DJI Stabilizer · 4.5kg Payload · Carbon Axis Arms',
        zh: 'DJI 三轴稳定器 · 碳纤维轴臂 · 4.5kg 负载',
      },
      specs: [
        { en: 'Pairs cleanly with Sony a7r6 / a7m5 + 24-105mm / 14mm', zh: '完美适配索尼 a7r6 / a7m5 搭配 24-105mm / 14mm' },
        { en: 'Includes tripod grip, quick-release plate & case', zh: '含原厂三脚架手柄、快装板与收纳包' },
      ],
      notes: {
        en: 'Built for smooth matchday documentaries, event recaps & dynamic tracking shots.',
        zh: '适合赛事纪录短片跟拍、活动动态运镜与影视级稳定画面。',
      },
    },
    {
      id: 'dji-action-6',
      code: 'DJI-03',
      category: 'dji',
      subcategory: 'dji-system',
      brand: 'DJI',
      availability: 'available',
      dailyRateCad: 60,
      imageUrl: '/assets/aistudio/299d14e8de283dfbdd3cd6d3b940589c_retina_small_0f94e48e.png',
      name: {
        en: 'DJI Osmo Action 6',
        zh: 'DJI Osmo Action 6 旗舰运动相机',
      },
      subtitle: {
        en: 'Next-gen 1/1.1" sensor action camera with variable F2.0–4.0 aperture & 155° ultra-wide POV framing',
        zh: '新一代 1/1.1 英寸大底运动相机，支持 F2.0-4.0 可变光圈与 155° 超广角第一视角拍摄',
      },
      mountOrFormat: {
        en: 'DJI Action · 1/1.1" Sensor · F2.0–4.0 · FOV 155°',
        zh: 'DJI 运动相机 · 1/1.1" 大底 · F2.0-4.0 · 155° 广角',
      },
      specs: [
        { en: 'Magnetic quick-release mount + HorizonSteady stabilization', zh: '磁吸快拆接口 + 旗舰级地平线增稳' },
        { en: 'Weatherproof & compact for sideline POV & BTS', zh: '防水耐候，适合场边第一视角、跟拍与幕后花絮' },
      ],
      notes: {
        en: 'Great for rain-proof Vancouver outdoor sports POV and behind-the-scenes clips.',
        zh: '非常适合温哥华雨天户外运动 POV、骑行及短片幕后花絮。',
      },
    },
    {
      id: 'dji-action-5-pro',
      code: 'DJI-04',
      category: 'dji',
      subcategory: 'dji-system',
      brand: 'DJI',
      availability: 'available',
      dailyRateCad: 60,
      imageUrl: '/assets/aistudio/2c29c4b263a51aa0e65eb26c950047f8_ultra_383c91c8.jpg',
      name: {
        en: 'DJI Osmo Action 5 Pro',
        zh: 'DJI Osmo Action 5 Pro 运动相机',
      },
      subtitle: {
        en: 'High-dynamic-range 1/1.3" sensor action cam with dual OLED touchscreens, RockSteady & 10-bit D-Log M',
        zh: '1/1.3 英寸高动态范围传感器，双 OLED 高亮触控屏与 10-bit D-Log M，夜景与运动表现出色',
      },
      mountOrFormat: {
        en: 'DJI Action · 1/1.3" Sensor · F2.8 · FOV 155°',
        zh: 'DJI 运动相机 · 1/1.3" 传感器 · F2.8 · 155° 广角',
      },
      specs: [
        { en: '4K high-frame-rate + 360° HorizonSteady', zh: '4K 高帧率录制 + 360° 地平线增稳' },
        { en: 'Dual front/rear OLED screens + magnetic mount', zh: '前后双 OLED 彩屏 + 磁吸快拆底座' },
      ],
      notes: {
        en: 'Pairs easily with Action 6 for dual-angle BTS, outdoor action & event reels.',
        zh: '可与 Action 6 组成双机位花絮套装，适合滑雪、赛场多视角及 Vlog 记录。',
      },
    },
  ],
  camera: [
    {
      id: 'body-a7r6',
      code: 'CAM-01',
      category: 'camera',
      subcategory: 'sony-camera',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 40,
      imageUrl: '/assets/aistudio/a7r6_6ad335fa.webp',
      name: {
        en: 'Sony A7R VI (a7r6)',
        zh: 'Sony A7R VI (a7r6) 全画幅微单机身',
      },
      subtitle: {
        en: 'High-resolution full-frame flagship for architectural, editorial & crop-ready sports coverage',
        zh: '高像素全画幅旗舰机身，兼顾精细画质与体育长焦裁切空间',
      },
      mountOrFormat: {
        en: 'Sony E-Mount · Full-Frame',
        zh: 'Sony 索尼 E 卡口 · 全画幅',
      },
      specs: [
        { en: 'Dual card slots + weather-sealed body', zh: '双卡槽备份 + 防尘防滴机身' },
        { en: 'Includes 2× NP-FZ100 batteries & charger', zh: '含 2 块原装电池与充电器' },
      ],
      notes: {
        en: 'Bring your own high-speed SD or CFexpress Type A cards for high-burst RAW shoots.',
        zh: '高速连拍 RAW 建议自备高速 SD 或 CFexpress Type A 存储卡。',
      },
    },
    {
      id: 'body-a7m5',
      code: 'CAM-02',
      category: 'camera',
      subcategory: 'sony-camera',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 30,
      imageUrl: '/assets/aistudio/a7m5_87cb962b.webp',
      name: {
        en: 'Sony A7 V (a7m5)',
        zh: 'Sony A7 V (a7m5) 全画幅均衡机身',
      },
      subtitle: {
        en: 'Balanced all-round full-frame hybrid body for matchday stills, youth events & 4K video',
        zh: '平面与 4K 视频兼顾的全能主力机身，适配赛事报道与活动拍摄',
      },
      mountOrFormat: {
        en: 'Sony E-Mount · Full-Frame Hybrid',
        zh: 'Sony 索尼 E 卡口 · 全画幅双修',
      },
      specs: [
        { en: 'Fast subject-tracking AF & 4K 10-bit video', zh: '高速主体追焦 + 4K 10-bit 视频录制' },
        { en: 'Includes 2× NP-FZ100 batteries & strap', zh: '含 2 块电池与快拆肩带' },
      ],
      notes: {
        en: 'Versatile pairing with 24-105mm or 100-400mm for multi-venue assignments.',
        zh: '推荐搭配 24-105mm 或 100-400mm 执行全天赛事与活动拍摄。',
      },
    },
    {
      id: 'body-a6700',
      code: 'CAM-03',
      category: 'camera',
      subcategory: 'sony-camera',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 15,
      imageUrl: '/assets/aistudio/460123_72ee969d.webp',
      name: {
        en: 'Sony A6700 (a6700)',
        zh: 'Sony A6700 (a6700) APS-C 轻量机身',
      },
      subtitle: {
        en: 'Compact APS-C body with 1.5× telephoto reach & AI autofocus — ideal secondary or student kit',
        zh: '轻便 APS-C 机身，具备 1.5 倍等效长焦增距与 AI 追焦，适合副机及入门实践',
      },
      mountOrFormat: {
        en: 'Sony E-Mount · APS-C (1.5× Crop)',
        zh: 'Sony 索尼 E 卡口 · APS-C 画幅',
      },
      specs: [
        { en: '4K 60p/120p 10-bit + 5-axis IBIS', zh: '4K 10-bit 视频 + 机身五轴防抖' },
        { en: 'Lightweight compact handling + 2 batteries', zh: '轻量化便携机身 + 双电池' },
      ],
      notes: {
        en: 'Extends 200-600mm to 300-900mm equivalent reach for outdoor field sports.',
        zh: '搭配 200-600mm 可获得等效 300-900mm 超远摄焦段。',
      },
    },
    {
      id: 'cam-canon-film',
      code: 'CAM-04',
      category: 'camera',
      subcategory: 'canon-film',
      brand: 'Canon',
      availability: 'by-request',
      dailyRateCad: null,
      name: {
        en: 'Canon 35mm Film SLR Camera',
        zh: '佳能 135 胶片单反相机',
      },
      subtitle: {
        en: 'Classic Canon 35mm analog SLR body for documentary essays, behind-the-scenes stills & youth film workshops',
        zh: '经典佳能 135 胶片单反机身，适合人文纪实、赛场花絮与胶片摄影实践',
      },
      mountOrFormat: {
        en: 'Canon 35mm Film SLR · Analog',
        zh: '佳能 135 胶片单反 · 胶片系统',
      },
      specs: [
        { en: 'Compatible with Canon zoom optics & 35mm film rolls', zh: '可搭配佳能变焦镜头与 135 胶卷使用' },
        { en: 'Confirm exact body availability & rate by email', zh: '勾选后通过邮件确认具体机型档期与费用' },
      ],
      notes: {
        en: 'Film stock can be added separately from the Accessories → Film Stock section.',
        zh: '如需配套 135 胶卷，可在下方“配件 → 胶卷”中一并勾选。',
      },
    },
    {
      id: 'cam-instant-polaroid',
      code: 'CAM-05',
      category: 'camera',
      subcategory: 'instant-camera',
      brand: 'Instant',
      availability: 'by-request',
      dailyRateCad: null,
      name: {
        en: 'Instant / Polaroid Camera Kit',
        zh: '拍立得即时成像相机',
      },
      subtitle: {
        en: 'Tactile instant-print camera for youth conferences, behind-the-scenes portraits & community events',
        zh: '即时成像拍立得相机，适合青年峰会、人物幕后纪念与社区活动现场出片',
      },
      mountOrFormat: {
        en: 'Instant Print Camera · Film Packs Optional',
        zh: '即时成像拍立得 · 相纸按需另配',
      },
      specs: [
        { en: 'Simple point-and-shoot instant prints on site', zh: '操作简便，现场拍摄即时显影成片' },
        { en: 'Confirm instant film pack count at booking', zh: '预约时请注明所需相纸盒数及活动日期' },
      ],
      notes: {
        en: 'Instant film packs are settled separately based on actual usage.',
        zh: '机身借用与相纸耗材费用按预约需求当面确认。',
      },
    },
  ],
  lens: [
    {
      id: 'lens-200-600',
      code: 'LENS-01',
      category: 'lens',
      subcategory: 'sony-zoom',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 25,
      imageUrl: '/assets/aistudio/200-600_34b42c14.webp',
      name: {
        en: 'Sony FE 200-600mm F5.6-6.3 G OSS',
        zh: 'Sony FE 200-600mm F5.6-6.3 G OSS 超长焦变焦',
      },
      subtitle: {
        en: 'Internal-zoom super-telephoto built for football, soccer, baseball & stadium sidelines',
        zh: '内变焦超长焦大炮，专为橄榄球、足球、棒球与大型体育场边线抓拍打造',
      },
      mountOrFormat: {
        en: 'Sony E-Mount · Super-Telephoto Zoom',
        zh: 'Sony 索尼 · 变焦镜头',
      },
      specs: [
        { en: 'Internal zoom + 3-mode Optical SteadyShot', zh: '内变焦结构 + 三模式光学防抖' },
        { en: 'Includes tripod collar, hood & padded bag', zh: '含脚架环、遮光罩与便携镜头包' },
      ],
      notes: {
        en: 'Ideal for BC Place, Swangard, Nat Bailey & Thunderbird Stadium.',
        zh: '强烈推荐用于 BC Place、Swangard、Nat Bailey 及 UBC 雷鸟球场。',
      },
    },
    {
      id: 'lens-100-400',
      code: 'LENS-02',
      category: 'lens',
      subcategory: 'sony-zoom',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 25,
      imageUrl: '/assets/aistudio/images_9c41f908.jpeg',
      name: {
        en: 'Sony FE 100-400mm F4.5-5.6 GM OSS',
        zh: 'Sony FE 100-400mm F4.5-5.6 GM OSS 长焦变焦',
      },
      subtitle: {
        en: 'Agile G Master telephoto zoom for fast handheld sidelines & indoor/outdoor sports',
        zh: '轻捷高锐度 G 大师长焦变焦，适合手持快速移动的赛场与室内外体育报道',
      },
      mountOrFormat: {
        en: 'Sony E-Mount · G Master Telephoto Zoom',
        zh: 'Sony 索尼 · 变焦镜头',
      },
      specs: [
        { en: 'Dual linear + DDSSM fast autofocus', zh: '高速精准自动对焦 + 防尘防滴' },
        { en: 'Compact handheld balance + tripod foot', zh: '手持机动性出色，含脚架环与遮光罩' },
      ],
      notes: {
        en: 'Great handheld reach for Rogers Arena, BC Place & indoor courts.',
        zh: '非常适合 Rogers Arena、BC Place 及室内外球场灵活走位拍摄。',
      },
    },
    {
      id: 'lens-24-105',
      code: 'LENS-03',
      category: 'lens',
      subcategory: 'sony-zoom',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 25,
      imageUrl: '/assets/aistudio/78666_original_local_1200x1050_v3_converted_d2961776.webp',
      name: {
        en: 'Sony FE 24-105mm F4 G OSS',
        zh: 'Sony FE 24-105mm F4 G OSS 标准变焦',
      },
      subtitle: {
        en: 'All-in-one editorial zoom covering wide venue atmosphere, youth conferences & BTS video',
        zh: '一镜走天下恒定 F4 标准变焦，覆盖会场全景、青年活动与幕后纪实视频',
      },
      mountOrFormat: {
        en: 'Sony E-Mount · Standard Zoom',
        zh: 'Sony 索尼 · 变焦镜头',
      },
      specs: [
        { en: 'Constant F4 + built-in OSS stabilization', zh: '恒定 F4 光圈 + 镜身光学防抖' },
        { en: 'Includes hood, caps & protective filter', zh: '含原厂遮光罩、前后盖与保护镜' },
      ],
      notes: {
        en: 'Most versatile single-lens pick for MUN conferences, events & interviews.',
        zh: '模联大会、青年商赛及双机位广角副镜的首选。',
      },
    },
    {
      id: 'lens-14',
      code: 'LENS-04',
      category: 'lens',
      subcategory: 'sony-prime',
      brand: 'Sony',
      availability: 'available',
      dailyRateCad: 15,
      imageUrl: '/assets/aistudio/101633_original_local_1200x1050_v3_converted_d4696872.webp',
      name: {
        en: 'Sony FE 14mm F1.8 GM (Ultra-Wide Prime)',
        zh: 'Sony FE 14mm F1.8 GM 超广角定焦',
      },
      subtitle: {
        en: 'Ultra-wide fast prime for dramatic stadium architecture, packed venues & low-light scenes',
        zh: 'G 大师大光圈超广角定焦，适用于球场穹顶、大型会场与暗光夜景纪实',
      },
      mountOrFormat: {
        en: 'Sony E-Mount · Ultra-Wide Prime',
        zh: 'Sony 索尼 · 定焦镜头',
      },
      specs: [
        { en: 'Rectilinear edge sharpness + bright F1.8', zh: '低畸变边缘锐度 + F1.8 弱光大光圈' },
        { en: 'Ultra-lightweight (~460g) with soft case', zh: '轻巧便携，附原厂镜头软包' },
      ],
      notes: {
        en: 'Ideal for BC Place roof wide shots, auditorium scale & gimbal cinema.',
        zh: '非常适合 BC Place 全景、大型会场空间及稳定器广角运镜。',
      },
    },
    {
      id: 'lens-canon-zoom',
      code: 'LENS-05',
      category: 'lens',
      subcategory: 'canon-zoom',
      brand: 'Canon',
      availability: 'by-request',
      dailyRateCad: null,
      name: {
        en: 'Canon Zoom Lens',
        zh: '佳能变焦镜头',
      },
      subtitle: {
        en: 'Versatile Canon zoom optics paired with our Canon 35mm film camera for street and event shoots',
        zh: '适配佳能胶片机的实用变焦镜头，覆盖日常纪实与活动焦段',
      },
      mountOrFormat: {
        en: 'Canon Mount · Zoom Lens',
        zh: 'Canon 佳能 · 变焦镜头',
      },
      specs: [
        { en: 'Front/rear caps & protective filter included', zh: '含前后镜头盖与保护滤镜' },
        { en: 'Confirm exact focal range & mount on request', zh: '预约时确认具体焦段、卡口与机身匹配' },
      ],
      notes: {
        en: 'Recommended as a paired kit with the Canon 35mm Film SLR.',
        zh: '建议与“相机 → 佳能胶片机”搭配借用。',
      },
    },
  ],
  accessories: [
    {
      id: 'acc-tripod-monopod',
      code: 'ACC-01',
      category: 'accessories',
      subcategory: 'tripod-monopod',
      brand: 'Support',
      availability: 'by-request',
      dailyRateCad: null,
      name: {
        en: 'Tripod & Sideline Monopod',
        zh: '三脚架与赛场独脚架',
      },
      subtitle: {
        en: 'Sturdy tripod for locked-off interviews/time-lapses and sideline monopod for 200-600mm telephoto sports',
        zh: '稳固三脚架（专访/定机位）与便携独脚架（适配 200-600mm 赛场长时间端持）',
      },
      mountOrFormat: {
        en: 'Arca-Swiss / Standard 1/4"-20 & 3/8"',
        zh: '阿卡快装 / 标准云台接口',
      },
      specs: [
        { en: 'Specify tripod, monopod, or both in shoot notes', zh: '请在申请说明中注明需要三脚架或独脚架' },
        { en: 'Balanced for heavy telephoto zooms and video heads', zh: '稳定承载长焦镜头与视频机位' },
      ],
      notes: {
        en: 'Highly recommended when renting the Sony FE 200-600mm G OSS.',
        zh: '借用 Sony FE 200-600mm 超长焦时强烈建议随单加选独脚架。',
      },
    },
    {
      id: 'acc-battery',
      code: 'ACC-02',
      category: 'accessories',
      subcategory: 'battery',
      brand: 'Power',
      availability: 'by-request',
      dailyRateCad: null,
      name: {
        en: 'Extra Camera & DJI Battery Packs',
        zh: '备用相机与 DJI 电池组',
      },
      subtitle: {
        en: 'Additional Sony NP-FZ100 batteries, DJI flight/action batteries & multi-bay chargers for full-day assignments',
        zh: '索尼 NP-FZ100 备用电池、DJI 飞行/运动相机电池及多槽充电器，保障全天高强度拍摄续航',
      },
      mountOrFormat: {
        en: 'Sony NP-FZ100 · DJI Intelligent Batteries',
        zh: '索尼 NP-FZ100 · DJI 电池与充电器',
      },
      specs: [
        { en: 'Delivered fully charged before handover', zh: '温哥华交接前均充满电并完成电量检查' },
        { en: 'Note required battery type & quantity in form', zh: '请在申请表单注明所需电池型号与数量' },
      ],
      notes: {
        en: 'Essential add-on for multi-match tournaments and full-day conferences.',
        zh: '适合多场连拍赛事、全天模联大会或低温户外拍摄增配。',
      },
    },
    {
      id: 'acc-grip',
      code: 'ACC-03',
      category: 'accessories',
      subcategory: 'grip',
      brand: 'Rig',
      availability: 'by-request',
      dailyRateCad: null,
      name: {
        en: 'Vertical Battery Grip & Handheld Grip',
        zh: '机身竖拍手柄与手持提壶手柄',
      },
      subtitle: {
        en: 'Ergonomic vertical camera grip for portrait sports shooting and underslung gimbal handles for low-angle video',
        zh: '提升长焦竖拍手感的机身电池手柄，以及适配稳定器低角度跟拍的手持提壶手柄',
      },
      mountOrFormat: {
        en: 'Sony Body Grip · DJI RS Sling Handle',
        zh: '机身竖拍手柄 · 稳定器手持手柄',
      },
      specs: [
        { en: 'Improves balance with 100-400mm / 200-600mm', zh: '显著改善搭配长焦镜头时的竖拍重心平衡' },
        { en: 'Confirm body or gimbal pairing when requesting', zh: '按所借机身或稳定器型号随单配发' },
      ],
      notes: {
        en: 'Available as a companion add-on with Sony cameras or DJI RS 4 Pro.',
        zh: '可作为索尼机身或 DJI RS 4 Pro 的配套手柄一并预约。',
      },
    },
    {
      id: 'acc-film-roll',
      code: 'ACC-04',
      category: 'accessories',
      subcategory: 'film-roll',
      brand: '35mm Film',
      availability: 'by-request',
      dailyRateCad: null,
      name: {
        en: '35mm Color & B&W Film Rolls',
        zh: '135 彩色负片 / 黑白胶卷',
      },
      subtitle: {
        en: 'Fresh 35mm film rolls available alongside Canon film camera rentals for documentary and street projects',
        zh: '适配佳能 135 胶片机的彩色负片与黑白胶卷耗材配套，按实际领用卷数确认',
      },
      mountOrFormat: {
        en: '35mm / 135 Format · 36 Exposures',
        zh: '135 标准胶卷 · 36 张/卷',
      },
      specs: [
        { en: 'Confirm ISO speed & roll count in request notes', zh: '预约时请注明所需感光度（ISO）及卷数' },
        { en: 'Settled at cost upon pickup in Vancouver', zh: '胶卷属消耗品，温哥华取件时按实核算' },
      ],
      notes: {
        en: 'Pairs directly with our Canon 35mm Film SLR kit.',
        zh: '推荐与“相机 → 佳能胶片机”组合领用。',
      },
    },
  ],
};

export const GEAR_LENDING_POLICIES: Array<{
  number: string;
  title: BilingualText;
  body: BilingualText;
}> = [
  {
    number: 'POLICY 01',
    title: {
      en: 'Direct Booking & Youth Verification',
      zh: '邮件核验与青年器材共享',
    },
    body: {
      en: 'All equipment loan requests are reviewed directly by Aaron Peng (jageraaron711@gmail.com). Priority goes to PGPA members, Vancouver youth creators, and non-profit assignments.',
      zh: '所有器材借用申请均由创始人兼总编辑 Aaron Peng（jageraaron711@gmail.com）统一核验安排，优先服务 PGPA 成员与大温青年非营利采编任务。',
    },
  },
  {
    number: 'POLICY 02',
    title: {
      en: 'Flexible Settlement (WeChat Pay, Cash & e-Transfer)',
      zh: '支持微信支付、现金与 e-Transfer 结算',
    },
    body: {
      en: 'Daily equipment rates (CAD) support battery maintenance, optical cleaning, and gear upkeep. We accept Interac e-Transfer, WeChat Pay (微信支付), and CAD Cash at Vancouver pickup.',
      zh: '器材日租金（加元 CAD）用于协会器材保养、清洁与损耗维护。全面支持 Interac e-Transfer、微信支付（WeChat Pay）及温哥华当面现金结算。',
    },
  },
  {
    number: 'POLICY 03',
    title: {
      en: 'In-Person Handover & Care Protocol',
      zh: '温哥华当面点验与安全使用规范',
    },
    body: {
      en: 'Bodies, lenses, DJI kits, and accessories are inspected together at pickup and return in Vancouver. Borrowers are responsible for weather protection, sensor/glass safety, and punctual return.',
      zh: '相机、镜头、DJI 设备与配件均在温哥华当面点验交接，借用期间须妥善做好防雨、防摔与镜片保护，并按约定时间准时归还。',
    },
  },
];

export const GEAR_UI_COPY = {
  index: 'EQUIPMENT LENDING /',
  title: {
    en: 'Equipment Lending',
    zh: '器材租赁清单',
  },
  subtitle: {
    en: 'Organized clearly into four sections: DJI, Cameras (Sony, Canon Film, Instant), Lenses (Sony Zoom, Sony Prime, Canon Zoom), and Accessories (Tripods & Monopods, Batteries, Grips, Film). For rental availability or inquiries, contact jageraaron711@gmail.com directly.',
    zh: '按四大板块清晰分类：DJI 专区、相机（索尼相机、佳能胶片机、拍立得）、镜头（索尼变焦镜头、索尼定焦、佳能变焦）与配件（三脚架与独脚架、电池、手柄、胶卷）。如需了解档期或租借咨询，请直接联系 jageraaron711@gmail.com。',
  },
  categories: {
    all: { en: 'All Sections', zh: '全部板块' },
    dji: { en: 'DJI', zh: 'DJI 专区' },
    camera: { en: 'Cameras', zh: '相机' },
    lens: { en: 'Lenses', zh: '镜头' },
    accessories: { en: 'Accessories', zh: '配件' },
  },
  sectionDescriptions: {
    dji: {
      en: 'Aerial cinema drones, carbon-fiber gimbals, and weatherproof action cameras.',
      zh: '航拍无人机、专业三轴碳纤维稳定器及旗舰运动相机独立板块。',
    },
    camera: {
      en: 'Sony Alpha digital bodies, Canon 35mm film SLR, and Instant / Polaroid cameras.',
      zh: '包含索尼相机、佳能胶片机与拍立得三大机身子类。',
    },
    lens: {
      en: 'Sony E-Mount zoom & prime lenses plus Canon zoom optics.',
      zh: '包含索尼变焦镜头、索尼定焦与佳能变焦三大镜头子类。',
    },
    accessories: {
      en: 'Field support, extra power, ergonomic grips, and 35mm film rolls.',
      zh: '包含三脚架与独脚架、电池、手柄与胶卷四大配件子类。',
    },
  },
  subcategories: {
    all: { en: 'All Subtypes', zh: '全部子类' },
    'dji-system': { en: 'DJI Aerial, Gimbal & Action', zh: 'DJI 航拍 / 稳定器 / 运动相机' },
    'sony-camera': { en: 'Sony Cameras', zh: '索尼相机' },
    'canon-film': { en: 'Canon Film Cameras', zh: '佳能胶片机' },
    'instant-camera': { en: 'Instant / Polaroid', zh: '拍立得' },
    'sony-zoom': { en: 'Sony Zoom Lenses', zh: '索尼变焦镜头' },
    'sony-prime': { en: 'Sony Prime Lenses', zh: '索尼定焦' },
    'canon-zoom': { en: 'Canon Zoom Lenses', zh: '佳能变焦' },
    'tripod-monopod': { en: 'Tripods & Monopods', zh: '三脚架与独脚架' },
    battery: { en: 'Batteries', zh: '电池' },
    grip: { en: 'Grips', zh: '手柄' },
    'film-roll': { en: 'Film Stock', zh: '胶卷' },
  },
  availability: {
    available: { en: 'Available', zh: '现货可借' },
    'by-request': { en: 'By Request', zh: '按需预约' },
    'on-assignment': { en: 'On Assignment', zh: '外借中' },
  },
  searchPlaceholder: {
    en: 'Search DJI, Sony, Canon, Polaroid, tripod, film...',
    zh: '搜索 DJI、索尼、佳能、拍立得、三脚架、胶卷...',
  },
  availableOnly: {
    en: 'In-stock priced only',
    zh: '仅看现货明码标价',
  },
  addToRequest: {
    en: 'Add',
    zh: '勾选租借',
  },
  selectedInRequest: {
    en: 'Selected',
    zh: '已勾选',
  },
  slip: {
    kicker: { en: 'EQUIPMENT LOAN REQUEST', zh: '器材租借申请单' },
    heading: { en: 'Email Request to Aaron Peng', zh: '提交器材借用申请' },
    emptyBag: {
      en: 'Select any DJI kit, Camera, Lens, or Accessory from the sections on the left to calculate daily rates and prepare your loan request.',
      zh: '在左侧四大板块中勾选任意 DJI、相机、镜头或配件，即可自动核算预估费用并生成发送至 jageraaron711@gmail.com 的租借申请。',
    },
    clearAll: { en: 'Clear', zh: '清空' },
    nameLabel: { en: 'Full Name', zh: '申请人姓名' },
    emailLabel: { en: 'Your Email', zh: '您的联系邮箱' },
    roleLabel: { en: 'Affiliation', zh: '身份类别' },
    roleOptions: {
      member: { en: 'PGPA Member', zh: 'PGPA 成员' },
      student: { en: 'Vancouver Youth / Student', zh: '温哥华青年 / 学生创作者' },
      nonprofit: { en: 'Community / Non-Profit Partner', zh: '合作社区 / 非营利机构' },
    },
    paymentLabel: { en: 'Preferred Payment Method', zh: '首选支付方式' },
    startDateLabel: { en: 'Pickup / Start', zh: '取件 / 开始日期' },
    endDateLabel: { en: 'Return / End', zh: '归还 / 结束日期' },
    purposeLabel: { en: 'Shoot / Assignment Details', zh: '拍摄赛事或外拍说明' },
    purposePlaceholder: {
      en: 'e.g., Swangard Stadium matchday, UBC athletics, or Vancouver urban shoot...',
      zh: '例如：Swangard 球赛拍摄、UBC 校队报道或大温城市外拍...',
    },
    submitBtn: { en: 'Prepare Email Request to jageraaron711@gmail.com', zh: '生成申请单并准备邮件发送' },
    confirmedKicker: { en: 'READY TO SEND VIA EMAIL', zh: '申请单已就绪' },
    confirmedNote: {
      en: 'Click below to open your default mail app pre-addressed to jageraaron711@gmail.com, or copy the formatted request.',
      zh: '点击下方按钮直接调起默认邮件客户端并自动填入收件人 jageraaron711@gmail.com 与申请详情，或复制文本发送。',
    },
    emailDeskBtn: { en: 'Send Email to jageraaron711@gmail.com', zh: '发送邮件至 jageraaron711@gmail.com' },
    copySummaryBtn: { en: 'Copy Summary', zh: '复制申请单' },
    editRequestBtn: { en: 'Edit', zh: '返回修改' },
  },
  policyIndex: '02 /',
  policyHeading: {
    en: 'Lending Terms & Accepted Payment Methods',
    zh: '借用规范与支付说明',
  },
};

export function t(text: BilingualText, lang: Language): string {
  return text[lang];
}
