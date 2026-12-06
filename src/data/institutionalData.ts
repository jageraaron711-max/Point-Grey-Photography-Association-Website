import type { BilingualText } from '../utils/archiveFilter';
import type {
  ActivityCategoryId,
  CoverageOrganization,
  CoverageTierId,
  DepartmentId,
  EquipmentCategoryId,
  EquipmentOwnershipStatus,
  EquipmentShowcaseItem,
  HeroImageConfig,
  InstitutionalActivity,
} from '../utils/institutional';

export const INSTITUTIONAL_IDENTITY = {
  officialName: 'Point Grey Photography Association',
  abbreviation: 'PGPA',
  chineseName: 'Point Grey 青年摄影协会',
  headquarters: {
    en: 'Vancouver, British Columbia, Canada',
    zh: '加拿大不列颠哥伦比亚省 · 温哥华',
  },
  organizationType: {
    en: 'Independent, Youth-led Visual Media Organization',
    zh: '独立青年主导视觉媒体机构',
  },
  missionTag: {
    en: 'Non-Profit Mission · BC Society Registration in Preparation',
    zh: '非营利使命 · 正在筹备 BC 省非营利组织注册',
  },
  slogan: {
    en: 'The Next Generation of Visual Journalism.',
    zh: '新一代视觉新闻力量。',
  },
  officialIntro: {
    paragraph1: {
      en: 'Point Grey Photography Association (PGPA) is an independent, youth-led visual media organization based in Vancouver, British Columbia, with a non-profit mission.',
      zh: 'Point Grey 青年摄影协会（PGPA）是一家立足加拿大不列颠哥伦比亚省温哥华、秉持非营利使命的独立青年主导视觉媒体机构。',
    },
    paragraph2: {
      en: 'We specialize in sports journalism, editorial photography, filmmaking, and the coverage of major youth events across Metro Vancouver.',
      zh: '我们专注于大温哥华地区的体育新闻报道、纪实与编辑摄影、影视制作以及大型青年赛事与活动的视觉记录。',
    },
    paragraph3: {
      en: 'Our mission is to document local sports, highlight youth initiatives, and empower the next generation of visual journalists through professional development and meaningful practical experience.',
      zh: '我们的使命是记录本地体育竞技、展现青年公共行动，并通过专业培养与真实一线实践，赋能新一代视觉新闻记者与影像创作者。',
    },
  },
  statusDisclosure: {
    en: 'PGPA operates with a non-profit mission and is currently preparing formal British Columbia non-profit society registration. Until registration is finalized, PGPA does not claim registered society or registered charity status.',
    zh: 'PGPA 秉持非营利使命运作，目前正在筹备不列颠哥伦比亚省（BC 省）正式非营利组织注册；在注册手续正式完成前，协会不声称已具备注册非营利组织或注册慈善机构法律身份。',
  },
  schoolIndependenceDisclosure: {
    en: 'PGPA evolved from youth photography roots in Vancouver’s Point Grey community into an independent visual media organization. PGPA operates independently of Point Grey Secondary School and does not represent or imply official school endorsement.',
    zh: 'PGPA 起源于温哥华 Point Grey 社区的青年摄影实践，并逐步升级为独立运作的青年视觉新闻媒体机构。协会独立于 Point Grey Secondary School 运作，不代表亦不暗示任何校方官方背书。',
  },
  primaryContactName: 'Aaron Peng',
  primaryContactEmail: 'jageraaron711@gmail.com',
  newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  mediaKitPdfUrl: '', // Leave empty until official Media Kit PDF is uploaded — prevents broken download links
};

/**
 * MAINTAINABLE HERO IMAGES CONFIGURATION
 * Supports multiple real photographs selectable by visitors or configured by administrators.
 * Prior member work is transparently labeled and never presented as completed institutional coverage.
 */
export const HERO_IMAGES: HeroImageConfig[] = [
  {
    id: 'hero-bc-lions-redblacks',
    enabled: true,
    imageUrl: '/assets/aistudio/DSC04002_83e1b42e.jpg',
    objectPosition: 'center 32%',
    alt: {
      en: 'BC Lions players celebrating on the turf at BC Place against the Ottawa Redblacks',
      zh: '温哥华 BC Place 体育场内，BC Lions 球员在对阵 Ottawa Redblacks 的比赛中庆祝',
    },
    title: {
      en: 'BC Lions Celebration vs. Ottawa Redblacks',
      zh: 'BC Lions 对阵 Ottawa Redblacks 赛场庆祝瞬间',
    },
    event: {
      en: 'CFL · BC Lions vs. Ottawa Redblacks',
      zh: 'CFL 加拿大职业橄榄球 · BC Lions 对阵 Ottawa Redblacks',
    },
    date: '2026-10-09',
    venue: {
      en: 'BC Place, Vancouver',
      zh: '温哥华 · BC Place 体育场',
    },
    credit: 'Aaron Peng',
    categoryLabel: {
      en: 'Sports Photography',
      zh: '体育新闻摄影',
    },
    storyPath: '/work/bc-lions-vs-redblacks-bc-place',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'hero-floodlights-rain-soccer',
    enabled: true,
    imageUrl: '/src/assets/images/sports_soccer_floodlights_1795623669111.jpg',
    objectPosition: 'center 42%',
    alt: {
      en: 'Floodlit outdoor soccer match photographed in Pacific Northwest rain at Swangard Stadium',
      zh: '大温哥华雨夜球场聚光灯下的足球比赛实拍',
    },
    title: {
      en: 'Floodlights & Pacific Rain — Touchline Series',
      zh: '夜雨与球场聚光灯——足球边线实拍专题',
    },
    event: {
      en: 'Prior Member Portfolio · Greater Vancouver Soccer',
      zh: '创始人过往实拍档案 · 大温足球赛场记录',
    },
    date: '2026-03-14',
    venue: {
      en: 'Swangard Stadium, Burnaby',
      zh: '本拿比 · 斯旺加德体育场',
    },
    credit: 'Aaron Peng',
    categoryLabel: {
      en: 'Prior Member Work · Sports',
      zh: '成员过往实拍 · 体育摄影',
    },
    priorMemberWork: true,
    storyPath: '/work/march-hounds-sideline-series',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'hero-ballpark-dusk',
    enabled: true,
    imageUrl: '/src/assets/images/sports_baseball_dusk_1795623668872.jpg',
    objectPosition: 'center 35%',
    alt: {
      en: 'Evening baseball pitching study captured at dusk at Nat Bailey Stadium in Vancouver',
      zh: '温哥华纳特贝利球场黄昏时刻棒球投球纪实摄影',
    },
    title: {
      en: 'Sixth-Inning Delivery at Dusk',
      zh: '黄昏第六局——纳特贝利球场纪实平面',
    },
    event: {
      en: 'Prior Member Portfolio · Vancouver Ballpark Stills',
      zh: '创始人过往实拍档案 · 温哥华棒球场晚场实拍',
    },
    date: '2026-08-24',
    venue: {
      en: 'Nat Bailey Stadium, Vancouver',
      zh: '温哥华 · 纳特贝利球场',
    },
    credit: 'Aaron Peng',
    categoryLabel: {
      en: 'Prior Member Work · Sports',
      zh: '成员过往实拍 · 体育摄影',
    },
    priorMemberWork: true,
    storyPath: '/work/vancouver-ballpark-dusk-essay',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
];

export const CORE_FOCUS_PILLARS = {
  coverageVerticals: [
    {
      id: 'sports-journalism',
      number: '01',
      title: { en: 'Sports Journalism', zh: '体育新闻报道' },
      lead: {
        en: 'Matchday photojournalism, sideline coverage, post-game reporting, and athlete features across Vancouver’s professional, university, and school sports landscape.',
        zh: '覆盖温哥华职业、大学与中学体育体系的比赛日新闻摄影、边线纪实、赛后报道与人物专题。',
      },
      disciplines: [
        { en: 'Sideline Action & Matchday Stills', zh: '边线动作与比赛日新闻平面' },
        { en: 'Match Reports & Post-Game Interviews (Visual Newsroom)', zh: '比赛报道与赛后采访（发布于 Visual Newsroom）' },
        { en: 'Venue Compliance & Editorial Captioning', zh: '场馆媒体区合规作业与规范图注' },
      ],
    },
    {
      id: 'youth-events',
      number: '02',
      title: { en: 'Youth Events', zh: '大型青年赛事与活动' },
      lead: {
        en: 'Dedicated editorial documentation of major regional Model United Nations conferences, business case competitions, and student-led summits across Metro Vancouver.',
        zh: '专注记录大温哥华地区具有影响力的大型模拟联合国大会、青年商赛及学生主导公共峰会。',
      },
      disciplines: [
        { en: 'Model United Nations (VMUN, CAHSMUN, CAIMUN, YVRMUN)', zh: '模拟联合国大会（VMUN、CAHSMUN、CAIMUN、YVRMUN）' },
        { en: 'Business Competitions (Prosper, Momentum, DECA)', zh: '青年商业竞赛（Prosper、Momentum、DECA）' },
        { en: 'Editorial Event Galleries & Highlight Recaps', zh: '活动编辑图集与纪实短片记录' },
      ],
    },
  ],
  productionMedia: [
    {
      id: 'photography',
      number: 'A',
      title: { en: 'Photography', zh: '专业平面摄影' },
      lead: {
        en: 'High-speed sports stills, natural-light editorial portraiture, and multi-frame photojournalistic essays delivered with strict documentary authenticity.',
        zh: '以高速体育动态捕捉、自然光编辑肖像与多幅纪实专题为核心，恪守真实性与零 AI 篡改原则。',
      },
      highlights: [
        { en: 'Sony Alpha Full-Frame & Super-Telephoto Workflows', zh: 'Sony Alpha 全画幅与超长焦边线工作流' },
        { en: 'Rapid Culling, IPTC Metadata & RAW Archival', zh: '快速选片、IPTC 规范图注与 RAW 原始归档' },
      ],
    },
    {
      id: 'film-production',
      number: 'B',
      title: { en: 'Film & Production', zh: '影视制作与纪实短片' },
      lead: {
        en: 'Observational sports mini-documentaries, matchday cinema recaps, youth event highlight films, and stabilized multi-angle production.',
        zh: '制作观察式体育微纪录片、比赛日电影感纪实短片、大型青年活动影像记录及多机位稳定拍摄。',
      },
      highlights: [
        { en: 'Gimbal Stabilization, Aerial Cinema & Action POV', zh: '三轴云台稳定运镜、航拍空镜与运动第一视角' },
        { en: 'Clean Field Audio, Color Discipline & Documentary Editing', zh: '纯净同期声采集、克制调色与纪实剪辑叙事' },
      ],
    },
  ],
  occasionalNote: {
    en: 'Occasional Coverage — Urban & landscape studies, community rugby, arts & culture, STEM competitions, and community events are documented selectively outside our core editorial pillars.',
    zh: '不定期报道说明：城市风景、社区英式橄榄球、教育与领导力、艺术文化、STEM 竞赛及社区活动仅作为协会不定期补充报道，不构成首页核心业务定位。',
  },
};

export interface NewsroomDispatchPreview {
  id: string;
  headline: BilingualText;
  category: BilingualText;
  date: string;
  credit: string;
  venue: BilingualText;
  imageUrl: string;
  aspectClass: string;
  newsroomUrl: string;
  priorMemberWork?: boolean;
  summary: BilingualText;
}

/**
 * FROM THE VISUAL NEWSROOM
 * Curated previews linking directly to the standalone PGPA Visual Newsroom.
 * Full reports, photo galleries, and interviews live exclusively on the Newsroom platform.
 */
export const NEWSROOM_DISPATCH_PREVIEWS: NewsroomDispatchPreview[] = [
  {
    id: 'nr-01',
    headline: {
      en: 'BC Lions Celebration vs. Ottawa Redblacks at BC Place',
      zh: 'BC Place 赛场直击：BC Lions 对阵 Ottawa Redblacks 庆祝瞬间',
    },
    category: { en: 'Sports Photojournalism · CFL', zh: '体育新闻摄影 · CFL' },
    date: '2026-10-09',
    credit: 'Aaron Peng',
    venue: { en: 'BC Place, Vancouver', zh: '温哥华 · BC Place 体育场' },
    imageUrl: '/assets/aistudio/DSC04002_83e1b42e.jpg',
    aspectClass: 'aspect-video',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
    summary: {
      en: 'Sideline super-telephoto coverage from downtown Vancouver documenting BC Lions players celebrating on the turf.',
      zh: '温哥华市中心 BC Place 边线超长焦实拍，记录 BC Lions 球员主场同框庆祝画面。',
    },
  },
  {
    id: 'nr-02',
    headline: {
      en: 'Floodlights & Pacific Rain — Touchline Action Study',
      zh: '夜雨与球场聚光灯——大温户外足球边线纪实',
    },
    category: { en: 'Prior Member Archive · Soccer', zh: '成员过往实拍 · 足球' },
    date: '2026-03-14',
    credit: 'Aaron Peng',
    venue: { en: 'Swangard Stadium, Burnaby', zh: '本拿比 · 斯旺加德体育场' },
    imageUrl: '/src/assets/images/sports_soccer_floodlights_1795623669111.jpg',
    aspectClass: 'aspect-[3/2]',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
    priorMemberWork: true,
    summary: {
      en: 'High-shutter sideline study photographed in steady coastal rain prior to PGPA’s institutional transition.',
      zh: '在持续海岸夜雨中以高速快门捕捉草坪水花与对抗节奏（成员过往实拍档案）。',
    },
  },
  {
    id: 'nr-03',
    headline: {
      en: 'Sixth-Inning Delivery at Dusk — Nat Bailey Ballpark Stills',
      zh: '黄昏第六局——温哥华纳特贝利棒球场纪实平面',
    },
    category: { en: 'Prior Member Archive · Baseball', zh: '成员过往实拍 · 棒球' },
    date: '2026-08-24',
    credit: 'Aaron Peng',
    venue: { en: 'Nat Bailey Stadium, Vancouver', zh: '温哥华 · 纳特贝利球场' },
    imageUrl: '/src/assets/images/sports_baseball_dusk_1795623668872.jpg',
    aspectClass: 'aspect-[3/2]',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
    priorMemberWork: true,
    summary: {
      en: 'Golden-hour baseline still capturing pitching mechanics against backlit infield dust and evergreen treelines.',
      zh: '黄金时刻低角度捕捉投手发力瞬间与逆光红土尘雾（成员过往实拍档案）。',
    },
  },
];

export interface FeaturedMediaFrame {
  id: string;
  title: BilingualText;
  medium: 'photo' | 'film';
  category: BilingualText;
  credit: string;
  date: string;
  venue: BilingualText;
  imageUrl: string;
  priorMemberWork?: boolean;
  storyPath?: string;
  newsroomUrl: string;
}

/**
 * FEATURED PHOTOGRAPHY & FILMS (Preserving natural image aspect ratios)
 */
export const FEATURED_MEDIA_FRAMES: FeaturedMediaFrame[] = [
  {
    id: 'fm-01',
    title: {
      en: 'BC Lions Celebration vs. Ottawa Redblacks',
      zh: 'BC Lions 对阵 Ottawa Redblacks 赛场庆祝',
    },
    medium: 'photo',
    category: { en: 'Sports Photography · CFL', zh: '体育摄影 · CFL' },
    credit: 'Aaron Peng',
    date: '2026-10-09',
    venue: { en: 'BC Place, Vancouver', zh: '温哥华 · BC Place' },
    imageUrl: '/assets/aistudio/DSC04002_83e1b42e.jpg',
    storyPath: '/work/bc-lions-vs-redblacks-bc-place',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'fm-02',
    title: {
      en: 'Varsity Oval Sprint — Pacific Track Study',
      zh: '户外田径弯道冲刺——太平洋雨天田径纪实',
    },
    medium: 'photo',
    category: { en: 'Prior Member Work · Athletics', zh: '成员过往实拍 · 田径' },
    credit: 'Aaron Peng',
    date: '2026-03-14',
    venue: { en: 'Greater Vancouver', zh: '大温哥华地区' },
    imageUrl: '/src/assets/images/sports_track_varsity_1795623670496.jpg',
    priorMemberWork: true,
    storyPath: '/work/march-hounds-sideline-series',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'fm-03',
    title: {
      en: 'Sideline Cinema Production Study',
      zh: '赛场边线纪实影视制作视觉研究',
    },
    medium: 'film',
    category: { en: 'Film & Production Visual', zh: '影视制作视觉' },
    credit: 'PGPA Film Unit',
    date: '2026',
    venue: { en: 'Metro Vancouver', zh: '大温哥华' },
    imageUrl: '/src/assets/images/sports_cinema_sideline_1795623671854.jpg',
    priorMemberWork: true,
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'fm-04',
    title: {
      en: 'Marine Inversion Over Burrard Inlet',
      zh: '布勒内湾的晨间平流雾（不定期城市纪实）',
    },
    medium: 'photo',
    category: { en: 'Occasional · Documentary Still', zh: '不定期专题 · 纪实平面' },
    credit: 'Aaron Peng',
    date: '2026-11-02',
    venue: { en: 'Coal Harbour, Vancouver', zh: '温哥华 · 煤港' },
    imageUrl: '/src/assets/images/urban_vancouver_harbour_1795623671372.jpg',
    priorMemberWork: true,
    storyPath: '/work/burrard-inlet-marine-fog',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
];

export const COVERAGE_TIERS: {
  id: CoverageTierId;
  index: string;
  label: BilingualText;
  description: BilingualText;
  isOccasional?: boolean;
}[] = [
  {
    id: 'major-pro',
    index: '01',
    label: { en: 'Major Professional Sports', zh: '顶级职业体育联赛' },
    description: {
      en: 'Flagship Metro Vancouver professional franchises across MLS, CFL, and NLL.',
      zh: '覆盖温哥华三大顶级职业体育俱乐部（MLS、CFL、NLL）的比赛日新闻摄影与编辑报道计划。',
    },
  },
  {
    id: 'local-pro-academy',
    index: '02',
    label: { en: 'Local Professional Sports & Academy', zh: '本土职业联赛与青训学院' },
    description: {
      en: 'Regional professional clubs, women’s pro leagues, minor league baseball, and elite youth academies.',
      zh: '聚焦本土职业足球、女子职业冰球、职业棒球及精英青训梯队的持续视觉报道。',
    },
  },
  {
    id: 'university',
    index: '03',
    label: { en: 'University Sports', zh: '高校竞技体育' },
    description: {
      en: 'U SPORTS collegiate athletics anchored by UBC Thunderbirds varsity programs.',
      zh: '以 UBC Thunderbirds 雷鸟校队为核心的高校竞技体育平面与短片记录。',
    },
  },
  {
    id: 'school',
    index: '04',
    label: { en: 'School Sports', zh: '中学体育赛事' },
    description: {
      en: 'Secondary school athletics across Vancouver and British Columbia championship pathways.',
      zh: '覆盖温哥华及 BC 省中学体育联盟与邀请赛的青年体育纪实报道。',
    },
  },
  {
    id: 'youth-events',
    index: '05',
    label: { en: 'Youth Events', zh: '大型青年赛事与活动' },
    description: {
      en: 'Major regional Model United Nations conferences and student business case competitions.',
      zh: '专注大温哥华具有代表性的大型模拟联合国大会与青年商业竞赛。',
    },
  },
  {
    id: 'occasional',
    index: '06',
    label: { en: 'Occasional Coverage', zh: '不定期补充报道' },
    description: {
      en: 'Selective editorial assignments outside PGPA’s primary sports and youth-event pillars.',
      zh: '协会核心报道方向之外，视编辑计划与社区邀约不定期开展的专题记录。',
    },
    isOccasional: true,
  },
];

export const COVERAGE_ORGANIZATIONS: CoverageOrganization[] = [
  // 01 — Major Professional Sports
  {
    id: 'whitecaps-fc',
    tier: 'major-pro',
    name: { en: 'Vancouver Whitecaps FC', zh: 'Vancouver Whitecaps FC' },
    leagueOrCategory: { en: 'MLS', zh: 'MLS 美国职业足球大联盟' },
    sportOrEventType: { en: 'Men’s Professional Soccer', zh: '职业男子足球' },
    editorialFocus: {
      en: 'Matchday touchline photojournalism, atmosphere framing, and post-match editorial recaps subject to credential approval.',
      zh: '经官方媒体资质审核后开展比赛日边线新闻摄影、主场氛围记录与赛后视觉报道。',
    },
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'bc-lions',
    tier: 'major-pro',
    name: { en: 'BC Lions', zh: 'BC Lions' },
    leagueOrCategory: { en: 'CFL', zh: 'CFL 加拿大职业橄榄球联赛' },
    sportOrEventType: { en: 'Canadian Football', zh: '职业加拿大式橄榄球' },
    editorialFocus: {
      en: 'High-speed sideline action stills, touchdown celebrations, and BC Place stadium atmosphere.',
      zh: 'BC Place 主场边线高速动作抓拍、球员庆祝瞬间与大型体育场氛围纪实。',
    },
    status: 'covered',
    coveragePreviewNote: {
      en: 'BC Lions vs. Ottawa Redblacks photographed at BC Place (2026-10-09 · Aaron Peng).',
      zh: '已完成 BC Lions 对阵 Ottawa Redblacks 赛场实拍（2026-10-09 · Aaron Peng）。',
    },
    localStorySlug: 'bc-lions-vs-redblacks-bc-place',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'vancouver-warriors',
    tier: 'major-pro',
    name: { en: 'Vancouver Warriors', zh: 'Vancouver Warriors' },
    leagueOrCategory: { en: 'NLL', zh: 'NLL 国家室内长曲棍球联赛' },
    sportOrEventType: { en: 'Box Lacrosse', zh: '职业室内长曲棍球' },
    editorialFocus: {
      en: 'Fast-paced indoor arena sports photography and matchday atmosphere at Rogers Arena.',
      zh: 'Rogers Arena 室内高节奏对抗动作摄影与比赛日现场氛围记录。',
    },
    status: 'planned',
    priorMemberWork: true,
    coveragePreviewNote: {
      en: 'Founder prior sideline experience; PGPA institutional season coverage planned subject to accreditation.',
      zh: '创始人具备过往赛场拍摄经验；PGPA 机构赛季报道待媒体资质获批后推进。',
    },
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },

  // 02 — Local Professional Sports & Academy
  {
    id: 'vancouver-fc',
    tier: 'local-pro-academy',
    name: { en: 'Vancouver FC', zh: 'Vancouver FC' },
    leagueOrCategory: { en: 'CPL', zh: 'CPL 加拿大足球超级联赛' },
    sportOrEventType: { en: 'Men’s Professional Soccer', zh: '本土职业男子足球' },
    editorialFocus: {
      en: 'Outdoor stadium matchday photojournalism and community football stories at Willoughby Stadium.',
      zh: '兰里 Willoughby 球场户外足球边线摄影与本土职业足球社区故事。',
    },
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'vancouver-rise-fc',
    tier: 'local-pro-academy',
    name: { en: 'Vancouver Rise FC', zh: 'Vancouver Rise FC' },
    leagueOrCategory: { en: 'NSL', zh: 'NSL 加拿大女子职业足球超级联赛' },
    sportOrEventType: { en: 'Women’s Professional Soccer', zh: '女子职业足球' },
    editorialFocus: {
      en: 'Touchline action photography and documentary coverage of women’s professional soccer at Swangard Stadium.',
      zh: '斯旺加德体育场女子职业足球边线新闻摄影与纪实专题报道。',
    },
    status: 'planned',
    priorMemberWork: true,
    coveragePreviewNote: {
      en: 'Prior member Swangard touchline portfolio; institutional NSL coverage planned subject to accreditation.',
      zh: '具备创始人过往斯旺加德体育场边线实拍积累；机构正式赛季报道待媒体证审批。',
    },
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'vancouver-canadians',
    tier: 'local-pro-academy',
    name: { en: 'Vancouver Canadians', zh: 'Vancouver Canadians' },
    leagueOrCategory: { en: 'MiLB', zh: 'MiLB 高阶 A 级职业棒球' },
    sportOrEventType: { en: 'Professional Baseball', zh: '职业棒球' },
    editorialFocus: {
      en: 'Golden-hour pitching mechanics, infield action, and heritage ballpark photography at Nat Bailey Stadium.',
      zh: '纳特贝利历史球场黄昏自然光投打动作与经典球场纪实平面。',
    },
    status: 'planned',
    priorMemberWork: true,
    coveragePreviewNote: {
      en: 'Prior member ballpark archive available; PGPA institutional coverage planned subject to team approval.',
      zh: '已收录创始人过往球场实拍档案；PGPA 机构合作报道待俱乐部审核确认。',
    },
    localStorySlug: 'vancouver-ballpark-dusk-essay',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'vancouver-goldeneyes',
    tier: 'local-pro-academy',
    name: { en: 'Vancouver Goldeneyes', zh: 'Vancouver Goldeneyes' },
    leagueOrCategory: { en: 'PWHL', zh: 'PWHL 女子职业冰球联赛' },
    sportOrEventType: { en: 'Women’s Professional Ice Hockey', zh: '女子职业冰球' },
    editorialFocus: {
      en: 'High-speed arena ice hockey photojournalism and feature coverage of Vancouver’s PWHL franchise.',
      zh: '温哥华 PWHL 女子职业冰球队高速冰场摄影与人物专题报道计划。',
    },
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'whitecaps-fc-2',
    tier: 'local-pro-academy',
    name: { en: 'Whitecaps FC 2', zh: 'Whitecaps FC 2' },
    leagueOrCategory: { en: 'MLS NEXT Pro', zh: 'MLS NEXT Pro 发展联盟' },
    sportOrEventType: { en: 'Professional Development Soccer', zh: '职业梯队发展联赛足球' },
    editorialFocus: {
      en: 'Emerging player development stories and pitch-level match stills across Metro Vancouver.',
      zh: '聚焦青年职业球员成长历程与大温哥华赛场近距离平面报道。',
    },
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'whitecaps-academy',
    tier: 'local-pro-academy',
    name: { en: 'Whitecaps FC Academy', zh: 'Whitecaps FC Academy' },
    leagueOrCategory: { en: 'MLS NEXT / Youth Academy', zh: 'MLS NEXT 青训学院' },
    sportOrEventType: { en: 'Elite Youth Soccer', zh: '精英青年足球青训' },
    editorialFocus: {
      en: 'Youth pathway coverage, tournament stills, and athlete development storytelling.',
      zh: '记录本土精英青少年足球青训赛事与成长纪实。',
    },
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },

  // 03 — University Sports
  {
    id: 'ubc-thunderbirds',
    tier: 'university',
    name: { en: 'UBC Thunderbirds', zh: 'UBC Thunderbirds 雷鸟校队' },
    leagueOrCategory: { en: 'U SPORTS / Canada West', zh: 'U SPORTS / 加拿大西部高校联盟' },
    sportOrEventType: { en: 'Collegiate Varsity Athletics', zh: '大学高水平竞技体育' },
    editorialFocus: {
      en: 'Comprehensive collegiate photojournalism and mini-documentary coverage across seven core UBC Thunderbirds varsity programs.',
      zh: '围绕 UBC 雷鸟校队七大核心项目开展校园体育新闻摄影与纪实短片报道。',
    },
    subPrograms: [
      { en: 'Men’s Soccer', zh: '男子足球' },
      { en: 'Women’s Soccer', zh: '女子足球' },
      { en: 'Men’s Basketball', zh: '男子篮球' },
      { en: 'Women’s Basketball', zh: '女子篮球' },
      { en: 'Men’s Volleyball', zh: '男子排球' },
      { en: 'Women’s Volleyball', zh: '女子排球' },
      { en: 'Canadian Football', zh: '加拿大式橄榄球' },
    ],
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },

  // 04 — School Sports
  {
    id: 'vssaa',
    tier: 'school',
    name: { en: 'VSSAA', zh: 'VSSAA 温哥华中学体育协会' },
    leagueOrCategory: { en: 'Vancouver Secondary Schools Athletic Association', zh: '温哥华公立中学体育联盟' },
    sportOrEventType: { en: 'Secondary School Athletics', zh: '中学联赛与锦标赛' },
    editorialFocus: {
      en: 'City championships, playoff fixtures, and student-athlete portraits across Vancouver secondary schools.',
      zh: '记录温哥华各中学城市锦标赛、季后赛关键场次与青年运动员群像。',
    },
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'bc-school-sports',
    tier: 'school',
    name: { en: 'BC School Sports', zh: 'BC School Sports 省中学体育赛事' },
    leagueOrCategory: { en: 'Provincial High School Championships', zh: 'BC 省中学锦标赛体系' },
    sportOrEventType: { en: 'Provincial Youth Sports', zh: '省级青少年体育赛事' },
    editorialFocus: {
      en: 'Provincial tournament photography and multi-day feature dispatches across Lower Mainland host venues.',
      zh: '低陆平原承办之 BC 省中学省级锦标赛多日跟踪拍摄与专题报道。',
    },
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'point-grey-hounds',
    tier: 'school',
    name: { en: 'Point Grey Hounds', zh: 'Point Grey Hounds 校队赛事' },
    leagueOrCategory: { en: 'Independent Local School Sports Coverage', zh: '独立报道 · 社区中学体育' },
    sportOrEventType: { en: 'Secondary School Athletics', zh: '中学竞技体育' },
    editorialFocus: {
      en: 'Independent visual coverage of local Hounds fixtures, maintaining clear editorial independence from Point Grey Secondary School.',
      zh: '以独立视觉媒体视角报道本土中学赛事，同时明确保持与 Point Grey 中学校方的机构独立性。',
    },
    status: 'planned',
    priorMemberWork: true,
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'invitational-tournaments',
    tier: 'school',
    name: { en: 'Selected Invitational Tournaments', zh: '精选中学邀请赛' },
    leagueOrCategory: { en: 'Regional Youth Tournaments', zh: '大温地区精选邀请赛' },
    sportOrEventType: { en: 'Multi-Sport Youth Competition', zh: '多项目青少年邀请赛' },
    editorialFocus: {
      en: 'Targeted coverage of major regional high-school invitationals in basketball, volleyball, soccer, and track.',
      zh: '精选覆盖大温地区具有代表性的篮球、排球、足球与田径中学邀请赛。',
    },
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },

  // 05 — Youth Events
  {
    id: 'mun-conferences',
    tier: 'youth-events',
    name: { en: 'Model United Nations Conferences', zh: '大型模拟联合国大会（MUN）' },
    leagueOrCategory: { en: 'Youth Diplomacy & Debate', zh: '青年外交与辩论峰会' },
    sportOrEventType: { en: 'Major Youth Conferences', zh: '大型青年会议报道' },
    editorialFocus: {
      en: 'Committee floor photojournalism, keynote sessions, delegate portraits, and documentary recap films across Vancouver’s major student MUN conferences.',
      zh: '深入温哥华核心学生模联大会会场，记录委员会辩论、开幕主旨演讲与青年代表纪实肖像。',
    },
    subPrograms: [
      { en: 'VMUN (Vancouver Model United Nations)', zh: 'VMUN 温哥华模拟联合国' },
      { en: 'CAHSMUN (Canadian High Schools MUN)', zh: 'CAHSMUN 加拿大高中模联' },
      { en: 'CAIMUN (Canadian International MUN)', zh: 'CAIMUN 加拿大国际模联' },
      { en: 'YVRMUN (Youth Vancouver Regional MUN)', zh: 'YVRMUN 温哥华青年区域模联' },
    ],
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'business-competitions',
    tier: 'youth-events',
    name: { en: 'Youth Business Competitions', zh: '大型青年商业案例竞赛' },
    leagueOrCategory: { en: 'Youth Entrepreneurship & Case Competitions', zh: '青年商科与创业竞赛' },
    sportOrEventType: { en: 'Major Youth Competitions', zh: '大型青年竞赛报道' },
    editorialFocus: {
      en: 'Pitch room documentary stills, judging panels, team collaboration, and event highlight filmmaking.',
      zh: '记录路演答辩现场、评委互动、团队协作过程及赛后高光纪实短片。',
    },
    subPrograms: [
      { en: 'Prosper', zh: 'Prosper 商业案例竞赛' },
      { en: 'Momentum', zh: 'Momentum 青年商赛' },
      { en: 'DECA', zh: 'DECA 国际商业竞赛' },
    ],
    status: 'planned',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },

  // 06 — Occasional Coverage (explicitly secondary, NOT core homepage business)
  {
    id: 'occ-community-rugby',
    tier: 'occasional',
    name: { en: 'Community Rugby', zh: '社区英式橄榄球' },
    leagueOrCategory: { en: 'Occasional Coverage', zh: '不定期补充报道' },
    sportOrEventType: { en: 'Community Club Sport', zh: '社区俱乐部体育' },
    editorialFocus: {
      en: 'Selective weekend documentary assignments supporting grassroots rugby clubs across Vancouver.',
      zh: '视档期不定期记录大温社区草根英式橄榄球俱乐部赛事。',
    },
    status: 'planned',
  },
  {
    id: 'occ-education-leadership',
    tier: 'occasional',
    name: { en: 'Education and Leadership', zh: '教育与青年领导力论坛' },
    leagueOrCategory: { en: 'Occasional Coverage', zh: '不定期补充报道' },
    sportOrEventType: { en: 'Forums & Youth Panels', zh: '青年论坛与公共议题' },
    editorialFocus: {
      en: 'Occasional editorial documentation of student-led forums, civic panels, and educational showcases.',
      zh: '不定期记录青年教育论坛、公共讨论会与学生领导力活动。',
    },
    status: 'planned',
  },
  {
    id: 'occ-student-achievements',
    tier: 'occasional',
    name: { en: 'Student Achievements', zh: '青年学生成就专题' },
    leagueOrCategory: { en: 'Occasional Coverage', zh: '不定期补充报道' },
    sportOrEventType: { en: 'Editorial Profiles', zh: '人物视觉专访' },
    editorialFocus: {
      en: 'Selective portrait and documentary features recognizing notable student initiatives in Metro Vancouver.',
      zh: '不定期策划大温哥华青年与学生突出实践项目的人物视觉专访。',
    },
    status: 'planned',
  },
  {
    id: 'occ-arts-culture',
    tier: 'occasional',
    name: { en: 'Arts and Culture', zh: '艺术、建筑与文化纪实' },
    leagueOrCategory: { en: 'Occasional Coverage', zh: '不定期补充报道' },
    sportOrEventType: { en: 'Cultural & Documentary Stills', zh: '文化与城市纪实' },
    editorialFocus: {
      en: 'Occasional cultural performances, exhibitions, and Vancouver urban architectural essays.',
      zh: '不定期记录本地文化演出、艺术展览及温哥华城市建筑随笔。',
    },
    status: 'planned',
  },
  {
    id: 'occ-stem-competitions',
    tier: 'occasional',
    name: { en: 'STEM Competitions', zh: 'STEM 科技创新竞赛' },
    leagueOrCategory: { en: 'Occasional Coverage', zh: '不定期补充报道' },
    sportOrEventType: { en: 'Robotics, Science & Engineering', zh: '机器人与工程科创赛事' },
    editorialFocus: {
      en: 'Occasional visual documentation of regional robotics, hackathon, and science fair showcases.',
      zh: '不定期记录地区青少年机器人大赛、黑客松及科学工程展示。',
    },
    status: 'planned',
  },
  {
    id: 'occ-community-events',
    tier: 'occasional',
    name: { en: 'Community Events', zh: '社区公共活动' },
    leagueOrCategory: { en: 'Occasional Coverage', zh: '不定期补充报道' },
    sportOrEventType: { en: 'Civic & Cultural Gatherings', zh: '社区公益与公共活动' },
    editorialFocus: {
      en: 'Selective non-profit visual support for local Metro Vancouver civic and youth community gatherings.',
      zh: '视团队档期为大温本地公益与青年社区活动提供不定期视觉记录支持。',
    },
    status: 'planned',
  },
];

export interface DepartmentRecord {
  id: DepartmentId;
  code: string;
  name: BilingualText;
  leadName: string | null;
  leadTitle: BilingualText;
  isExecutiveManaged: boolean;
  mandate: BilingualText;
  responsibilities: BilingualText[];
}

export const GOVERNANCE_OVERSIGHT = {
  boardTitle: { en: 'Board of Directors', zh: '理事会（Board of Directors）' },
  boardStatus: {
    en: 'Governance Framework in Formation — Preparing BC Non-Profit Society Registration',
    zh: '治理架构筹建中 — 配合 BC 省非营利组织注册推进',
  },
  boardMandate: {
    en: 'Provides institutional governance oversight, safeguards PGPA’s non-profit mission, reviews annual policy ratification (editorial independence, youth safeguarding, financial stewardship), and approves executive accountability standards without interfering in day-to-day newsroom editorial decisions.',
    zh: '承担协会最高治理与监督职责，守护 PGPA 的非营利使命，审议年度核心制度（编辑独立性、未成年人保护、财务合规与问责标准），同时严格遵循“治理与采编分离”原则，不干预新闻室日常独立编辑判断。',
  },
  executiveLead: {
    name: 'Aaron Peng',
    initials: 'AP',
    titles: {
      en: 'Founder & President · Editor-in-Chief',
      zh: '创始人兼主席 · 总编辑',
    },
    email: 'jageraaron711@gmail.com',
    directDepartments: {
      en: 'Directly oversees Editorial Department, Photography Department, and Media Relations',
      zh: '直接分管：编辑部、摄影部与媒体关系部',
    },
    bio: {
      en: 'Vancouver youth visual journalist leading PGPA’s institutional strategy, editorial standards, sideline sports photography direction, and formal media relations with regional sports organizations and event hosts.',
      zh: '温哥华青年视觉新闻创作者，全面负责 PGPA 机构战略、采编标准体系建设、体育新闻摄影方向以及面向大温体育机构与大型活动主办方的官方媒体联络。',
    },
  },
};

export const DEPARTMENTS_DATA: DepartmentRecord[] = [
  {
    id: 'editorial',
    code: 'DEPT 01',
    name: { en: 'Editorial Department', zh: '编辑部（Editorial Department）' },
    leadName: 'Aaron Peng',
    leadTitle: { en: 'Directly Managed by Editor-in-Chief', zh: '由总编辑直接分管' },
    isExecutiveManaged: true,
    mandate: {
      en: 'Upholds journalistic rigor, news planning, interview ethics, and publication review across Visual Newsroom dispatches.',
      zh: '负责新闻报道策划、采访规范、稿件审校与视觉新闻室发布质量把关。',
    },
    responsibilities: [
      { en: 'News Reporting', zh: '新闻报道' },
      { en: 'Journalism', zh: '深度新闻采写' },
      { en: 'Interviews', zh: '人物与赛后采访' },
      { en: 'Editorial Planning', zh: '选题与排期策划' },
      { en: 'Article Editing', zh: '文稿编辑审校' },
      { en: 'Publication Review', zh: '终审发布把关' },
    ],
  },
  {
    id: 'photography',
    code: 'DEPT 02',
    name: { en: 'Photography Department', zh: '摄影部（Photography Department）' },
    leadName: 'Aaron Peng',
    leadTitle: { en: 'Directly Managed by Editor-in-Chief', zh: '由总编辑直接分管' },
    isExecutiveManaged: true,
    mandate: {
      en: 'Directs matchday and event photography operations, visual editing discipline, photographer assignments, and image quality control.',
      zh: '统筹体育与活动现场摄影、后期纪实调色规范、摄影师任务指派与成片质量控制。',
    },
    responsibilities: [
      { en: 'Sports Photography', zh: '体育新闻摄影' },
      { en: 'Event Photography', zh: '大型青年活动摄影' },
      { en: 'Photo Editing', zh: '图片编辑与规范后期' },
      { en: 'Photographer Assignments', zh: '摄影师出勤指派' },
      { en: 'Photography Quality Control', zh: '影像画质与纪实标准品控' },
    ],
  },
  {
    id: 'media-relations',
    code: 'DEPT 03',
    name: { en: 'Media Relations', zh: '媒体关系部（Media Relations）' },
    leadName: 'Aaron Peng',
    leadTitle: { en: 'Directly Managed by Founder & President', zh: '由创始人兼主席直接分管' },
    isExecutiveManaged: true,
    mandate: {
      en: 'Manages official league communications, credential applications, media partnerships, public relations, and institutional social channels.',
      zh: '负责赛事媒体证申请、体育组织公关沟通、机构媒体合作、对外公共关系与官方社媒运营。',
    },
    responsibilities: [
      { en: 'Media Accreditation', zh: '官方媒体资质认证' },
      { en: 'Season Media Credentials', zh: '赛季媒体证申请协调' },
      { en: 'Single Match Credentials', zh: '单场赛事采访证对接' },
      { en: 'Sports Organization Communications', zh: '体育俱乐部与联赛公关联络' },
      { en: 'Media Partnerships', zh: '机构媒体合作' },
      { en: 'Public Relations', zh: '对外公共关系' },
      { en: 'Social Media Operations', zh: '官方社交媒体运营' },
    ],
  },
  {
    id: 'film-production',
    code: 'DEPT 04',
    name: { en: 'Film & Production', zh: '影视制作部（Film & Production）' },
    leadName: null,
    leadTitle: { en: 'Department Head — Pending Confirmation', zh: '部门负责人 — 待确认任命' },
    isExecutiveManaged: false,
    mandate: {
      en: 'Produces sports mini-documentaries, matchday visual recaps, cinematography packages, and post-production edits.',
      zh: '负责体育与青年题材纪录短片、电影感现场摄制与专业后期剪辑包装。',
    },
    responsibilities: [
      { en: 'Filmmaking', zh: '短片策划与导演制作' },
      { en: 'Cinematography', zh: '影视摄影与运镜设计' },
      { en: 'Documentaries', zh: '纪实短片与专题纪录片' },
      { en: 'Video Editing', zh: '后期剪辑、声音与调色' },
    ],
  },
  {
    id: 'youth-development',
    code: 'DEPT 05',
    name: { en: 'Youth Development', zh: '青年发展部（Youth Development）' },
    leadName: null,
    leadTitle: { en: 'Department Head — Pending Confirmation', zh: '部门负责人 — 待确认任命' },
    isExecutiveManaged: false,
    mandate: {
      en: 'Coordinates member onboarding, PGPA Academy workshops, peer mentorship, and safe youth participation pathways.',
      zh: '统筹青年成员招募、PGPA Academy 摄影教育课堂、导师结对指导与青年实践项目。',
    },
    responsibilities: [
      { en: 'Recruitment', zh: '青年成员招募与迎新' },
      { en: 'Photography Education', zh: '摄影与新闻基础教育' },
      { en: 'Mentorship', zh: '一对一与小组实践指导' },
      { en: 'Youth Programs', zh: '青年公益影像项目' },
    ],
  },
  {
    id: 'technology-design',
    code: 'DEPT 06',
    name: { en: 'Technology & Design', zh: '技术与设计部（Technology & Design）' },
    leadName: null,
    leadTitle: { en: 'Department Head — Pending Confirmation', zh: '部门负责人 — 待确认任命' },
    isExecutiveManaged: false,
    mandate: {
      en: 'Maintains PGPA’s dual-website architecture, institutional brand identity, editorial graphics, and digital publishing infrastructure.',
      zh: '维护 PGPA 官方网站与视觉新闻室双站架构、品牌视觉识别、编辑平面设计与数字媒体系统。',
    },
    responsibilities: [
      { en: 'Website Development', zh: '官方网站与前端开发维护' },
      { en: 'Graphic Design', zh: '新闻图表与视觉平面设计' },
      { en: 'Branding', zh: '机构品牌规范与视觉系统' },
      { en: 'Digital Media', zh: '数字发布与资产管理优化' },
    ],
  },
];

export const EQUIPMENT_CATEGORIES: {
  id: EquipmentCategoryId;
  label: BilingualText;
}[] = [
  { id: 'camera-bodies', label: { en: 'Camera Bodies', zh: '相机机身' } },
  { id: 'lenses', label: { en: 'Lenses', zh: '专业镜头' } },
  { id: 'cinema-cameras', label: { en: 'Cinema Cameras', zh: '电影摄影机' } },
  { id: 'action-cameras', label: { en: 'Action Cameras', zh: '运动相机' } },
  { id: 'stabilization', label: { en: 'Stabilization', zh: '稳定器与航拍' } },
  { id: 'audio', label: { en: 'Audio', zh: '专业音频' } },
  { id: 'lighting', label: { en: 'Lighting', zh: '影视灯光' } },
  { id: 'accessories', label: { en: 'Production Accessories', zh: '制作配件' } },
  { id: 'post-production', label: { en: 'Computing & Post-production', zh: '后期与算力工作流' } },
];

export const EQUIPMENT_OWNERSHIP_LABELS: Record<EquipmentOwnershipStatus, BilingualText> = {
  'association-owned': { en: 'Association-Owned', zh: '协会自有资产' },
  'member-owned': { en: 'Member-Owned Pool', zh: '成员自有共享' },
  'partner-access': { en: 'Rental / Partner-Access', zh: '租赁 / 合作渠道调用' },
  planned: { en: 'Planned Acquisition', zh: '计划采购扩充' },
};

/**
 * UPGRADED EQUIPMENT & PRODUCTION CAPABILITIES SHOWCASE
 * Preserves all 11 real photo-backed Sony & DJI systems with transparent ownership/access status,
 * and clearly distinguishes planned production capability expansions (never shown as currently owned).
 */
export const EQUIPMENT_SHOWCASE_ITEMS: EquipmentShowcaseItem[] = [
  {
    id: 'eq-a7r6',
    code: 'CAM-01',
    name: { en: 'Sony A7R VI (a7r6)', zh: 'Sony A7R VI 全画幅高像素机身' },
    brand: 'Sony',
    model: 'Alpha 7R VI',
    category: 'camera-bodies',
    imageUrl: '/assets/aistudio/a7r6_6ad335fa.webp',
    mountOrSystem: { en: 'Sony Alpha · Full-Frame E-Mount', zh: 'Sony Alpha · 全画幅 E 卡口' },
    specs: [
      { en: 'High-resolution full-frame sensor for crop-ready telephoto sports stills', zh: '高像素全画幅传感器，满足体育长焦裁切与大幅面编辑需求' },
      { en: 'Dual memory card slots & weather-sealed magnesium body', zh: '双卡槽实时备份与防尘防滴镁合金机身' },
    ],
    primaryUse: {
      en: 'Flagship stadium photojournalism, editorial portraits & high-detail event coverage',
      zh: '旗舰体育赛场新闻摄影、编辑人物肖像及高细节大型活动记录',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-a7m5',
    code: 'CAM-02',
    name: { en: 'Sony A7 V (a7m5)', zh: 'Sony A7 V 全画幅双修主力机身' },
    brand: 'Sony',
    model: 'Alpha 7 V',
    category: 'camera-bodies',
    imageUrl: '/assets/aistudio/a7m5_87cb962b.webp',
    mountOrSystem: { en: 'Sony Alpha · Full-Frame Hybrid', zh: 'Sony Alpha · 全画幅平面/视频双修' },
    specs: [
      { en: 'Fast AI subject-tracking autofocus for sideline sports & stage events', zh: '高速 AI 主体识别追焦，精准锁定赛场与舞台主体' },
      { en: '4K 10-bit 4:2:2 internal video recording for documentary workflows', zh: '4K 10-bit 4:2:2 机内视频录制，兼顾纪实短片制作' },
    ],
    primaryUse: {
      en: 'All-round matchday stills, youth event reporting & hybrid video coverage',
      zh: '全能比赛日平面报道、青年大会实拍与混合视频制作',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-a6700',
    code: 'CAM-03',
    name: { en: 'Sony A6700 (a6700)', zh: 'Sony A6700 APS-C 轻量化机身' },
    brand: 'Sony',
    model: 'Alpha 6700',
    category: 'camera-bodies',
    imageUrl: '/assets/aistudio/460123_72ee969d.webp',
    mountOrSystem: { en: 'Sony Alpha · APS-C (1.5× Reach)', zh: 'Sony Alpha · APS-C 画幅（1.5 倍等效增距）' },
    specs: [
      { en: '4K 60p/120p 10-bit video with 5-axis in-body stabilization', zh: '4K 60p/120p 10-bit 视频与机身五轴防抖' },
      { en: 'Compact body providing 1.5× effective telephoto reach on FE lenses', zh: '紧凑轻量机身，搭配 FE 长焦可实现 1.5 倍等效焦距延伸' },
    ],
    primaryUse: {
      en: 'Secondary sports body, B-cam documentary coverage & PGPA Academy training',
      zh: '赛场副机位、纪实 B 机位与 PGPA Academy 教学实践用机',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-200-600',
    code: 'OPT-01',
    name: { en: 'Sony FE 200–600mm F5.6–6.3 G OSS', zh: 'Sony FE 200–600mm F5.6–6.3 G OSS 超长焦' },
    brand: 'Sony',
    model: 'FE 200-600mm G OSS',
    category: 'lenses',
    imageUrl: '/assets/aistudio/200-600_34b42c14.webp',
    mountOrSystem: { en: 'Sony G Lens · Super-Telephoto Zoom', zh: 'Sony G 系列 · 超长焦变焦' },
    specs: [
      { en: 'Internal zoom mechanism maintaining consistent balance on monopod or handheld', zh: '内变焦光学结构，兼顾独脚架与手持重心稳定' },
      { en: '3-mode Optical SteadyShot & fast Direct Drive SSM tracking', zh: '三模式光学防抖与高速直驱超声波对焦马达' },
    ],
    primaryUse: {
      en: 'Full-pitch outdoor football, soccer, baseball & stadium sideline reach',
      zh: '大型露天橄榄球、足球、棒球及体育场远距离边线抓拍',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-100-400',
    code: 'OPT-02',
    name: { en: 'Sony FE 100–400mm F4.5–5.6 GM OSS', zh: 'Sony FE 100–400mm F4.5–5.6 GM OSS G大师长焦' },
    brand: 'Sony',
    model: 'FE 100-400mm GM OSS',
    category: 'lenses',
    imageUrl: '/assets/aistudio/images_9c41f908.jpeg',
    mountOrSystem: { en: 'Sony G Master · Telephoto Zoom', zh: 'Sony G Master · 旗舰长焦变焦' },
    specs: [
      { en: 'Dual linear + DDSSM actuators for rapid indoor and outdoor sports tracking', zh: '双线性 + DDSSM 马达，适配高速室内外体育追焦' },
      { en: 'Agile handheld balance suited for court, arena, and touchline mobility', zh: '出色手持机动性，适配球馆、场边与多机位快速移动' },
    ],
    primaryUse: {
      en: 'Indoor arena lacrosse, basketball, volleyball & agile touchline sports',
      zh: '室内长曲棍球、篮球、排球及高频移动边线报道',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-24-105',
    code: 'OPT-03',
    name: { en: 'Sony FE 24–105mm F4 G OSS', zh: 'Sony FE 24–105mm F4 G OSS 标准变焦' },
    brand: 'Sony',
    model: 'FE 24-105mm F4 G OSS',
    category: 'lenses',
    imageUrl: '/assets/aistudio/78666_original_local_1200x1050_v3_converted_d2961776.webp',
    mountOrSystem: { en: 'Sony G Lens · Editorial Standard Zoom', zh: 'Sony G 系列 · 新闻标准变焦' },
    specs: [
      { en: 'Constant F4 aperture with built-in OSS across wide-to-portrait focal lengths', zh: '恒定 F4 光圈与镜身光学防抖，覆盖广角至中长焦' },
      { en: 'Reliable single-lens documentary coverage for fast-moving event schedules', zh: '单镜应对快节奏会议、论坛与赛后采访场景' },
    ],
    primaryUse: {
      en: 'MUN conferences, business competitions, post-match interviews & documentary B-roll',
      zh: '模联大会、青年商赛、赛后专访与纪实空镜拍摄',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-14gm',
    code: 'OPT-04',
    name: { en: 'Sony FE 14mm F1.8 GM', zh: 'Sony FE 14mm F1.8 GM 超广角定焦' },
    brand: 'Sony',
    model: 'FE 14mm F1.8 GM',
    category: 'lenses',
    imageUrl: '/assets/aistudio/101633_original_local_1200x1050_v3_converted_d4696872.webp',
    mountOrSystem: { en: 'Sony G Master · Ultra-Wide Prime', zh: 'Sony G Master · 大光圈超广角定焦' },
    specs: [
      { en: 'Rectilinear ultra-wide perspective with corner-to-corner sharpness at F1.8', zh: '低畸变超广角光学素质与 F1.8 弱光通光表现' },
      { en: 'Compact 460g build ideal for gimbal establishing shots and packed venues', zh: '约 460g 轻量镜身，适配稳定器全景运镜与大型场馆大场景' },
    ],
    primaryUse: {
      en: 'Stadium architecture, auditorium scale, pre-game establishing frames & low-light cinema',
      zh: '体育场全景建筑、大型会场空间尺度与弱光影视定场镜头',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-mavic3pro',
    code: 'STAB-01',
    name: { en: 'DJI Mavic 3 Pro (Triple-Camera Aerial Kit)', zh: 'DJI Mavic 3 Pro 哈苏三摄航拍系统' },
    brand: 'DJI',
    model: 'Mavic 3 Pro',
    category: 'stabilization',
    imageUrl: '/assets/aistudio/d99bb612d093709739762b240dfc0709_ultra_2f1b19a3.png',
    mountOrSystem: { en: 'DJI Aerial Cinema · Hasselblad 4/3 CMOS', zh: 'DJI 影视航拍 · 哈苏 4/3 CMOS 三摄' },
    specs: [
      { en: '5.1K / 4K 120fps D-Log M triple-focal aerial system with DJI RC', zh: '5.1K / 4K 120fps D-Log M 三焦段航拍与带屏遥控器' },
      { en: 'Operated strictly under Transport Canada RPAS airspace regulations', zh: '严格遵循加拿大交通部（Transport Canada）空域与飞行法规作业' },
    ],
    primaryUse: {
      en: 'Approved outdoor venue establishing aerials and documentary transitions',
      zh: '合规户外场馆定场航拍与纪实短片转场空镜',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-rs4pro',
    code: 'STAB-02',
    name: { en: 'DJI RS 4 Pro (Carbon Fiber Cinema Gimbal)', zh: 'DJI RS 4 Pro 碳纤维三轴影视稳定器' },
    brand: 'DJI',
    model: 'RS 4 Pro',
    category: 'stabilization',
    imageUrl: '/assets/aistudio/b4a891ecf797c26ae9bc51d523ec166e_ultra_89032bc6.jpg',
    mountOrSystem: { en: 'DJI Pro Stabilization · 4.5 kg Payload', zh: 'DJI 专业稳定系统 · 4.5kg 负载' },
    specs: [
      { en: 'Carbon-fiber axis arms with automated locks and native vertical switch', zh: '碳纤维轴臂、自动轴锁与原生横竖拍切换' },
      { en: 'Balanced for full-frame Sony bodies paired with 24–105mm or 14mm GM', zh: '稳定承载索尼全画幅机身搭配 24–105mm 或 14mm 镜头' },
    ],
    primaryUse: {
      en: 'Smooth documentary tracking shots, athlete arrival reels & event film production',
      zh: '纪实短片平稳跟拍、赛前入场运镜与大型活动影视制作',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-action6',
    code: 'ACT-01',
    name: { en: 'DJI Osmo Action 6', zh: 'DJI Osmo Action 6 运动相机' },
    brand: 'DJI',
    model: 'Osmo Action 6',
    category: 'action-cameras',
    imageUrl: '/assets/aistudio/299d14e8de283dfbdd3cd6d3b940589c_retina_small_0f94e48e.png',
    mountOrSystem: { en: 'DJI Action · 1/1.1" Sensor · F2.0–4.0', zh: 'DJI 运动相机 · 1/1.1" 大底可变光圈' },
    specs: [
      { en: 'Variable aperture 1/1.1" sensor with 155° ultra-wide POV & HorizonSteady', zh: '1/1.1 英寸传感器可变光圈、155° 超广角与地平线增稳' },
      { en: 'Weatherproof magnetic quick-release mounting for rain-soaked sidelines', zh: '防水耐候磁吸快拆结构，适应温哥华雨天户外机位' },
    ],
    primaryUse: {
      en: 'Behind-the-scenes production POV, weatherproof sideline angles & multi-cam cutaways',
      zh: '幕后制作第一视角、雨天耐候边线机位与多机位补充画面',
    },
    ownershipStatus: 'member-owned',
  },
  {
    id: 'eq-action5pro',
    code: 'ACT-02',
    name: { en: 'DJI Osmo Action 5 Pro', zh: 'DJI Osmo Action 5 Pro 运动相机' },
    brand: 'DJI',
    model: 'Osmo Action 5 Pro',
    category: 'action-cameras',
    imageUrl: '/assets/aistudio/2c29c4b263a51aa0e65eb26c950047f8_ultra_383c91c8.jpg',
    mountOrSystem: { en: 'DJI Action · 1/1.3" Sensor · 10-bit D-Log M', zh: 'DJI 运动相机 · 1/1.3" 高动态传感器' },
    specs: [
      { en: 'High-dynamic-range 1/1.3" sensor with dual OLED touchscreens', zh: '高动态范围传感器与前后双 OLED 高亮触控屏' },
      { en: '4K high-frame-rate capture with 360° HorizonSteady stabilization', zh: '4K 高帧率录制与 360° 地平线增稳' },
    ],
    primaryUse: {
      en: 'Dual-angle BTS reels, low-light venue cutaways & outdoor youth event documentaries',
      zh: '双机位幕后花絮、暗光场馆补充镜头与户外青年活动短片',
    },
    ownershipStatus: 'member-owned',
  },
  // Transparently marked Planned Acquisitions / Capability Roadmap (never claimed as currently owned)
  {
    id: 'eq-planned-cinema',
    code: 'ROAD-01',
    name: { en: 'Sony Cinema Line Body (FX3 / FX30 Class)', zh: 'Sony Cinema Line 电影机身（FX3 / FX30 级别）' },
    brand: 'Sony',
    model: 'Cinema Line Roadmap',
    category: 'cinema-cameras',
    mountOrSystem: { en: 'Sony Cinema Line · Planned Documentary Expansion', zh: 'Sony Cinema Line · 计划扩充' },
    specs: [
      { en: 'Dedicated XLR top-handle cinema workflow for long-form sports documentaries', zh: '面向长篇体育纪录片与深度专访的电影机 XLR 音频与散热系统' },
      { en: 'Not currently in inventory — targeted for future association funding cycle', zh: '当前尚未购置，列为未来非营利资助与筹资周期采购目标' },
    ],
    primaryUse: {
      en: 'Planned upgrade for dedicated long-form interviews and documentary film production',
      zh: '未来深度专访与长片纪实制作专用电影机位规划',
    },
    ownershipStatus: 'planned',
  },
  {
    id: 'eq-planned-audio',
    code: 'ROAD-02',
    name: { en: 'Dual-Channel Wireless Lav & Shotgun Field Audio Kit', zh: '双通道无线领夹与枪式同期声收音套件' },
    brand: 'Field Audio',
    model: 'Interview & Sideline Audio Kit',
    category: 'audio',
    mountOrSystem: { en: '32-bit Float Field Recording · Planned / Partner Access', zh: '32-bit 浮点收音 · 计划扩充 / 按需调用' },
    specs: [
      { en: '32-bit float backup recording for post-match mixed-zone interviews', zh: '支持赛后混采区高声压环境的 32-bit 浮点防爆音备份录制' },
      { en: 'Wind-shielded directional shotgun microphone for stadium ambient acoustics', zh: '配备防风毛衣的强指向枪式麦，纯净捕捉赛场与会场环境声' },
    ],
    primaryUse: {
      en: 'Athlete interviews, youth conference keynotes & documentary narration',
      zh: '运动员赛后采访、青年峰会主旨演讲与纪录片同期声采集',
    },
    ownershipStatus: 'partner-access',
  },
  {
    id: 'eq-planned-lighting',
    code: 'ROAD-03',
    name: { en: 'Bi-Color Portable LED Interview Lighting Kit', zh: '便携式双色温影视专访灯光套件' },
    brand: 'Studio Lighting',
    model: 'Portable Bi-Color COB LED',
    category: 'lighting',
    mountOrSystem: { en: 'Battery-Powered Location Lighting · Planned', zh: '电池供电外景布光 · 计划扩充' },
    specs: [
      { en: 'High-CRI bi-color key light with compact softbox for indoor editorial portraits', zh: '高显色指数双色温主灯与便携柔光箱，适配室内编辑肖像与采访' },
      { en: 'Not currently association-owned — sourced via partner rental when required', zh: '当前非协会自有资产，必要时通过本地租赁渠道按需调用' },
    ],
    primaryUse: {
      en: 'Seated interviews, athlete portrait sessions & indoor youth event studios',
      zh: '人物深度专访、运动员肖像棚拍及室内青年活动布光',
    },
    ownershipStatus: 'planned',
  },
  {
    id: 'eq-planned-accessories',
    code: 'ROAD-04',
    name: { en: 'Sideline Monopod, Rain Covers & High-Speed Media Kit', zh: '赛场独脚架、全天候防雨罩与高速存储套件' },
    brand: 'Field Support',
    model: 'All-Weather Sideline Kit',
    category: 'accessories',
    mountOrSystem: { en: 'Pacific Northwest All-Weather Support', zh: '太平洋西北全天候外拍保障' },
    specs: [
      { en: 'Carbon-fiber monopod support for extended 200–600mm stadium assignments', zh: '碳纤维独脚架支撑，适配 200–600mm 长时间赛场边线拍摄' },
      { en: 'Weather-sealed rain sleeves for Vancouver autumn/winter outdoor sports', zh: '专为温哥华秋冬雨战配置的相机与长焦防雨保护套' },
    ],
    primaryUse: {
      en: 'Rainy outdoor football/soccer sidelines and rapid dual-card field offload',
      zh: '温哥华户外雨战边线作业与现场双卡高速备份',
    },
    ownershipStatus: 'partner-access',
  },
  {
    id: 'eq-post-workflow',
    code: 'POST-01',
    name: { en: 'Editorial Culling, IPTC Archival & 4K Grading Workflow', zh: '新闻选片、IPTC 归档与 4K 影视后期工作流' },
    brand: 'PGPA Post Desk',
    model: 'Editorial & Finishing Pipeline',
    category: 'post-production',
    mountOrSystem: { en: 'Non-Destructive RAW & 10-bit 4K Pipeline', zh: '无损 RAW 平面与 10-bit 4K 影视后期体系' },
    specs: [
      { en: 'Calibrated color workflow adhering strictly to zero generative-AI news ethics', zh: '校准色彩后期流程，严格遵守新闻摄影零 AI 篡改与真实性规范' },
      { en: 'Structured IPTC metadata captioning & dual-backup RAW archival storage', zh: '标准化 IPTC 新闻图注写入与双副本原始 RAW 归档体系' },
    ],
    primaryUse: {
      en: 'Rapid post-match photo desk delivery to Visual Newsroom and documentary finishing',
      zh: '赛后快速向视觉新闻室交付成片及纪实短片成片精修',
    },
    ownershipStatus: 'member-owned',
  },
];

export const ACTIVITY_CATEGORY_LABELS: Record<ActivityCategoryId, BilingualText> = {
  workshops: { en: 'Photography Workshops', zh: '摄影与新闻工作坊' },
  outings: { en: 'Member Photography Outings', zh: '成员外拍实践' },
  'sports-assignments': { en: 'Sports Photography Assignments', zh: '体育赛事拍摄任务' },
  'film-production': { en: 'Film Production Projects', zh: '影视制作项目' },
  exhibitions: { en: 'Exhibitions', zh: '线下影像展览' },
  'youth-projects': { en: 'Youth Media Projects', zh: '青年视觉媒体项目' },
  meetings: { en: 'Association Meetings', zh: '协会全体与编辑部会议' },
};

export const INSTITUTIONAL_ACTIVITIES: InstitutionalActivity[] = [
  {
    id: 'act-sideline-workshop',
    status: 'upcoming',
    category: 'workshops',
    title: {
      en: 'Sideline Autofocus, Weather Protection & Editorial Culling Workshop',
      zh: '赛场追焦设置、雨战防护与新闻选片工作坊',
    },
    date: '2027-01-18 · 14:00 PST',
    location: { en: 'West Side / Point Grey, Vancouver', zh: '温哥华西区 · Point Grey' },
    description: {
      en: 'Hands-on training covering fast-shutter exposure choices for Vancouver outdoor sports, rain-sleeve setup, and newsroom IPTC captioning standards.',
      zh: '由编辑部主导的实操工作坊，涵盖温哥华户外雨战高速快门设定、防雨罩架设及视觉新闻室 IPTC 图注规范。',
    },
    coverImage: '/src/assets/images/sports_soccer_floodlights_1795623669111.jpg',
    organizer: { en: 'PGPA Photography Department & Youth Development', zh: 'PGPA 摄影部与青年发展部' },
    registrationStatus: { en: 'Open — Email RSVP Required', zh: '开放报名 — 须邮件预约确认' },
    participationRequirements: {
      en: 'Open to youth photographers and prospective members; any interchangeable-lens camera helpful, auditing welcome.',
      zh: '面向大温青年摄影师及意向成员开放，自带可换镜头相机为佳，亦欢迎旁听学习。',
    },
  },
  {
    id: 'act-youth-event-briefing',
    status: 'upcoming',
    category: 'youth-projects',
    title: {
      en: 'Youth Conference Coverage Briefing — MUN & Business Competitions',
      zh: '大型青年会议拍摄筹备会——模联大会与青年商赛',
    },
    date: '2027-02-07 · 15:30 PST',
    location: { en: 'Vancouver (Location Confirmed Upon RSVP)', zh: '温哥华（具体场地报名确认后通知）' },
    description: {
      en: 'Editorial planning session preparing PGPA photographers and reporters for upcoming regional Model UN conferences and youth business competitions.',
      zh: '面向即将到来的大温模拟联合国大会及青年商业竞赛，开展报道选题策划、会场拍摄礼仪与多机位分工筹备。',
    },
    organizer: { en: 'PGPA Editorial Department', zh: 'PGPA 编辑部' },
    registrationStatus: { en: 'Open to Members & Applicants', zh: '面向协会成员与申请人开放' },
    participationRequirements: {
      en: 'Recommended for members interested in Youth Events journalism, event photography, or recap filmmaking.',
      zh: '推荐计划参与大型青年赛事新闻报道、活动摄影或短片制作的成员参加。',
    },
  },
  {
    id: 'act-waterfront-outing',
    status: 'upcoming',
    category: 'outings',
    title: {
      en: 'Winter Coastal Light — Member Documentary Outing',
      zh: '冬日海岸光影——协会成员纪实外拍',
    },
    date: '2026-12-14 · 07:30 PST',
    location: { en: 'Coal Harbour → Gastown, Vancouver', zh: '温哥华 · 煤港至煤气镇' },
    description: {
      en: 'Peer-led documentary walk focused on coastal diffusion, framing discipline, and visual sequencing skills applicable to editorial assignments.',
      zh: '面向成员开放的清晨纪实外拍，训练阴雨海岸光线掌控、构图克制感与新闻组照叙事节奏。',
    },
    coverImage: '/src/assets/images/urban_vancouver_harbour_1795623671372.jpg',
    organizer: { en: 'PGPA Photography Department', zh: 'PGPA 摄影部' },
    registrationStatus: { en: 'Open — Email RSVP', zh: '开放报名 — 邮件登记' },
    participationRequirements: {
      en: 'Open to youth photographers in Metro Vancouver; minor participants require guardian awareness.',
      zh: '面向大温青年创作者开放；未成年参与者须获得家长或监护人知情同意。',
    },
  },
  {
    id: 'act-bc-place-assignment',
    status: 'completed',
    category: 'sports-assignments',
    title: {
      en: 'BC Lions vs. Ottawa Redblacks — Sideline Photojournalism Assignment',
      zh: 'BC Lions 对阵 Ottawa Redblacks — 赛场边线新闻摄影任务',
    },
    date: '2026-10-09',
    location: { en: 'BC Place, Downtown Vancouver', zh: '温哥华市中心 · BC Place 体育场' },
    description: {
      en: 'Sideline super-telephoto coverage documenting CFL matchday action and on-field celebration moments in downtown Vancouver.',
      zh: '完成温哥华市中心 BC Place 体育场边线超长焦实拍，记录 CFL 赛场关键对抗与球队庆祝瞬间。',
    },
    coverImage: '/assets/aistudio/DSC04002_83e1b42e.jpg',
    organizer: { en: 'PGPA Editorial & Photography Desk', zh: 'PGPA 编辑与摄影部' },
    registrationStatus: { en: 'Completed', zh: '已完成' },
    participationRequirements: {
      en: 'Assigned credentialed sports photographer (Aaron Peng).',
      zh: '由指派体育摄影师（Aaron Peng）执行。',
    },
    storySlug: 'bc-lions-vs-redblacks-bc-place',
    newsroomUrl: 'https://pgpavisualnewsroom.netlify.app/',
  },
  {
    id: 'act-autumn-monograph',
    status: 'completed',
    category: 'outings',
    title: {
      en: 'Marine Inversion Over Burrard Inlet — Documentary Field Session',
      zh: '布勒内湾晨雾——深秋纪实外拍实践',
    },
    date: '2026-11-02',
    location: { en: 'Coal Harbour & Burrard Inlet, Vancouver', zh: '温哥华 · 煤港与布勒内湾' },
    description: {
      en: 'Completed early-morning coastal field session documenting atmospheric inversion and editorial framing discipline.',
      zh: '完成清晨海岸平流雾实拍实践，并整理形成纪实影像归档。',
    },
    coverImage: '/src/assets/images/urban_vancouver_harbour_1795623671372.jpg',
    organizer: { en: 'PGPA Photography Department', zh: 'PGPA 摄影部' },
    registrationStatus: { en: 'Completed', zh: '已完成' },
    participationRequirements: {
      en: 'Archived documentary outing.',
      zh: '已完成并归档。',
    },
    storySlug: 'burrard-inlet-marine-fog',
  },
];

export interface AcademyTrack {
  id: string;
  code: string;
  title: BilingualText;
  status: 'active-workshop' | 'planned' | 'coming-soon';
  summary: BilingualText;
  linkedModuleId?: string;
}

export const ACADEMY_TRAINING_TRACKS: AcademyTrack[] = [
  {
    id: 'tr-fundamentals',
    code: '01',
    title: { en: 'Photography Fundamentals', zh: '摄影基础与光学原理' },
    status: 'active-workshop',
    summary: {
      en: 'Manual exposure mastery, autofocus discipline, natural light reading, and intentional composition for emerging youth photographers.',
      zh: '面向新手青年创作者的手动曝光控制、对焦逻辑、自然光观察与克制构图训练。',
    },
    linkedModuleId: 'mod-03',
  },
  {
    id: 'tr-sports',
    code: '02',
    title: { en: 'Sports Photography', zh: '体育新闻摄影实战' },
    status: 'active-workshop',
    summary: {
      en: 'Play anticipation, telephoto handling under floodlights, Pacific rain protection, and sideline framing for field and arena sports.',
      zh: '球场动作预判、夜场长焦曝光、温哥华雨战防护以及室内外体育边线构图规范。',
    },
    linkedModuleId: 'mod-01',
  },
  {
    id: 'tr-photojournalism',
    code: '03',
    title: { en: 'Photojournalism', zh: '新闻摄影与视觉叙事' },
    status: 'planned',
    summary: {
      en: 'Documentary ethics, zero-manipulation rules, IPTC captioning, visual sequencing, and newsroom editorial collaboration.',
      zh: '纪实新闻伦理、零篡改原则、IPTC 规范图注撰写、多图视觉叙事与新闻室协作流程。',
    },
  },
  {
    id: 'tr-film',
    code: '04',
    title: { en: 'Film Production', zh: '影视制作与纪实短片' },
    status: 'active-workshop',
    summary: {
      en: 'Observational documentary storytelling, gimbal stabilization, 24fps/60fps pacing, and clean field audio capture.',
      zh: '观察式纪实短片叙事、三轴稳定器运镜语言、帧率节奏把控与现场同期声采集。',
    },
    linkedModuleId: 'mod-02',
  },
  {
    id: 'tr-editing',
    code: '05',
    title: { en: 'Editing & Post-production', zh: '后期编辑与色彩工作流' },
    status: 'planned',
    summary: {
      en: 'Fast post-match photo culling, honest editorial color balance, non-linear video editing, and archival file management.',
      zh: '赛后极速选片、忠实还原色彩校正、非编剪辑结构与双备份素材归档习惯。',
    },
  },
  {
    id: 'tr-accreditation',
    code: '06',
    title: { en: 'Media Accreditation', zh: '媒体资质与场馆合规礼仪' },
    status: 'coming-soon',
    summary: {
      en: 'Understanding single-match and seasonal credential rules, venue media zones, broadcast embargoes, and league communications etiquette.',
      zh: '系统讲解单场与赛季媒体证申请规范、场馆媒体区边界、转播禁发窗口及联赛公关沟通礼仪。',
    },
  },
  {
    id: 'tr-practice',
    code: '07',
    title: { en: 'Professional Practice', zh: '职业素养与版权实务' },
    status: 'planned',
    summary: {
      en: 'Copyright rights awareness, youth safeguarding on assignment, respectful subject consent, and professional newsroom reliability.',
      zh: '影像版权合规意识、未成年人外拍安全规范、被摄者知情尊重与可靠的新闻职业守则。',
    },
  },
  {
    id: 'tr-mentorship',
    code: '08',
    title: { en: 'Mentorship', zh: '青年导师结对与一线带教' },
    status: 'coming-soon',
    summary: {
      en: 'Guided portfolio critiques and shadow-to-lead pathways pairing newer youth creators with experienced PGPA editors and photographers.',
      zh: '通过作品集一对一复盘与实拍带教机制，帮助青年摄影与新闻新人稳步成长为独立出勤创作者。',
    },
  },
];

export interface RecruitmentRole {
  id: string;
  title: BilingualText;
  departmentId: DepartmentId;
  summary: BilingualText;
}

export const RECRUITMENT_ROLES: RecruitmentRole[] = [
  {
    id: 'journalist',
    title: { en: 'Journalist', zh: '新闻记者（Journalist）' },
    departmentId: 'editorial',
    summary: {
      en: 'Long-form sports features, youth event profiles, and investigative local reporting for Visual Newsroom.',
      zh: '负责体育深度特写、青年活动专题报道及视觉新闻室长篇新闻采写。',
    },
  },
  {
    id: 'reporter',
    title: { en: 'Reporter', zh: '现场记者（Reporter）' },
    departmentId: 'editorial',
    summary: {
      en: 'Matchday recaps, mixed-zone post-game interviews, and live conference reporting across Metro Vancouver.',
      zh: '负责比赛日赛报撰写、赛后混采区采访以及大温青年会议现场快讯记录。',
    },
  },
  {
    id: 'sports-photographer',
    title: { en: 'Sports Photographer', zh: '体育摄影师（Sports Photographer）' },
    departmentId: 'photography',
    summary: {
      en: 'Touchline, baseline, and arena sports stills capturing decisive athletic moments under editorial ethics.',
      zh: '深入足球、橄榄球、冰球、篮球及校园赛场边线，捕捉决定性体育瞬间。',
    },
  },
  {
    id: 'event-photographer',
    title: { en: 'Event Photographer', zh: '活动摄影师（Event Photographer）' },
    departmentId: 'photography',
    summary: {
      en: 'Editorial documentation of Model UN conferences, business competitions, and youth community initiatives.',
      zh: '记录大型模拟联合国大会、青年商赛及大温青年公共活动的现场视觉故事。',
    },
  },
  {
    id: 'photo-editor',
    title: { en: 'Photo Editor', zh: '图片编辑（Photo Editor）' },
    departmentId: 'photography',
    summary: {
      en: 'Selection, honest color calibration, IPTC metadata standards, and visual curation for galleries.',
      zh: '负责图集选片、纪实色彩校准、IPTC 新闻图注审核与视觉编排。',
    },
  },
  {
    id: 'videographer',
    title: { en: 'Videographer', zh: '影视摄像师（Videographer）' },
    departmentId: 'film-production',
    summary: {
      en: 'Gimbal, handheld, and multi-angle cinema capture for matchday documentaries and youth event films.',
      zh: '负责赛事纪录短片与青年活动高光影片的稳定器运镜及现场影视摄制。',
    },
  },
  {
    id: 'film-editor',
    title: { en: 'Film Editor', zh: '剪辑与后期师（Film Editor）' },
    departmentId: 'film-production',
    summary: {
      en: 'Narrative assembly, sound mixing, motion titles, and clean color grading for PGPA documentary pieces.',
      zh: '负责纪实短片叙事剪辑、声音混音、片头包装与影视级色彩精修。',
    },
  },
  {
    id: 'graphic-designer',
    title: { en: 'Graphic Designer', zh: '平面与视觉设计师（Graphic Designer）' },
    departmentId: 'technology-design',
    summary: {
      en: 'Institutional typography, matchday visual templates, media kit layouts, and social editorial graphics.',
      zh: '负责协会品牌视觉延伸、赛事视觉卡片、媒体手册排版与编辑图表设计。',
    },
  },
  {
    id: 'social-media-coordinator',
    title: { en: 'Social Media Coordinator', zh: '社媒运营专员（Social Media Coordinator）' },
    departmentId: 'media-relations',
    summary: {
      en: 'Bilingual editorial distribution across Instagram, RedNotes, and community channels linking back to Visual Newsroom.',
      zh: '统筹 Instagram、小红书等官方渠道的双语内容分发与视觉新闻室导流。',
    },
  },
  {
    id: 'web-developer',
    title: { en: 'Web Developer', zh: '网站开发工程师（Web Developer）' },
    departmentId: 'technology-design',
    summary: {
      en: 'Frontend performance, accessibility, bilingual tooling, and institutional web architecture maintenance.',
      zh: '参与协会官方网站与视觉新闻室前端性能、无障碍体验及双语架构开发维护。',
    },
  },
  {
    id: 'media-relations-coordinator',
    title: { en: 'Media Relations Coordinator', zh: '媒体关系专员（Media Relations Coordinator）' },
    departmentId: 'media-relations',
    summary: {
      en: 'Supporting credential correspondence, host venue coordination, and institutional outreach under executive oversight.',
      zh: '在管理层指导下协助赛事媒体证联络、主办方协调及外部媒体合作沟通。',
    },
  },
];

export interface InstitutionalPolicy {
  id: string;
  anchor: string;
  code: string;
  title: BilingualText;
  summary: BilingualText;
  clauses: {
    heading: BilingualText;
    body: BilingualText;
  }[];
}

export const INSTITUTIONAL_POLICIES: InstitutionalPolicy[] = [
  {
    id: 'editorial-standards',
    anchor: 'editorial-standards',
    code: 'POLICY 01',
    title: { en: 'Editorial Standards', zh: '编辑标准与新闻伦理规范' },
    summary: {
      en: 'Governs editorial independence, photojournalistic authenticity, attribution, and newsroom accountability across all PGPA publications.',
      zh: '规范 PGPA 全部报道与视觉作品的编辑独立性、纪实真实性、透明署名与问责机制。',
    },
    clauses: [
      {
        heading: { en: 'Editorial Independence', zh: '编辑独立性' },
        body: {
          en: 'PGPA maintains strict editorial independence from host venues, teams, sponsors, and schools. Planned coverage targets are never presented as official partners or implied endorsements.',
          zh: 'PGPA 在采编判断上独立于任何场馆、球队、赞助方及学校。计划报道对象绝不作为官方合作伙伴展示，亦不暗示任何校方或联赛背书。',
        },
      },
      {
        heading: { en: 'Documentary Authenticity & Zero Generative AI', zh: '影像真实性与零 AI 篡改' },
        body: {
          en: 'Post-processing of news and sports photography is limited to honest cropping, exposure balance, and natural color calibration. Generative AI imagery, composite additions, or removals are strictly prohibited.',
          zh: '新闻与体育摄影后期仅限于合理裁切、曝光均衡与自然色彩还原，严禁使用生成式 AI 图像、合成增删主体或摆拍造假。',
        },
      },
      {
        heading: { en: 'Transparent Attribution & Prior Work Distinction', zh: '透明署名与过往作品区分' },
        body: {
          en: 'Every published work states the photographer or reporter, venue, and date. Prior personal work captured by founding members is explicitly labeled and never misrepresented as completed institutional coverage.',
          zh: '每件公开发表作品均明确标注摄影师/记者、场馆与日期；创始人过往个人拍摄档案均清晰注明，绝不虚构为新协会已完成的正式机构报道。',
        },
      },
    ],
  },
  {
    id: 'privacy',
    anchor: 'privacy',
    code: 'POLICY 02',
    title: { en: 'Privacy Policy', zh: '隐私保护政策' },
    summary: {
      en: 'Outlines how PGPA handles voluntary inquiries, youth membership applications, and website visitor privacy under British Columbia PIPA principles.',
      zh: '依据 BC 省个人信息保护原则，说明 PGPA 如何处理主动联络、青年成员申请及网站访问隐私。',
    },
    clauses: [
      {
        heading: { en: 'Minimal Data Collection', zh: '最小化信息收集' },
        body: {
          en: 'This public institutional website stores only your local browser language and theme preferences (localStorage). Membership and press inquiries submitted via email are used strictly to respond to your request.',
          zh: '本官方网站仅在本地浏览器保存语言与深浅色主题偏好（localStorage）。通过邮件提交的加入申请与媒体咨询仅用于回复与审核对应事宜。',
        },
      },
      {
        heading: { en: 'Youth & Minor Privacy Protection', zh: '未成年人隐私保护' },
        body: {
          en: 'Personal contact details, residential addresses, and private identifiers of youth members are never published publicly. Participation by minors in in-person activities requires parental or guardian awareness and consent.',
          zh: '协会绝不公开展示青年成员的私人联系方式、家庭住址或敏感身份信息；未成年人参与线下实践活动须履行监护人知情与同意流程。',
        },
      },
    ],
  },
  {
    id: 'terms',
    anchor: 'terms',
    code: 'POLICY 03',
    title: { en: 'Terms of Use', zh: '网站使用条款' },
    summary: {
      en: 'Conditions governing public access to the PGPA Official Website and links to external platforms including PGPA Visual Newsroom.',
      zh: '规范公众访问 PGPA 官方网站及跳转至 PGPA Visual Newsroom 等外部平台的使用规则。',
    },
    clauses: [
      {
        heading: { en: 'Informational Purpose & External Platforms', zh: '信息用途与外部平台说明' },
        body: {
          en: 'This website provides institutional information about PGPA. Full articles and photo galleries are hosted separately on PGPA Visual Newsroom. External links are provided for reference without implying endorsement.',
          zh: '本网站提供 PGPA 机构介绍与组织信息，完整新闻报道与图集托管于独立的 PGPA Visual Newsroom。外部链接仅作便民跳转，不构成额外背书。',
        },
      },
      {
        heading: { en: 'Prohibited Misuse', zh: '禁止滥用声明' },
        body: {
          en: 'Visitors may not scrape, redistribute, or misrepresent PGPA branding, credentials, or published photographs as their own work or for unauthorized commercial promotion.',
          zh: '禁止未经授权抓取、二次分发或冒用 PGPA 品牌标识、媒体身份及已发布摄影作品用于商业宣传或误导性用途。',
        },
      },
    ],
  },
  {
    id: 'copyright',
    anchor: 'copyright',
    code: 'POLICY 04',
    title: { en: 'Copyright Policy', zh: '版权与授权政策' },
    summary: {
      en: 'Protects original photographer copyrights and enforces strict compliance with sports league and host venue media agreements.',
      zh: '保障原创摄影师版权，并严格遵守各体育联赛及赛事主办方的媒体协议与影像权利规定。',
    },
    clauses: [
      {
        heading: { en: 'Original Copyright & Non-Commercial Mission', zh: '原创版权与非商业原则' },
        body: {
          en: 'All original photographs, films, and editorial copy remain protected by copyright held by their respective credited creators and/or PGPA. Accredited sports imagery is never sold for unauthorized commercial advertising.',
          zh: '所有原创摄影、影视与文字作品版权归属对应署名作者及/或 PGPA。持证拍摄之体育赛事影像严禁用于未经权利方许可的商业广告或转售。',
        },
      },
      {
        heading: { en: 'Licensing & Rights-Holder Compliance', zh: '图片授权与赛事协议合规' },
        body: {
          en: 'Any editorial or archival licensing inquiry must be cleared through PGPA Media Relations and remains strictly subject to original league, team, and venue credential agreements.',
          zh: '任何编辑或归档用途的图片授权咨询均须经由 PGPA 媒体关系专席审核，并严格受限于原赛事联盟、俱乐部及场馆的媒体协议条款。',
        },
      },
    ],
  },
  {
    id: 'corrections',
    anchor: 'corrections',
    code: 'POLICY 05',
    title: { en: 'Corrections Policy', zh: '更正与勘误机制' },
    summary: {
      en: 'Commitment to rapid, transparent correction of factual errors, misattributions, or inaccurate captions.',
      zh: '承诺对事实偏差、署名错误或图注不准确之处进行及时、公开、透明的更正。',
    },
    clauses: [
      {
        heading: { en: 'Prompt & Transparent Corrections', zh: '及时透明更正' },
        body: {
          en: 'If a factual inaccuracy, misspelled athlete or participant name, incorrect venue/date, or misattribution is identified on this site or Visual Newsroom, PGPA updates the record promptly and appends a clear correction note where material.',
          zh: '如本网站或视觉新闻室出现事实错误、人名拼写偏差、时间场馆错误或署名疏漏，PGPA 将第一时间核实修正，并对实质性勘误附注明确更正说明。',
        },
      },
      {
        heading: { en: 'How to Request a Correction', zh: '勘误反馈渠道' },
        body: {
          en: 'Send correction requests with the relevant page URL and supporting details directly to Editor-in-Chief Aaron Peng at jageraaron711@gmail.com.',
          zh: '请将相关页面链接与说明发送至总编辑 Aaron Peng 邮箱 jageraaron711@gmail.com，编辑部将尽快核查回复。',
        },
      },
    ],
  },
  {
    id: 'conduct',
    anchor: 'conduct',
    code: 'POLICY 06',
    title: { en: 'Code of Conduct', zh: '成员行为准则与场馆规范' },
    summary: {
      en: 'Behavioral, safety, and professional conduct expectations for all PGPA members during assignments, workshops, and online collaboration.',
      zh: '规范全体 PGPA 成员在赛事外拍、工作坊培训及线上协作中的职业操守、安全礼仪与相互尊重原则。',
    },
    clauses: [
      {
        heading: { en: 'Respectful & Inclusive Environment', zh: '尊重与包容环境' },
        body: {
          en: 'PGPA maintains zero tolerance for harassment, discrimination, intimidation, or unsafe conduct across all physical assignments and digital channels.',
          zh: 'PGPA 对任何形式的骚扰、歧视、霸凌或不安全行为实行零容忍政策，适用于所有线下活动与线上交流空间。',
        },
      },
      {
        heading: { en: 'Venue & Sideline Discipline', zh: '场馆与边线纪律' },
        body: {
          en: 'Members attending events must stay strictly within authorized zones, follow host communications staff and security instructions, avoid obstructing athletes or broadcasts, and never imply unapproved credentials.',
          zh: '出勤成员须严格停留在获准区域，服从主办方公关与安保调度，不得干扰运动员或官方转播，严禁冒充或暗示未获批之媒体资质。',
        },
      },
    ],
  },
  {
    id: 'safeguarding',
    anchor: 'safeguarding',
    code: 'POLICY 07',
    title: { en: 'Youth Safeguarding Policy', zh: '未成年人保护政策' },
    summary: {
      en: 'Dedicated safety, supervision, and consent safeguards protecting youth members and minor subjects in our coverage.',
      zh: '建立针对青年成员与未成年被摄对象的安全保障、活动监督与知情同意机制。',
    },
    clauses: [
      {
        heading: { en: 'Guardian Consent & Safe Activity Logistics', zh: '监护人同意与活动安全' },
        body: {
          en: 'Members under 19 require documented parental/guardian awareness and consent for in-person PGPA shoots and evening assignments. Activities are scheduled in safe, public venues with clear check-in protocols.',
          zh: '未满 19 岁成员参与 PGPA 线下拍摄或晚间任务须具备家长/监护人知情与书面确认；所有活动均安排于安全公开场所并执行明确签到联络流程。',
        },
      },
      {
        heading: { en: 'Responsible Youth Photography', zh: '未成年人影像伦理' },
        body: {
          en: 'When photographing youth sports or student events, PGPA respects host school and organizer photography policies, honors reasonable takedown requests from families, and avoids publishing sensitive personal details.',
          zh: '拍摄青少年体育及学生活动时，严格遵守主办方与学校影像规定，尊重家庭合理的撤稿或隐去诉求，不披露未成年人敏感个人信息。',
        },
      },
    ],
  },
  {
    id: 'governance',
    anchor: 'governance',
    code: 'POLICY 08',
    title: { en: 'Governance', zh: '组织治理与非营利筹备说明' },
    summary: {
      en: 'Defines Board oversight, Executive accountability, conflict-of-interest standards, and PGPA’s roadmap toward BC non-profit society registration.',
      zh: '阐明理事会监督职责、管理层问责机制、利益冲突回避以及 PGPA 筹备 BC 省非营利组织注册的治理路线。',
    },
    clauses: [
      {
        heading: { en: 'Board Oversight & Organizational Status', zh: '理事会监督与机构状态' },
        body: {
          en: 'PGPA is preparing formal British Columbia non-profit society registration. During formation, governance bylaws, Board appointments, and departmental leadership roles are transparently documented as in formation or pending confirmation.',
          zh: 'PGPA 正在筹备 BC 省正式非营利组织注册。在筹备与组建期间，理事会席位、治理章程及待任命部门负责人均透明标注状态，绝不虚构已完成注册或虚假席位。',
        },
      },
      {
        heading: { en: 'Policy Ratification Notice', zh: '制度生效与审批说明' },
        body: {
          en: 'Draft institutional policies published on this website are working frameworks subject to formal review and ratification by PGPA Executive Leadership and the Board of Directors.',
          zh: '本网站公开之各项制度文本目前为工作草案框架，须经 PGPA 管理层与理事会正式审定批准后方可作为正式章程生效。',
        },
      },
    ],
  },
];
