/**
 * Curated references to third-party works. These are NOT Hunmeng publications.
 * Never feed this collection to getLibrary(), the chapter reader, or publisher.
 * Source URLs are maintained as editorial metadata, not distribution rights.
 */
export interface ExternalNovel {
  slug: string;
  title: string;
  originalTitle: string;
  author: string;
  /** Optional Hunmeng editorial illustration; not an official source cover. */
  cover?: string;
  coverAlt?: string;
  summary: string;
  status: string;
  genres: readonly string[];
  tags: readonly string[];
  sourceName: string;
  sourceUrl: string;
  /** Only include an independently verified original publisher link. */
  originalUrl?: string;
  addedAt?: string;
  externalId: string;
}

export const externalNovels: readonly ExternalNovel[] = [
  {
    "slug": "i-collect-scrap-in-the-myriad-worlds",
    "title": "I Collect Scrap in the Myriad Worlds",
    "originalTitle": "我在万界收废品",
    "author": "悠然小天",
    "summary": "Ye Yan arrives in a cultivation world with a recycling system that prizes discarded objects instead of treasures. Searching for unlikely materials carries him into other realms.",
    "status": "Ongoing (original)",
    "genres": [
      "Fantasy",
      "Adventure",
      "Xuanhuan"
    ],
    "tags": [
      "System",
      "Cultivation",
      "World Travel",
      "Transmigration"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/127004/i-collect-scrap-in-the-myriad-worlds",
    "originalUrl": "https://fanqienovel.com/page/6935772886581906445",
    "externalId": "wtr-lab:127004",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "entry-cultivation-drawing-one-entry-per-year",
    "title": "Entry Cultivation: Drawing One Entry Per Year",
    "originalTitle": "词条修仙，一年抽取一词条",
    "author": "不负鸳鸯不负仙",
    "summary": "Born into a cultivation family, Lu Sheng draws a new trait every year. Each discovery changes how he approaches training, spiritual roots and the pursuit of immortality.",
    "status": "Completed",
    "genres": [
      "Fantasy",
      "Xianxia",
      "Martial arts"
    ],
    "tags": [
      "System",
      "Cultivation",
      "Cheats",
      "Fast Cultivation"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/62807/entry-cultivation-drawing-one-entry-per-year",
    "originalUrl": "https://fanqienovel.com/page/7619010097934502936",
    "externalId": "wtr-lab:62807",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "star-survival-for-all-one-person-one-planet",
    "title": "Star Survival for All: One Person, One Planet",
    "originalTitle": "全民星际求生：开局一人一颗星球",
    "author": "酌酒论史",
    "summary": "Every survivor receives a planet, but Lu Chen is assigned an apparently uninhabitable world. Two unusual abilities help him transform its resources and establish a thriving interstellar trading business.",
    "status": "Ongoing (original)",
    "genres": [
      "Science Fiction",
      "Adventure",
      "Survival"
    ],
    "tags": [
      "System",
      "Outer Space",
      "Crafting",
      "Survival Game"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/118045/star-survival-for-all-one-person-one-planet",
    "originalUrl": "https://fanqienovel.com/page/7695804308733824024",
    "externalId": "wtr-lab:118045",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "in-the-world-of-xianwu-i-with-my-simulator-swept-the-tianjiao",
    "title": "In the World of Xianwu, I, with My Simulator, Swept the Tianjiao",
    "originalTitle": "仙武世界，有模拟器的我横扫天骄",
    "author": "捣药兔",
    "summary": "Qi Changfeng uses a cultivation simulator to explore many worlds and return with insights that strengthen him in the primordial realm.",
    "status": "Ongoing (original)",
    "genres": [
      "Fantasy",
      "Adventure",
      "Xuanhuan"
    ],
    "tags": [
      "Simulator",
      "System",
      "Cultivation",
      "Honghuang",
      "World Hopping"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/15201/in-the-world-of-xianwu-i-with-my-simulator-swept-the-tianjiao",
    "originalUrl": "https://fanqienovel.com/page/7231482119833259045",
    "externalId": "wtr-lab:15201",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "a-review-of-higher-dimensional-beings-in-the-heavens-beginning-with-taoist-mythology",
    "title": "A Review of Higher-dimensional Beings in the Heavens, Beginning with Taoist Mythology",
    "originalTitle": "盘点诸天高维生物，开局道藏神话",
    "author": "天外飞仙又见花",
    "summary": "Qin Mu presents cosmic beings and mythological traditions to audiences across different worlds, challenging their assumptions about divinity, reality and power.",
    "status": "Ongoing (original)",
    "genres": [
      "Fantasy",
      "Xianxia",
      "Adventure"
    ],
    "tags": [
      "Mythology",
      "Honghuang",
      "System",
      "Gods",
      "Live Streaming"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/36127/a-review-of-higher-dimensional-beings-in-the-heavens-beginning-with-taoist-mythology",
    "originalUrl": "https://mm.faloo.com/xiaoshuo/1478085.html",
    "externalId": "wtr-lab:36127",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "sky-curtain-video-connects-to-all-dynasties-ancient-people-collectively-break-through-defenses",
    "title": "Sky Curtain: Video Connects to All Dynasties, Ancient People Collectively Break Through Defenses",
    "originalTitle": "天幕：视频通万朝，古人集体破防",
    "author": "两天成仙尊",
    "summary": "A mysterious app sends Lu Xuan’s videos to viewers throughout Chinese history. Rulers and ordinary people react to unfamiliar poetry, historical retrospectives and modern observations.",
    "status": "Ongoing (original)",
    "genres": [
      "Historical",
      "Comedy",
      "Supernatural"
    ],
    "tags": [
      "System",
      "Live Streaming",
      "Ancient China",
      "Modern Day"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/109884/sky-curtain-video-connects-to-all-dynasties-ancient-people-collectively-break-through-defenses",
    "externalId": "wtr-lab:109884",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "global-awakening-invincible-starting-from-level-zero",
    "title": "Global Awakening: Invincible Starting from Level Zero",
    "originalTitle": "全民觉醒：从零级开始无敌",
    "author": "禹云岚",
    "summary": "Yun Che discovers that his unusual power can reduce a displayed statistic. By experimenting with its limits, he finds a way to grow stronger while retaining a deceptively low level.",
    "status": "Ongoing (original)",
    "genres": [
      "Fantasy",
      "Martial arts",
      "Urban life"
    ],
    "tags": [
      "Class Awakening",
      "Special Abilities",
      "Cheats"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/107379/global-awakening-invincible-starting-from-level-zero",
    "originalUrl": "https://fanqienovel.com/page/7670568784557509656",
    "externalId": "wtr-lab:107379",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "comic-universe-copy-entries-and-i-evolve-infinitely",
    "title": "Comic Universe: Copy Entries, and I Evolve Infinitely!",
    "originalTitle": "漫威：复制词条，我无限进化！",
    "author": "血月碧天",
    "summary": "Ji Bochang is reborn in a world of comic-book heroes. His ability to acquire and combine traits offers an unusual path to evolution in a dangerous universe.",
    "status": "Ongoing (original)",
    "genres": [
      "Fan fiction",
      "Adventure",
      "Supernatural"
    ],
    "tags": [
      "Copy",
      "System",
      "Reincarnation",
      "Evolution"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/118513/comic-universe-copy-entries-and-i-evolve-infinitely",
    "originalUrl": "https://fanqienovel.com/page/7682753537213746201",
    "externalId": "wtr-lab:118513",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "global-planets-build-an-ancient-civilization-from-day-one",
    "title": "Global Planets: Build An Ancient Civilization From Day One",
    "originalTitle": "全民星球：开局打造洪荒文明",
    "author": "芋头碑文",
    "summary": "Wang Yi enters a world where people build civilizations on their own planets. He chooses a primordial mythology-inspired civilization instead of following the usual development paths.",
    "status": "Completed",
    "genres": [
      "Science Fiction",
      "Fantasy"
    ],
    "tags": [
      "Honghuang",
      "Kingdom Building",
      "Transmigration"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/3255/global-planets-build-an-ancient-civilization-from-day-one",
    "externalId": "wtr-lab:3255",
    "addedAt": "2026-12-23"
  },
  {
    "slug": "national-forensic-doctor",
    "title": "National Forensic Doctor",
    "originalTitle": "国民法医",
    "author": "志鸟村",
    "summary": "Jiang Yuan begins as a local forensic doctor and gradually improves his investigative abilities, tackling criminal cases through evidence analysis and careful reasoning.",
    "status": "Completed",
    "genres": [
      "Mystery",
      "Urban life"
    ],
    "tags": [
      "System",
      "Investigations",
      "Mystery Solving",
      "Police",
      "Doctors"
    ],
    "sourceName": "WTR-Lab",
    "sourceUrl": "https://wtr-lab.com/en/novel/4163/national-forensic-doctor",
    "externalId": "wtr-lab:4163",
    "addedAt": "2026-12-23"
  },
  {
    slug: 'highway-survival-lathe-gatling',
    title: 'Highway Survival: Lathe Is Also a Car, I Handcraft Gatling Gun',
    originalTitle: '公路求生车床也是车我手搓加特林',
    author: '凨羽',
    cover: '/images/editorial/highway-survival-art.webp',
    coverAlt: 'Hunmeng editorial illustration of a mobile workshop beside a deserted highway',
    summary: 'Transported into a highway survival game, Xie Changqing receives an old industrial lathe instead of a car. His Perfect Manufacturing talent turns an unlikely starting vehicle into the foundation for equipment, defenses and a mobile base.',
    status: 'Ongoing (original)',
    genres: ['Sci-Fi', 'Adventure', 'Survival'],
    tags: ['Crafting', 'Base Building', 'Game Elements', 'Apocalypse'],
    sourceName: 'WTR-Lab',
    sourceUrl: 'https://wtr-lab.com/en/novel/109475/highway-survival-lathe-is-also-a-car-i-handcraft-gatling-gun',
    originalUrl: 'https://fanqienovel.com/page/7673414027619339289',
    externalId: 'wtr-lab:109475',
  },
];

export const externalNovelUrl = (slug: string) => `/sources/${slug}/`;
