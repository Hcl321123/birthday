(() => {
  'use strict';

  /* ============================================================
     0. 常量
     ============================================================ */
  const W = 512;
  const H = 320;
  const SAVE_KEY = 'xiaobai-birthday-room-v1';

  const ASSET_FILES = {
    room: 'assets/room_512.png',
    girlAtlas: 'assets/girl_atlas.png',
    cat: 'assets/memory_cat.webp',
    cake: 'assets/memory_cake.webp',
    bunny: 'assets/memory_bunny.webp',
    desk: 'assets/memory_desk.webp',
    vinyl: 'assets/memory_vinyl.webp',
    window: 'assets/memory_window.webp'
  };
  // 点开回忆卡显示完整原图（卡片本身用居中裁切的方图）
  const MEMORY_FULL = {
    cat: 'assets/memory_cat_full.webp',
    cake: 'assets/memory_cake_full.webp',
    bunny: 'assets/memory_bunny_full.webp',
    desk: 'assets/memory_desk_full.webp',
    vinyl: 'assets/memory_vinyl_full.webp',
    window: 'assets/memory_window_full.webp'
  };

  // 默认曲目：与 assets/99-TizzyT.mp3 配套的内嵌歌词（可在运行时替换）
  const DEFAULT_TRACK = {
    name: '99 - TizzyT',
    src: 'assets/99-TizzyT.mp3',
    lrc: [
      '[0:00] 99 - TizzyT',
      '[0:03] 制作人：TizzyT/Tim姜皓天',
      '[0:06] 作词：TizzyT',
      '[0:09] 作曲：TizzyT',
      '[0:12] 编曲：Tim姜皓天/Chief Maloney',
      '[0:19] 熬过寒冷的夜',
      '[0:21] 空气中冒着烟',
      '[0:23] 还好今天正好是个晴天',
      '[0:28] 白色衬衣搭配哪一对鞋',
      '[0:32] babe我想听听你的意见',
      '[0:35] 你说要化一个精致的妆容',
      '[0:40] 因为今天是第99天',
      '[0:44] 你还没发现你对我而言多特别',
      '[0:48] 跟你每一天都值得纪念',
      '[0:52] 我想要看见阳光落在你的肩',
      '[1:00] 我想要为你赶走不安和胆怯',
      '[1:09] 我想要把你拥入怀里',
      '[1:12] 为你抵挡狂风和暴雪',
      '[1:17] 我想要笑容永远挂在你的脸',
      '[2:00] baby girl很感谢你能包容我的ego',
      '[2:02] 我的脾气赶走我的emo',
      '[2:04] 感谢你的爱感谢你不记仇',
      '[2:06] 感谢你也才让我学会低头',
      '[2:08] 谈论电影我们谈论宇宙',
      '[2:10] 柴米油盐我们讨论以后',
      '[2:12] 计划去约会 计划着去旅游',
      '[2:14] 造一座飞船我们逃离地球',
      '[2:17] 让我苦恼是当你皱着眉头',
      '[2:19] 我会站在你身后每当你回头',
      '[2:21] 穿过人群我们穿过高楼',
      '[2:22] 不要改变我们让我双手合十祈求',
      '[2:25] We talking about the love',
      '[2:26] We talking about the loyalty',
      '[2:27] 想把自己变好我才能照顾你',
      '[2:29] 有时候情绪压得我喘不过气',
      '[2:31] 寒冷的夜因为有你我才熬过去',
      '[2:33] 你像蜂蜜 也像柠檬',
      '[2:35] 你是歌手 也是听众',
      '[2:37] 你像花朵 也像星空',
      '[2:39] 有你在我身边不再害怕平庸',
      '[2:41] 你给的爱 他们望尘莫及',
      '[2:44] 眼神确定 是我们的默契',
      '[2:46] She\'s so pure七月份的茉莉',
      '[2:48] 为你歌唱让我为你落笔',
      '[2:51] 落叶在微风中摇曳',
      '[2:54] 让我们穿过拥挤的街',
      '[2:59] 你怎么可能没感觉',
      '[3:02] 你对我而言有多特别',
      '[3:06] 我想要看见阳光落在你的肩',
      '[3:14] 我想要为你赶走不安和胆怯',
      '[3:22] 我想要把你拥入怀里',
      '[3:26] 为你抵挡狂风和暴雪',
      '[3:31] 我想要笑容永远挂在你的脸',
      '[3:39] 我想要看见阳光落在你的肩',
      '[3:47] 我想要为你赶走不安和胆怯',
      '[3:56] 我想要把你拥入怀里',
      '[3:59] 为你抵挡狂风和暴雪',
      '[4:04] 我想要笑容永远挂在你的脸',
      '[4:12] 我想要笑容永远挂在你的脸',
      '[4:19] 吉他：Kai Ma',
      '[4:19] 和声：Heat J',
      '[4:20] 录音工程：Tim姜皓天',
      '[4:20] 音频编辑：徐天鸿@Studio21A',
      '[4:20] 混音：周天澈@Studio21A',
      '[4:20] 母带：周天澈@Studio21A'
    ].join('\n')
  };

  const MEMORIES = [
    { key: 'cat', title: '狼狈地穿雨衣', note: '两个大卤蛋' },
    { key: 'cake', title: '离校前的合影', note: '我们共同怀念的校园，有你在身边' },
    { key: 'bunny', title: '笑闹', note: '俩人就那么水灵灵坐地上了' },
    { key: 'desk', title: '天外来物', note: '直到蜂拥而至的人，都透明了' },
    { key: 'vinyl', title: '第一张合照', note: '你在左边，我紧靠右' },
    { key: 'window', title: '靠在你的肩', note: '喜欢你' }
  ];

  // 热区按 512×320 逻辑坐标；家具坐标是旧 384×240 的 4/3 倍。
  const HOTSPOTS = [
    { id: 'window', x: 195, y: 53, w: 123, h: 115, label: '夜色', hint: '看看窗外' },
    { id: 'bed', x: 29, y: 93, w: 144, h: 123, label: '床', hint: '香香软软' },
    { id: 'sofa', x: 8, y: 195, w: 109, h: 83, label: '沙发', hint: '看会电视，趴一会' },
    { id: 'shelves', x: 347, y: 37, w: 117, h: 69, label: '书架', hint: '翻一本书' },
    { id: 'desk', x: 368, y: 123, w: 91, h: 77, label: '书桌', hint: '看看电脑' },
    { id: 'record', x: 419, y: 187, w: 72, h: 67, label: '唱片机', hint: '放张唱片' },
    { id: 'plants', x: 35, y: 56, w: 115, h: 53, label: '绿植', hint: '浇点水' },
    { id: 'lights', x: 157, y: 13, w: 200, h: 37, label: '串灯', hint: '开关灯串' },
    { id: 'cake', x: 227, y: 165, w: 72, h: 67, label: '生日蛋糕', hint: '许个愿' },
    { id: 'photos', x: 435, y: 59, w: 56, h: 53, label: '照片墙', hint: '打开回忆' },
    { id: 'vinyl', x: 440, y: 104, w: 48, h: 51, label: '黑胶唱片', hint: '《99》' },
    { id: 'cat', x: 267, y: 120, w: 37, h: 43, label: '窗台上的猫', hint: '摸摸它' },
    { id: 'gifts', x: 376, y: 227, w: 67, h: 51, label: '礼物盒', hint: '拆开看看' },
    { id: 'girl', x: 284, y: 200, w: 43, h: 75, label: '小白', hint: '⭐大寿星⭐' }
  ];

  // 火焰基点对齐底图里已有的 4 支蜡烛烛芯（512×320 逻辑坐标）
  const CANDLES = [
    { x: 244, y: 177 },
    { x: 253, y: 176 },
    { x: 259, y: 177 },
    { x: 265, y: 177 }
  ];

  // 人物图集：4 列 × 6 行，每帧 53×75（旧 40×56 的 4/3 倍）。
  const GIRL_FRAME_W = 53;
  const GIRL_FRAME_H = 75;
  const GIRL_ROWS = { front: 0, back: 1, left: 2, right: 3, cake: 4, wish: 5 };

  const girl = {
    x: 253,
    y: 292,
    path: [],
    target: null,
    facing: 'front',
    pose: 'idle', // idle / wish / cake
    speed: 61,
    walkPhase: 0,
    marker: 0
  };

  // 可行走地面和家具碰撞（512×320 逻辑坐标，人物以脚底中心定位）。
  // 右侧不再扩展：利用原图自带的底部木地板走廊（y≈272..300）通行，
  // 角色可从蛋糕右侧经过礼物、收纳箱，走到最右墙根 x≈480。
  const WALK_BOUNDS = { left: 16, top: 160, right: 486, bottom: 312 };
  const WALK_BLOCKS = [
    { x: 27, y: 93, w: 149, h: 123 },  // 床
    { x: 131, y: 136, w: 61, h: 88 },  // 床头柜
    { x: 8, y: 192, w: 112, h: 88 },   // 沙发
    { x: 176, y: 165, w: 40, h: 61 },  // 左窗下植物
    { x: 317, y: 163, w: 40, h: 64 },  // 右窗下植物
    { x: 368, y: 117, w: 116, h: 96 }, // 书桌与椅子
    { x: 419, y: 181, w: 70, h: 60 },  // 唱片机柜（缩短，底部留出走廊）
    { x: 373, y: 224, w: 62, h: 22 },  // 礼物（缩短）
    { x: 270, y: 288, w: 152, h: 24 }, // 底部收纳箱（右端让出通道）
    { x: 213, y: 173, w: 99, h: 67 },  // 蛋糕桌
    { x: 179, y: 197, w: 45, h: 37 },  // 坐垫
    { x: 187, y: 235, w: 48, h: 37 },
    { x: 296, y: 197, w: 45, h: 40 },
    { x: 291, y: 235, w: 51, h: 40 }
  ];

  // 人物走到家具后面时，重绘该家具的局部作为前景遮挡。
  const OCCLUDERS = [
    { x: 27, y: 93, w: 149, h: 123, depth: 224 },
    { x: 8, y: 192, w: 112, h: 88, depth: 280 },
    { x: 176, y: 165, w: 40, h: 61, depth: 227 },
    { x: 317, y: 163, w: 40, h: 64, depth: 227 },
    { x: 368, y: 117, w: 116, h: 96, depth: 213 },
    { x: 419, y: 181, w: 70, h: 60, depth: 241 },
    { x: 373, y: 224, w: 62, h: 22, depth: 246 },
    { x: 213, y: 173, w: 99, h: 67, depth: 240 },
    { x: 270, y: 288, w: 152, h: 24, depth: 312 }
  ];

  const FALLBACK_BULBS = [
    [59, 47], [76, 39], [95, 35], [113, 35], [132, 39], [151, 45], [169, 52], [188, 57],
    [207, 55], [225, 45], [244, 36], [263, 29], [281, 27], [300, 28], [319, 33],
    [337, 40], [356, 47], [375, 52], [393, 55], [412, 51], [431, 44], [450, 40], [468, 43]
  ].map(([x, y]) => ({ x, y, n: 4 }));

  /* ============================================================
     1. 状态
     ============================================================ */
  const state = {
    loaded: false,
    hoverId: null,
    integerScale: true,
    musicOn: true,
    useMp3: false,          // 当前是否使用 MP3 音源（否则用合成 BGM）
    photosRead: new Set(),
    catPets: 0,
    lightsOn: true,
    lightsOnAt: 0,
    candlesLit: [true, true, true, true],
    cakeDone: false,
    ritualBusy: false,
    phase: 'intro',
    dim: 0,
    dimTarget: 0,
    flash: 0,
    lightBoost: 1,
    lightTarget: 1,
    shootAt: -99,
    confettiUntil: 0,
    openOverlays: new Set(),
    fps: 60
  };

  /* ============================================================
     2. DOM / Canvas
     ============================================================ */
  const dom = {};
  let scene, sctx, screen, screenCtx, vignette;
  // 预渲染的光斑贴图：串灯每帧的光晕不再逐个创建径向渐变，
  // 改为复用这两张贴图 + drawImage + globalAlpha，大幅降低手机端 GPU/CPU 开销。
  let bulbOuterSprite = null, bulbCoreSprite = null;
  // 固定光晕贴图（地灯/台灯/霓虹/蜡烛），避免每帧创建径向渐变
  const glowSprites = {};
  let images = {};
  let bulbs = [];
  let scale = 3, K = 3, cssW = 1152, cssH = 720, dpr = 1;
  let lastTs = 0, timeSec = 0, rafId = 0;
  let frames = 0, fpsAt = 0;
  let resizeTimer = 0;

  /* ============================================================
     3. 工具
     ============================================================ */
  const $ = (sel) => document.querySelector(sel);

  // 带超时的图片加载。超时/失败时返回 null，由调用方决定降级方案，
  // 避免单张图卡住导致整个房间打不开。
  function loadImage(src, timeoutMs = 10000) {
    return new Promise((resolve) => {
      const img = new Image();
      let done = false;
      const finish = (result) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(result);
      };
      const timer = setTimeout(() => finish(null), timeoutMs);
      img.onload = () => finish(img);
      img.onerror = () => finish(null);
      img.src = src;
    });
  }

  function rnd(min, max) { return min + Math.random() * (max - min); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  /* ============================================================
     4. 启动
     ============================================================ */
  boot();

  async function boot() {
    cacheDom();
    bindStaticEvents();
    loadSave();

    const params = new URLSearchParams(location.search);
    if (params.has('shot')) {
      document.documentElement.classList.add('shot-mode');
      const l = $('#loading');
      if (l) l.style.display = 'none';
    }

    try {
      await preload();
    } catch (err) {
      console.error(err);
      const p = $('#loading p');
      if (p) p.textContent = '房间没有点亮：' + err.message;
      return;
    }

    state.loaded = true;
    setupCanvas();
    buildVignette();
    detectBulbs();
    initDust();
    setupHotspots();
    renderGallery();
    layout();
    updateMusicBtn();

    // 预加载默认 MP3 音源（不自动播放，等用户手势）
    // play() 被浏览器拦截也无妨，src 已就绪
    try {
      MusicPlayer.load(DEFAULT_TRACK);
    } catch (e) {
      console.warn('MP3 预加载失败，将使用合成 BGM', e);
      state.useMp3 = false;
    }

    rafId = requestAnimationFrame(loop);

    setTimeout(() => $('#loading').classList.add('done'), 420);
    setTimeout(() => {
      if (params.has('clean')) return;
      if (state.openOverlays.size === 0 && !dialogCurrent) {
        say('小酸', '生日快乐宝宝，新的一岁也要开开心心的噢！', [
          { label: '进入房间', action: closeDialog }
        ]);
      }
    }, 1100);
    setTimeout(() => dom.hint.classList.add('fade'), 9500);

    applyHash();
  }

  function cacheDom() {
    dom.stage = $('#stage');
    dom.screen = $('#screen');
    dom.hotspots = $('#hotspots');
    dom.ui = $('#ui');
    dom.hint = $('#hint');
    dom.tooltip = $('#tooltip');
    dom.dialog = $('#dialog');
    dom.dialogName = $('#dialog-name');
    dom.dialogText = $('#dialog-text');
    dom.dialogNext = $('#dialog-next');
    dom.dialogClose = $('#dialog-close');
    dom.dialogActions = $('#dialog .dialog-actions');
    dom.gallery = $('#gallery');
    dom.galleryGrid = $('#gallery-grid');
    dom.info = $('#info');
    dom.infoList = $('#info-list');
    dom.letter = $('#letter');
    dom.lightbox = $('#lightbox');
    dom.lightboxImg = $('#lightbox-img');
    dom.lightboxCap = $('#lightbox-cap');
    dom.toast = $('#toast');
    dom.btnMusic = $('#btn-music');
    dom.btnInfo = $('#btn-info');
    dom.lyrics = $('#lyrics');
    dom.lyricsLines = $('#lyrics-lines');
    dom.lyricsState = $('#lyrics-state');
    dom.trackName = $('#track-name');
    dom.optInt = $('#opt-int');
  }

  async function preload() {
    // 传齐图片再显示，但任何一张失败/超时都不阻断房间点亮：
    // - 关键图（底图/角色/回忆卡方图）：较长超时，失败则记录警告
    // - 大图（点开看原图用）：短超时，失败时回退到对应方图
    // 这样慢网络下顶多是某张大图点开显示方图，而不是整页卡死。
    const fullKeys = new Set(Object.keys(MEMORY_FULL).map((k) => 'full_' + k));
    const entries = Object.entries(ASSET_FILES);
    Object.entries(MEMORY_FULL).forEach(([key, src]) => {
      entries.push(['full_' + key, src]);
    });

    let done = 0;
    const total = entries.length;
    const bar = document.getElementById('loading-bar');
    const count = document.getElementById('loading-count');
    const tick = () => {
      done++;
      if (bar) bar.style.width = Math.round(done / total * 100) + '%';
      if (count) count.textContent = done + ' / ' + total;
    };

    await Promise.all(entries.map(async ([key, src]) => {
      const isFull = fullKeys.has(key);
      // 关键图（底图/角色/卡片方图）超时 30 秒，尽量等到加载完再进入；
      // 大图超时 6.5 秒，超时回退方图。加载期间显示进度，避免像黑屏卡死。
      const img = await loadImage(src, isFull ? 6500 : 30000);
      if (img) {
        images[key] = img;
      } else if (isFull) {
        // 大图加载失败：回退到同名方图（一定是同张图的裁切版）
        const baseKey = key.slice(5); // 去掉 'full_'
        images[key] = images[baseKey] || null;
        console.warn('大图加载超时，已回退方图:', src);
      } else {
        console.warn('关键图片加载失败:', src);
      }
      tick();
    }));
  }

  function setupCanvas() {
    scene = document.createElement('canvas');
    scene.width = W;
    scene.height = H;
    sctx = scene.getContext('2d');
    sctx.imageSmoothingEnabled = false;

    screen = dom.screen;
    screenCtx = screen.getContext('2d', { alpha: false });
    screenCtx.imageSmoothingEnabled = false;

    buildBulbSprites();
  }

  // 预渲染串灯光斑。渐变只在这里创建一次，运行期每帧只做 drawImage。
  // 贴图 alpha 用相对比例，实际亮度由 drawStringLights 里的 globalAlpha 控制。
  function buildBulbSprites() {
    const make = (size, stops) => {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const g = c.getContext('2d');
      const r = size / 2;
      const grad = g.createRadialGradient(r, r, 0, r, r, r);
      stops.forEach(([pos, color]) => grad.addColorStop(pos, color));
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      return c;
    };
    // 外层暖光池：中心→0.5→边缘的比例与原实现一致（1 : 0.42 : 0）
    bulbOuterSprite = make(40, [
      [0, 'rgba(255,206,130,1)'],
      [0.5, 'rgba(255,178,96,0.42)'],
      [1, 'rgba(255,150,74,0)']
    ]);
    // 内核亮光：比例 1 : 0.6 : 0
    bulbCoreSprite = make(16, [
      [0, 'rgba(255,238,190,1)'],
      [0.55, 'rgba(255,204,122,0.6)'],
      [1, 'rgba(255,170,90,0)']
    ]);

    // 固定光晕：贴图 alpha 为相对基准，实际亮度用 globalAlpha 缩放。
    // 地灯池暖光（3 种色）与霓虹粉、蜡烛橙、台灯暖。
    glowSprites.floorWarm = make(128, [
      [0, 'rgba(255,189,112,1)'], [0.5, 'rgba(255,180,105,0.4)'], [1, 'rgba(255,170,100,0)']
    ]);
    glowSprites.floorWarm2 = make(64, [
      [0, 'rgba(255,196,120,1)'], [0.5, 'rgba(255,190,110,0.4)'], [1, 'rgba(255,180,100,0)']
    ]);
    glowSprites.floorWarm3 = make(96, [
      [0, 'rgba(255,170,120,1)'], [0.5, 'rgba(255,160,110,0.4)'], [1, 'rgba(255,150,100,0)']
    ]);
    glowSprites.floorPink = make(32, [
      [0, 'rgba(255,130,190,1)'], [0.5, 'rgba(255,120,180,0.4)'], [1, 'rgba(255,110,170,0)']
    ]);
    glowSprites.lamp = make(96, [
      [0, 'rgba(255,213,139,1)'], [0.5, 'rgba(255,190,110,0.385)'], [1, 'rgba(255,170,80,0)']
    ]);
    glowSprites.neon = make(48, [
      [0, 'rgba(255,126,188,1)'], [0.5, 'rgba(255,110,180,0.35)'], [1, 'rgba(255,90,170,0)']
    ]);
    glowSprites.candle = make(20, [
      [0, 'rgba(255,196,92,1)'], [0.5, 'rgba(255,150,70,0.35)'], [1, 'rgba(255,120,60,0)']
    ]);
  }

  /* ============================================================
     5. 布局 / 整数缩放
     ============================================================ */
  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = vw < 720 ? 6 : 18;
    const fit = Math.min((vw - pad * 2) / W, (vh - pad * 2) / H);

    let s;
    if (state.integerScale && fit >= 3) s = Math.floor(fit);
    else s = Math.max(0.5, fit);

    scale = s;
    cssW = Math.round(W * s);
    cssH = Math.round(H * s);
    dom.stage.style.width = cssW + 'px';
    dom.stage.style.height = cssH + 'px';
    dom.stage.style.setProperty('--s', String(s));

    // K 上限 3：手机屏幕像素密度下整数最近邻放大到 3 倍已足够，
    // 再高只增加放大带宽而不提升肉眼清晰度。
    K = clamp(Math.round(s * dpr), 1, 3);
    screen.width = W * K;
    screen.height = H * K;
    screenCtx.imageSmoothingEnabled = false;

    updateInfo();
  }

  /* ============================================================
     6. 主循环
     ============================================================ */
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    timeSec = ts / 1000;

    update(dt, timeSec);
    draw(timeSec);

    screenCtx.imageSmoothingEnabled = false;
    screenCtx.clearRect(0, 0, screen.width, screen.height);
    screenCtx.drawImage(scene, 0, 0, W * K, H * K);

    frames++;
    if (ts - fpsAt > 500) {
      state.fps = Math.round(frames * 1000 / (ts - fpsAt));
      frames = 0;
      fpsAt = ts;
      updateFps();
    }
    rafId = requestAnimationFrame(loop);
  }

  // 页面不可见时彻底停掉渲染循环，省电省 CPU；回到前台再恢复。
  function pauseRenderLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }
  function resumeRenderLoop() {
    if (rafId) return;
    lastTs = 0;              // 避免切回时 dt 突跳导致动画闪一下
    rafId = requestAnimationFrame(loop);
  }

  /* ============================================================
     7. 更新
     ============================================================ */
  function update(dt, t) {
    state.dim += (state.dimTarget - state.dim) * Math.min(1, dt * 3.2);
    state.lightBoost += (state.lightTarget - state.lightBoost) * Math.min(1, dt * 2.4);
    state.flash = Math.max(0, state.flash - dt * 0.85);
    updateGirl(dt, t);

    // 灰尘
    for (const p of state.dust) {
      p.y -= p.vy * dt;
      p.x += Math.sin(t * 0.5 + p.phase) * 1.6 * dt;
      if (p.y < 22) {
        p.y = H - 8;
        p.x = rnd(10, W - 10);
      }
    }

    // 爱心
    for (let i = state.hearts.length - 1; i >= 0; i--) {
      const p = state.hearts[i];
      p.life -= dt;
      p.y -= p.vy * dt;
      p.x += Math.sin(t * 2 + p.phase) * 3 * dt;
      if (p.life <= 0) state.hearts.splice(i, 1);
    }

    // 烟
    for (let i = state.smoke.length - 1; i >= 0; i--) {
      const p = state.smoke[i];
      p.life -= dt;
      p.y -= p.vy * dt;
      p.x += Math.sin(t * 1.6 + p.phase) * 2 * dt;
      if (p.life <= 0) state.smoke.splice(i, 1);
    }

    // 彩带
    for (let i = state.confetti.length - 1; i >= 0; i--) {
      const p = state.confetti[i];
      p.life -= dt;
      p.vy += p.g * dt;
      p.vx *= 0.995;
      p.x += p.vx * dt + Math.sin(t * 5 + p.phase) * 6 * dt;
      p.y += p.vy * dt;
      if (p.life <= 0 || p.y > H + 12) state.confetti.splice(i, 1);
    }
    if (t < state.confettiUntil && state.confetti.length < 300) {
      for (let i = 0; i < 2; i++) spawnConfetti(1, rnd(10, W - 10), -6, rnd(-20, 20), rnd(30, 90));
    }
  }

  /* ============================================================
     8. 绘制
     ============================================================ */
  function draw(t) {
    sctx.imageSmoothingEnabled = false;
    sctx.drawImage(images.room, 0, 0);

    drawFloorPools(t);
    drawMoveMarker(t);
    drawCharacter(t);
    drawStringLights(t);
    drawLamp(t);
    drawNeon(t);
    drawWindowFX(t);
    drawCandleFlames(t);
    drawDust(t);
    drawSmoke();
    drawHearts();
    drawHover(t);

    if (state.flash > 0) {
      sctx.save();
      sctx.globalCompositeOperation = 'lighter';
      sctx.fillStyle = 'rgba(255,236,190,' + state.flash.toFixed(3) + ')';
      sctx.fillRect(0, 0, W, H);
      sctx.restore();
    }

    if (state.dim > 0.001) {
      sctx.fillStyle = 'rgba(14,9,24,' + state.dim.toFixed(3) + ')';
      sctx.fillRect(0, 0, W, H);
    }

    sctx.drawImage(vignette, 0, 0);
    drawConfetti();
  }

  function drawFloorPools(t) {
    const flicker = 0.92 + Math.sin(t * 2.3) * 0.04 + Math.sin(t * 7.1) * 0.02;
    sctx.save();
    sctx.globalCompositeOperation = 'lighter';
    // 用预渲染贴图画椭圆光池，alpha 对应原来的中心亮度
    drawGlowSprite(glowSprites.floorWarm, 152, 215, 52, 19, 0.105 * flicker);
    drawGlowSprite(glowSprites.floorWarm2, 147, 160, 29, 24, 0.045);
    drawGlowSprite(glowSprites.floorWarm3, 440, 235, 43, 15, 0.045);
    drawGlowSprite(glowSprites.floorPink, 365, 107, 13, 13, 0.075);
    sctx.restore();
  }

  // 把圆形贴图绘制成椭圆光斑，globalAlpha 控制亮度
  function drawGlowSprite(sprite, x, y, rx, ry, alpha) {
    if (!sprite) return;
    sctx.globalAlpha = alpha;
    sctx.drawImage(sprite, x - rx, y - ry, rx * 2, ry * 2);
    sctx.globalAlpha = 1;
  }

  /* ============================================================
     8a. 人物移动：点击/触屏 → A* 网格寻路 → 四方向行走
     ============================================================ */
  const WALK_GRID = 4;

  function isWalkablePoint(x, y) {
    if (x < WALK_BOUNDS.left || x > WALK_BOUNDS.right || y < WALK_BOUNDS.top || y > WALK_BOUNDS.bottom) {
      return false;
    }
    for (const b of WALK_BLOCKS) {
      if (x > b.x - 5 && x < b.x + b.w + 5 && y > b.y - 2 && y < b.y + b.h + 2) return false;
    }
    return true;
  }

  function cellKey(ix, iy) { return ix + ',' + iy; }
  function cellWalkable(ix, iy) { return isWalkablePoint(ix * WALK_GRID, iy * WALK_GRID); }

  function nearestWalkCell(x, y) {
    const cx = Math.round(x / WALK_GRID);
    const cy = Math.round(y / WALK_GRID);
    if (cellWalkable(cx, cy)) return { ix: cx, iy: cy };
    for (let r = 1; r <= 20; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          const ix = cx + dx;
          const iy = cy + dy;
          if (cellWalkable(ix, iy)) return { ix, iy };
        }
      }
    }
    return null;
  }

  function lineClear(a, b) {
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const steps = Math.max(1, Math.ceil(dist / 2));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      if (!isWalkablePoint(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)) return false;
    }
    return true;
  }

  function findPath(start, target) {
    const sc = nearestWalkCell(start.x, start.y);
    const tc = nearestWalkCell(target.x, target.y);
    if (!sc || !tc) return null;
    if (sc.ix === tc.ix && sc.iy === tc.iy) return [{ x: target.x, y: target.y }];

    const sk = cellKey(sc.ix, sc.iy);
    const tk = cellKey(tc.ix, tc.iy);
    const heuristic = (ix, iy) => {
      const dx = Math.abs(ix - tc.ix);
      const dy = Math.abs(iy - tc.iy);
      return Math.max(dx, dy) + Math.min(dx, dy) * 0.4142;
    };

    const nodes = new Map();
    const open = new Map();
    const first = { ix: sc.ix, iy: sc.iy, g: 0, f: heuristic(sc.ix, sc.iy), parent: null };
    nodes.set(sk, first);
    open.set(sk, first);

    const dirs = [
      [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
      [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]
    ];
    let found = null;
    let iterations = 0;

    while (open.size && iterations++ < 14000) {
      let current = null;
      for (const n of open.values()) {
        if (!current || n.f < current.f) current = n;
      }
      const ck = cellKey(current.ix, current.iy);
      if (ck === tk) {
        found = current;
        break;
      }
      open.delete(ck);

      for (const [dx, dy, cost] of dirs) {
        const nx = current.ix + dx;
        const ny = current.iy + dy;
        if (!cellWalkable(nx, ny)) continue;
        // 不允许从家具夹角斜穿过去
        if (dx && dy && (!cellWalkable(current.ix + dx, current.iy) || !cellWalkable(current.ix, current.iy + dy))) continue;
        const nk = cellKey(nx, ny);
        const ng = current.g + cost;
        let node = nodes.get(nk);
        if (!node || ng < node.g) {
          if (!node) node = { ix: nx, iy: ny, g: Infinity, f: Infinity, parent: null };
          node.g = ng;
          node.f = ng + heuristic(nx, ny);
          node.parent = current;
          nodes.set(nk, node);
          open.set(nk, node);
        }
      }
    }

    if (!found) return null;
    const cells = [];
    let cur = found;
    while (cur && cur.parent) {
      cells.push(cur);
      cur = cur.parent;
    }
    cells.reverse();
    const points = cells.map((n) => ({ x: n.ix * WALK_GRID, y: n.iy * WALK_GRID }));
    if (isWalkablePoint(target.x, target.y)) points.push({ x: target.x, y: target.y });

    // 共线/可走直线的路径点合并，人物不会一格一格地机械转弯。
    const simplified = [];
    let anchor = { x: start.x, y: start.y };
    let i = 0;
    while (i < points.length) {
      let j = points.length - 1;
      while (j > i && !lineClear(anchor, points[j])) j--;
      const next = points[Math.max(i, j)];
      simplified.push(next);
      anchor = next;
      i = Math.max(i, j) + 1;
    }
    return simplified;
  }

  function moveTo(x, y) {
    if (state.openOverlays.size > 0 || state.ritualBusy) return false;
    if (Math.hypot(x - girl.x, y - girl.y) < 3) return false;

    let target = null;
    if (isWalkablePoint(x, y)) {
      target = { x, y };
    } else {
      const cell = nearestWalkCell(x, y);
      if (cell) target = { x: cell.ix * WALK_GRID, y: cell.iy * WALK_GRID };
    }
    if (!target) {
      toast('那里走不过去，点一下空地试试');
      return false;
    }

    const path = findPath({ x: girl.x, y: girl.y }, target);
    if (!path || !path.length) {
      toast('这条路走不通，换个位置试试');
      return false;
    }
    girl.pose = 'idle';
    girl.path = path;
    girl.target = target;
    girl.marker = 2.2;
    return true;
  }

  function updateGirl(dt, t) {
    if (girl.path.length && girl.pose === 'idle') {
      const node = girl.path[0];
      const dx = node.x - girl.x;
      const dy = node.y - girl.y;
      const dist = Math.hypot(dx, dy);
      const step = girl.speed * dt;

      if (dist <= step || dist < 0.01) {
        girl.x = node.x;
        girl.y = node.y;
        girl.path.shift();
      } else {
        girl.x += dx / dist * step;
        girl.y += dy / dist * step;
      }

      if (Math.abs(dx) > Math.abs(dy)) girl.facing = dx > 0 ? 'right' : 'left';
      else girl.facing = dy > 0 ? 'front' : 'back';
      girl.walkPhase += dt;
    } else {
      girl.walkPhase = 0;
    }

    girl.marker = Math.max(0, girl.marker - dt);
    if (!girl.path.length && girl.marker <= 0) girl.target = null;
    syncGirlHotspot();
  }

  function girlRect() {
    return { x: girl.x - 21, y: girl.y - 75, w: 43, h: 77 };
  }

  let lastGirlHotspot = '';
  function syncGirlHotspot() {
    if (!dom.hotspots) return;
    const btn = dom.hotspots.querySelector('[data-id="girl"]');
    if (!btn) return;
    const r = girlRect();
    const key = [Math.round(r.x), Math.round(r.y)].join(',');
    if (key === lastGirlHotspot) return;
    lastGirlHotspot = key;
    btn.style.left = (r.x / W * 100) + '%';
    btn.style.top = (r.y / H * 100) + '%';
    btn.style.width = (r.w / W * 100) + '%';
    btn.style.height = (r.h / H * 100) + '%';
  }

  function handleScenePointer(e) {
    if (e.button !== 0 && e.pointerType !== 'touch') return;
    if (state.openOverlays.size > 0) return;
    e.preventDefault();
    ensureAudio();
    startMusicIfWanted();
    if (dialogCurrent) closeDialog(true);
    const rect = screen.getBoundingClientRect();
    const x = (e.clientX - rect.left) * W / rect.width;
    const y = (e.clientY - rect.top) * H / rect.height;
    moveTo(x, y);
  }

  function drawMoveMarker(t) {
    if (!girl.target || girl.marker <= 0) return;
    const p = girl.target;
    const pulse = 0.75 + Math.sin(t * 5) * 0.2;
    const a = Math.min(1, girl.marker) * pulse;
    sctx.save();
    sctx.strokeStyle = 'rgba(255,239,196,' + a.toFixed(3) + ')';
    sctx.lineWidth = 1;
    sctx.beginPath();
    sctx.ellipse(Math.round(p.x) + 0.5, Math.round(p.y) + 0.5, 9, 4, 0, 0, Math.PI * 2);
    sctx.stroke();
    sctx.fillStyle = 'rgba(255,244,207,' + a.toFixed(3) + ')';
    sctx.fillRect(Math.round(p.x), Math.round(p.y) - 1, 1, 1);
    sctx.restore();
  }

  function drawCharacter(t) {
    const moving = girl.path.length > 0;
    const bob = !moving && girl.pose === 'idle' && Math.sin(t * 2.05) > 0.72 ? -1 : 0;
    let row = GIRL_ROWS[girl.facing];
    let col = moving ? Math.floor(girl.walkPhase * 8) % 4 : 0;
    if (girl.pose === 'wish') { row = GIRL_ROWS.wish; col = 0; }
    if (girl.pose === 'cake') { row = GIRL_ROWS.cake; col = 0; }

    const x = Math.round(girl.x - GIRL_FRAME_W / 2);
    const y = Math.round(girl.y - 71 + bob);

    sctx.save();
    sctx.fillStyle = 'rgba(45,26,30,.32)';
    sctx.beginPath();
    sctx.ellipse(girl.x, girl.y - 1, 11, 3.5, 0, 0, Math.PI * 2);
    sctx.fill();
    sctx.restore();

    sctx.drawImage(
      images.girlAtlas,
      col * GIRL_FRAME_W, row * GIRL_FRAME_H, GIRL_FRAME_W, GIRL_FRAME_H,
      x, y, GIRL_FRAME_W, GIRL_FRAME_H
    );

    // 与脚底 y 比较，人物走到家具后面时补回前景。
    for (const o of OCCLUDERS) {
      if (girl.y < o.depth) {
        sctx.drawImage(images.room, o.x, o.y, o.w, o.h, o.x, o.y, o.w, o.h);
      }
    }
  }

  function drawStringLights(t) {
    const factor = state.lightsOn ? 1 : 0.08;
    if (!bulbs.length) return;

    // 整串灯共用一个缓慢的明暗呼吸，叠加以单颗错相闪烁：默认就一闪一闪
    const globalTwinkle = 0.72 + Math.sin(t * 1.25) * 0.28;
    sctx.save();
    sctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < bulbs.length; i++) {
      const b = bulbs[i];
      // 每颗灯独立相位，部分灯还会短暂变暗，形成错落闪烁
      const flick = Math.sin(t * 2.6 + i * 1.37) * 0.5 + 0.5;
      const blink = Math.sin(t * 5.1 + i * 2.13);
      const dim = blink > 0.86 ? 0.35 : 1;          // 偶尔闪暗一下
      const glow = (0.45 + flick * 0.55) * globalTwinkle * dim;

      // 外层大面积暖光池：复用预渲染贴图，仅用 globalAlpha 调亮度
      const rOuter = 15 + flick * 4;
      const aOuter = (0.055 + glow * 0.075) * factor * (0.85 + state.lightBoost * 0.2);
      sctx.globalAlpha = aOuter;
      sctx.drawImage(bulbOuterSprite, b.x - rOuter, b.y - rOuter, rOuter * 2, rOuter * 2);

      // 内层灯珠核心光：同样复用贴图
      const rCore = 5 + flick * 2;
      const aCore = (0.16 + glow * 0.22) * factor;
      sctx.globalAlpha = aCore;
      sctx.drawImage(bulbCoreSprite, b.x - rCore, b.y - rCore, rCore * 2, rCore * 2);
      sctx.globalAlpha = 1;

      // 亮芯：始终有 1px 高光，闪烁时更亮
      if (state.lightsOn) {
        sctx.fillStyle = 'rgba(255,250,226,' + (0.28 + glow * 0.55).toFixed(3) + ')';
        sctx.fillRect(Math.round(b.x), Math.round(b.y), 1, 1);
      }
    }
    sctx.restore();
  }

  function drawLamp(t) {
    const f = 0.94 + Math.sin(t * 1.7) * 0.035 + Math.sin(t * 5.3) * 0.02;
    sctx.save();
    sctx.globalCompositeOperation = 'lighter';
    drawGlowSprite(glowSprites.lamp, 151, 164, 41, 41, 0.13 * f);
    sctx.restore();
  }

  function drawNeon(t) {
    const pulse = 0.72 + Math.sin(t * 2.1) * 0.12 + Math.sin(t * 9.7) * 0.03;
    sctx.save();
    sctx.globalCompositeOperation = 'lighter';
    drawGlowSprite(glowSprites.neon, 365, 105, 21, 21, 0.10 * pulse);
    sctx.restore();
  }

  function drawWindowFX(t) {
    // 窗内星星呼吸
    const stars = [
      [213, 72], [228, 83], [244, 65], [273, 76], [288, 88], [301, 69], [260, 96], [224, 107]
    ];
    sctx.save();
    sctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < stars.length; i++) {
      const [x, y] = stars[i];
      const a = 0.10 + 0.22 * (Math.sin(t * 1.3 + i * 1.9) * 0.5 + 0.5);
      sctx.fillStyle = 'rgba(226,228,255,' + a.toFixed(3) + ')';
      sctx.fillRect(x, y, 1, 1);
    }
    sctx.restore();

    // 流星
    const dt = t - state.shootAt;
    if (dt >= 0 && dt < 1.15) {
      const p = easeOut(dt / 1.15);
      const x = 205 + p * 99;
      const y = 73 + p * 28;
      for (let i = 0; i < 5; i++) {
        sctx.fillStyle = 'rgba(255,247,214,' + (0.85 - i * 0.16).toFixed(3) + ')';
        sctx.fillRect(Math.round(x - i * 2), Math.round(y - i * 0.55), 1, 1);
      }
    }
  }

  function drawCandleFlames(t) {
    for (let i = 0; i < CANDLES.length; i++) {
      if (!state.candlesLit[i]) continue;
      const c = CANDLES[i];
      const flick = Math.sin(t * 13 + i * 2.7) * 0.5 + 0.5;
      const h = 2 + Math.round(flick * 1.6);
      const x = c.x;
      const y = c.y;

      sctx.save();
      sctx.globalCompositeOperation = 'lighter';
      drawGlowSprite(glowSprites.candle, x, y - 2, 8, 8, 0.11 + flick * 0.05);
      sctx.restore();

      sctx.fillStyle = '#ffb347';
      sctx.fillRect(x, y - h, 1, h);
      sctx.fillStyle = '#fff3c4';
      sctx.fillRect(x, y - Math.max(1, h - 1), 1, 1);
    }
  }

  function drawDust(t) {
    for (const p of state.dust) {
      const a = 0.06 + 0.16 * (Math.sin(t * 0.9 + p.phase) * 0.5 + 0.5);
      sctx.fillStyle = 'rgba(255,228,180,' + a.toFixed(3) + ')';
      sctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
    }
  }

  function drawSmoke() {
    for (const p of state.smoke) {
      const a = clamp(p.life / p.maxLife, 0, 1) * 0.28;
      sctx.fillStyle = 'rgba(206,200,206,' + a.toFixed(3) + ')';
      sctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
    }
  }

  const HEART = ['01110', '11111', '11111', '01110', '00100'];

  function drawHearts() {
    for (const p of state.hearts) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      sctx.fillStyle = 'rgba(' + p.color + ',' + a.toFixed(3) + ')';
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
          if (HEART[y][x] === '1') sctx.fillRect(Math.round(p.x) + x, Math.round(p.y) + y, 1, 1);
        }
      }
    }
  }

  function drawConfetti() {
    for (const p of state.confetti) {
      sctx.fillStyle = p.color;
      sctx.fillRect(Math.round(p.x), Math.round(p.y), p.w, p.h);
    }
  }

  function drawHover(t) {
    if (!state.hoverId || state.openOverlays.size > 0) return;
    const h = state.hoverId === 'girl' ? girlRect() : HOTSPOTS.find((x) => x.id === state.hoverId);
    if (!h) return;
    const a = 0.55 + Math.sin(t * 4.2) * 0.22;
    const x = Math.round(h.x) + 0.5;
    const y = Math.round(h.y) + 0.5;
    const w = h.w;
    const hh = h.h;
    const L = 5;

    sctx.save();
    sctx.strokeStyle = 'rgba(255,240,210,' + a.toFixed(3) + ')';
    sctx.lineWidth = 1;
    sctx.beginPath();
    // 左上
    sctx.moveTo(x, y + L); sctx.lineTo(x, y); sctx.lineTo(x + L, y);
    // 右上
    sctx.moveTo(x + w - L, y); sctx.lineTo(x + w, y); sctx.lineTo(x + w, y + L);
    // 右下
    sctx.moveTo(x + w, y + hh - L); sctx.lineTo(x + w, y + hh); sctx.lineTo(x + w - L, y + hh);
    // 左下
    sctx.moveTo(x + L, y + hh); sctx.lineTo(x, y + hh); sctx.lineTo(x, y + hh - L);
    sctx.stroke();
    sctx.fillStyle = 'rgba(255,220,160,.028)';
    sctx.fillRect(x, y, w, hh);
    sctx.restore();
  }

  /* ============================================================
     9. 粒子
     ============================================================ */
  function initDust() {
    state.dust = [];
    state.hearts = [];
    state.smoke = [];
    state.confetti = [];
    for (let i = 0; i < 24; i++) {
      state.dust.push({
        x: rnd(10, W - 10),
        y: rnd(30, H - 8),
        vy: rnd(2.2, 6.5),
        phase: rnd(0, Math.PI * 2)
      });
    }
  }

  function spawnHearts(x, y, n) {
    for (let i = 0; i < n; i++) {
      state.hearts.push({
        x: x + rnd(-6, 6),
        y: y + rnd(-4, 4),
        vy: rnd(6, 14),
        life: rnd(0.9, 1.5),
        maxLife: 1.5,
        phase: rnd(0, 6.28),
        color: Math.random() > 0.5 ? '255,167,190' : '255,214,170'
      });
    }
  }

  function spawnSmoke(x, y, n) {
    for (let i = 0; i < n; i++) {
      state.smoke.push({
        x: x + rnd(-1, 1),
        y: y + rnd(-1, 1),
        vy: rnd(4, 9),
        life: rnd(0.6, 1.3),
        maxLife: 1.3,
        phase: rnd(0, 6.28)
      });
    }
  }

  function spawnConfetti(n, x, y, vx, vy) {
    const colors = ['#ffd36e', '#ff9fbe', '#c9a7e8', '#fff1cf', '#8fd6c2', '#f3a26d'];
    for (let i = 0; i < n; i++) {
      state.confetti.push({
        x: x + rnd(-6, 6),
        y: y + rnd(-4, 4),
        vx: vx !== undefined ? vx + rnd(-18, 18) : rnd(-70, 70),
        vy: vy !== undefined ? vy + rnd(-10, 10) : rnd(-160, -40),
        g: rnd(130, 200),
        life: rnd(4.5, 7.5),
        phase: rnd(0, 6.28),
        color: colors[(Math.random() * colors.length) | 0],
        w: Math.random() > 0.55 ? 2 : 1,
        h: Math.random() > 0.7 ? 2 : 1
      });
    }
  }

  function burstConfetti(n) {
    for (let i = 0; i < n; i++) {
      state.confetti.push({
        x: 256 + rnd(-35, 35),
        y: 203 + rnd(-11, 11),
        vx: rnd(-95, 95),
        vy: rnd(-210, -70),
        g: rnd(150, 230),
        life: rnd(5, 8),
        phase: rnd(0, 6.28),
        color: ['#ffd36e', '#ff9fbe', '#c9a7e8', '#fff1cf', '#8fd6c2', '#f3a26d'][(Math.random() * 6) | 0],
        w: Math.random() > 0.5 ? 2 : 1,
        h: Math.random() > 0.75 ? 2 : 1
      });
    }
  }

  /* ============================================================
     10. 光点检测 / 暗角
     ============================================================ */
  function detectBulbs() {
    try {
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(images.room, 0, 0);
      const data = g.getImageData(0, 0, W, 91).data;
      const cells = new Map();

      for (let y = 5; y < 83; y++) {
        for (let x = 8; x < W - 8; x++) {
          const i = (y * W + x) * 4;
          const r = data[i], gg = data[i + 1], b = data[i + 2];
          if (r > 224 && gg > 178 && b > 100 && r - b > 50) {
            const key = ((x / 9) | 0) + ',' + ((y / 9) | 0);
            let cell = cells.get(key);
            if (!cell) {
              cell = { n: 0, sx: 0, sy: 0 };
              cells.set(key, cell);
            }
            cell.n++;
            cell.sx += x;
            cell.sy += y;
          }
        }
      }

      const arr = [...cells.values()]
        .filter((c2) => c2.n >= 2)
        .map((c2) => ({ x: c2.sx / c2.n, y: c2.sy / c2.n, n: c2.n }))
        .sort((a, b) => b.n - a.n);

      const merged = [];
      for (const p of arr) {
        if (merged.every((q) => Math.hypot(q.x - p.x, q.y - p.y) > 7.3)) merged.push(p);
      }
      bulbs = merged.slice(0, 52);
      if (bulbs.length < 8) bulbs = FALLBACK_BULBS;
    } catch (e) {
      bulbs = FALLBACK_BULBS;
    }
  }

  function buildVignette() {
    vignette = document.createElement('canvas');
    vignette.width = W;
    vignette.height = H;
    const g = vignette.getContext('2d');
    const rg = g.createRadialGradient(W / 2, H * 0.47, H * 0.24, W / 2, H * 0.5, H * 0.82);
    rg.addColorStop(0, 'rgba(12,8,18,0)');
    rg.addColorStop(0.68, 'rgba(12,8,18,0.035)');
    rg.addColorStop(1, 'rgba(12,8,18,0.46)');
    g.fillStyle = rg;
    g.fillRect(0, 0, W, H);
  }

  /* ============================================================
     11. 热区
     ============================================================ */
  function setupHotspots() {
    dom.hotspots.innerHTML = '';
    HOTSPOTS.forEach((h) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hotspot';
      b.dataset.id = h.id;
      b.style.left = (h.x / W * 100) + '%';
      b.style.top = (h.y / H * 100) + '%';
      b.style.width = (h.w / W * 100) + '%';
      b.style.height = (h.h / H * 100) + '%';
      b.setAttribute('aria-label', h.label + '，' + h.hint);

      b.addEventListener('click', (e) => {
        e.stopPropagation();
        activate(h.id);
      });
      b.addEventListener('mouseenter', () => setHover(h.id, b));
      b.addEventListener('mouseleave', () => clearHover(h.id));
      b.addEventListener('focus', () => setHover(h.id, b));
      b.addEventListener('blur', () => clearHover(h.id));

      dom.hotspots.appendChild(b);
    });
    syncGirlHotspot();
  }

  function setHover(id, btn) {
    // 对话窗口打开时仍允许悬停提示；只有全屏覆盖层（相册/生日信/信息）才屏蔽
    if (state.openOverlays.size > 0) return;
    state.hoverId = id;
    const h = HOTSPOTS.find((x) => x.id === id);
    if (!h) return;
    dom.tooltip.textContent = h.label + ' · ' + h.hint;
    dom.tooltip.classList.add('show');

    const r = btn.getBoundingClientRect();
    const sr = dom.stage.getBoundingClientRect();
    const left = r.left - sr.left + r.width / 2;
    const top = r.top - sr.top - 6;
    const below = top < 30;
    dom.tooltip.classList.toggle('below', below);
    dom.tooltip.style.left = left + 'px';
    dom.tooltip.style.top = (below ? (r.bottom - sr.top + 8) : top) + 'px';
  }

  function clearHover(id) {
    if (state.hoverId !== id) return;
    state.hoverId = null;
    dom.tooltip.classList.remove('show');
  }

  function hideTooltip() {
    state.hoverId = null;
    dom.tooltip.classList.remove('show');
  }

  /* ============================================================
     12. 交互
     ============================================================ */
  function activate(id) {
    ensureAudio();
    startMusicIfWanted();
    dom.hint.classList.add('fade');
    if (state.openOverlays.size > 0) return;

    switch (id) {
      case 'cake': openCake(); break;
      case 'photos': openGallery(); break;
      case 'shelves':
        say('小酸', '书架上夹着一张车票：“温州南—保定东”');
        AudioEngine.sfx('paper');
        break;
      case 'desk':
        say('小酸', '小酸怎么玩完电脑不关，不乖嘞');
        break;
      case 'vinyl':
        turnMusicOn();
        break;
      case 'record':
        turnMusicOn();
        break;
      case 'gifts':
        spawnConfetti(28, 407, 240, 0, -107);
        AudioEngine.sfx('chime');
        say('小酸', '小酸觉得自己最值钱的东西就是他自己了\n所以他会一直陪着你的');
        break;
      case 'cat': petCat(); break;
      case 'window':
        state.shootAt = timeSec;
        say('小酸', '城市万家灯火，我会努力为你也点亮一盏');
        AudioEngine.sfx('chime');
        break;
      case 'bed':
        say('小酸', '温暖的被窝，今天睡觉会有小狗陪着吗～(^з^)～');
        break;
      case 'sofa':
        say('小酸', '慵懒的沙发，好像吃完饭一躺上去就会想睡觉(=^‥^=)');
        break;
      case 'plants':
        say('小酸', '它今天也长得很努力。你也是。');
        break;
      case 'lights':
        state.lightsOn = !state.lightsOn;
        AudioEngine.sfx('click');
        toast(state.lightsOn ? '灯串亮起来了' : '灯串熄灭了');
        break;
      case 'girl':
        girl.path = [];
        girl.target = null;
        say('小白', pick([
          '小酸小酸你在干嘛',
          '我21岁啦！(☆^ー^☆)',
          '今天要许什么愿望好呢(☆^O^☆)',
          '诸事顺利',
          '长大好快，一晃眼我就高高的了'
        ]));
        break;
      default: break;
    }
  }

  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

  function petCat() {
    const lines = [
      '它像爷爷家的小白手套吗',
      '我尽可能还原它了宝宝',
      '不过画画技术实在是堪忧o(〃＾▽＾〃)o'
    ];
    state.catPets++;
    spawnHearts(281, 139, 7);
    AudioEngine.sfx('meow');
    say('小酸', lines[(state.catPets - 1) % lines.length]);
  }

  /* ---------- 蛋糕仪式 ---------- */
  function openCake() {
    if (state.ritualBusy) return;
    if (state.cakeDone) {
      say('小酸', '蜡烛已经吹过了。还要再点一次吗？', [
        { label: '再点一次', action: relight }
      ]);
    } else {
      say('小酸', '生日快乐宝宝', [
        { label: '许愿，吹蜡烛', action: blowCandles }
      ]);
    }
  }

  function blowCandles() {
    state.ritualBusy = true;
    girl.path = [];
    girl.target = null;
    girl.pose = 'wish';
    closeDialog(true);
    AudioEngine.sfx('blow');
    state.dimTarget = 0.34;

    CANDLES.forEach((c, i) => {
      setTimeout(() => {
        state.candlesLit[i] = false;
        spawnSmoke(c.x, c.y - 2, 5);
        AudioEngine.sfx('puff');
      }, 200 + i * 190);
    });

    setTimeout(() => {
      state.cakeDone = true;
      state.phase = 'ending';
      girl.pose = 'cake';
      state.dimTarget = 0;
      state.lightTarget = 2.45;
      state.flash = 0.32;
      burstConfetti(140);
      state.confettiUntil = timeSec + 3.4;
      AudioEngine.sfx('chime');

      setTimeout(() => { state.lightTarget = 1.35; }, 1900);
      setTimeout(() => {
        openLetter();
        state.ritualBusy = false;
      }, 1550);
    }, 1450);
  }

  function relight() {
    state.cakeDone = false;
    state.phase = 'explore';
    girl.pose = 'idle';
    state.candlesLit = [true, true, true, true];
    state.dimTarget = 0;
    state.lightTarget = 1;
    AudioEngine.sfx('chime');
    toast('蜡烛又亮起来了');
  }

  /* ---------- 音乐 ---------- */
  // 统一的播放状态判断：MP3 模式优先，否则用合成 BGM
  function isMusicPlaying() {
    return state.useMp3 ? MusicPlayer.isPlaying() : AudioEngine.isPlaying();
  }

  function startMusicIfWanted() {
    if (!state.musicOn || isMusicPlaying()) { updateMusicBtn(); return; }
    if (state.useMp3 && MusicPlayer.hasSource()) MusicPlayer.play();
    else AudioEngine.startMusic();
    updateMusicBtn();
  }

  function turnMusicOn() {
    ensureAudio();
    state.musicOn = true;
    if (!isMusicPlaying()) {
      if (state.useMp3 && MusicPlayer.hasSource()) MusicPlayer.play();
      else AudioEngine.startMusic();
    }
    updateMusicBtn();
    save();
    say('小酸', '唱片里放的是《99》—TizzyT');
  }

  function toggleMusic(fromObject) {
    ensureAudio();
    if (isMusicPlaying()) {
      state.musicOn = false;
      if (state.useMp3) MusicPlayer.pause();
      else AudioEngine.stopMusic();
      updateMusicBtn();
      save();
      toast('音乐关掉了');
      return;
    }
    state.musicOn = true;
    if (state.useMp3 && MusicPlayer.hasSource()) MusicPlayer.play();
    else AudioEngine.startMusic();
    updateMusicBtn();
    save();
    if (fromObject) {
      say('小酸', '唱片里放的是《99》—TizzyT');
    } else {
      toast('音乐打开了');
    }
  }

  function updateMusicBtn() {
    if (!dom.btnMusic) return;
    const on = state.musicOn && isMusicPlaying();
    dom.btnMusic.classList.toggle('playing', on);
    dom.btnMusic.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  /* ============================================================
     13. 对话框
     ============================================================ */
  let dialogQueue = [];
  let dialogCurrent = null;
  let typeTimer = null;
  let typeFull = '';
  let typeIndex = 0;
  let typeDone = false;

  function say(name, text, buttons) {
    if (state.openOverlays.size > 0) return;
    // 新的一次点击应当立即接管对话，而不是排在上一段旁白后面
    if (dialogCurrent) closeDialog(true);
    dialogQueue.length = 0;
    dialogQueue.push({ name, text, buttons: buttons || [] });
    nextDialog();
  }

  function nextDialog() {
    if (dialogCurrent || dialogQueue.length === 0) return;
    const item = dialogQueue.shift();
    dialogCurrent = item;

    dom.dialog.classList.remove('hidden');
    requestAnimationFrame(() => dom.dialog.classList.add('show'));
    dom.dialogName.textContent = item.name || '小酸';
    dom.dialogActions.innerHTML = '';
    dom.dialogNext.style.display = '';
    dom.dialogNext.textContent = '继续';
    dom.dialogText.textContent = '';
    hideTooltip();
    state.hoverId = null;
    dom.hint.classList.add('fade');

    typeFull = item.text;
    typeIndex = 0;
    typeDone = false;
    clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      typeIndex++;
      dom.dialogText.textContent = typeFull.slice(0, typeIndex);
      if (typeIndex >= typeFull.length) {
        clearInterval(typeTimer);
        finishTyping();
      }
    }, 24);
  }

  function finishTyping() {
    if (!dialogCurrent) return;
    typeDone = true;
    dom.dialogText.textContent = typeFull;
    const buttons = dialogCurrent.buttons || [];
    if (buttons.length > 0) {
      dom.dialogNext.style.display = 'none';
      dom.dialogActions.innerHTML = '';
      buttons.forEach((b) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'primary-btn';
        btn.textContent = b.label;
        btn.addEventListener('click', () => {
          closeDialog(true);
          if (typeof b.action === 'function') b.action();
        });
        dom.dialogActions.appendChild(btn);
      });
    } else {
      dom.dialogNext.style.display = '';
      dom.dialogNext.textContent = dialogQueue.length ? '继续' : '知道了';
    }
  }

  function advanceDialog() {
    if (!dialogCurrent) return;
    if (!typeDone) {
      clearInterval(typeTimer);
      finishTyping();
      return;
    }
    closeDialog(false);
  }

  function closeDialog(silent) {
    clearInterval(typeTimer);
    dialogCurrent = null;
    dom.dialog.classList.remove('show');
    setTimeout(() => {
      if (!dialogCurrent) dom.dialog.classList.add('hidden');
    }, 180);
    if (!silent && dialogQueue.length > 0) {
      setTimeout(() => { if (!dialogCurrent) nextDialog(); }, 220);
    }
  }

  /* ============================================================
     14. 遮罩 / 回忆抽屉
     ============================================================ */
  function showOverlay(name) {
    const el = dom[name];
    if (!el) return;
    el.classList.remove('hidden');
    state.openOverlays.add(name);
    dom.hotspots.classList.add('paused');
    hideTooltip();
    dialogQueue = [];
    closeDialog(true);

    if (name === 'info') updateInfo();
  }

  function hideOverlay(name) {
    const el = dom[name];
    if (!el) return;
    el.classList.add('hidden');
    state.openOverlays.delete(name);
    if (state.openOverlays.size === 0) dom.hotspots.classList.remove('paused');
  }

  function openGallery() {
    renderGallery();
    showOverlay('gallery');
    AudioEngine.sfx('paper');
  }

  function openLetter() {
    showOverlay('letter');
    AudioEngine.sfx('chime');
  }

  function renderGallery() {
    if (!dom.galleryGrid) return;
    dom.galleryGrid.innerHTML = '';

    const items = MEMORIES.map((m) => ({
      key: m.key,
      // 用路径字符串兜底：即使预加载因超时失败，浏览器仍可按路径加载卡片图
      url: images[m.key] ? images[m.key].src : ASSET_FILES[m.key],
      fullUrl: images['full_' + m.key]
        ? images['full_' + m.key].src
        : (images[m.key] ? images[m.key].src : ASSET_FILES[m.key]),
      title: m.title,
      note: m.note
    }));

    const rots = [-2.2, 1.4, -1.1, 2.1, -1.6, 1.8];
    items.forEach((item, i) => {
      const fig = document.createElement('figure');
      fig.className = 'polaroid' + (state.photosRead.has(item.key) ? ' read' : '');
      fig.tabIndex = 0;
      fig.style.setProperty('--r', rots[i % rots.length] + 'deg');
      fig.innerHTML =
        '<span class="read-dot"></span>' +
        '<img src="' + item.url + '" alt="' + escapeHtml(item.title) + '" draggable="false">' +
        '<figcaption><strong>' + escapeHtml(item.title) + '</strong>' +
        '<span>' + escapeHtml(item.note) + '</span></figcaption>';

      const open = () => {
        state.photosRead.add(item.key);
        fig.classList.add('read');
        openLightbox(item);
        AudioEngine.sfx('paper');
        save();
      };
      fig.addEventListener('click', open);
      fig.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
      dom.galleryGrid.appendChild(fig);
    });
  }

  function openLightbox(item) {
    dom.lightboxImg.src = item.fullUrl || item.url;
    dom.lightboxImg.alt = item.title;
    dom.lightboxCap.innerHTML = '<strong>' + escapeHtml(item.title) + '</strong> · ' + escapeHtml(item.note);
    showOverlay('lightbox');
  }

  /* ============================================================
     15. 精度面板
     ============================================================ */
  function updateInfo() {
    if (!dom.infoList) return;
    const integer = Math.abs(scale - Math.round(scale)) < 0.001;
    const rows = [
      ['设计分辨率', W + ' × ' + H],
      ['显示尺寸', cssW + ' × ' + cssH],
      ['画布后备', screen ? (screen.width + ' × ' + screen.height) : '—'],
      ['缩放倍率', scale.toFixed(2) + '× ' + (integer ? '· 整数' : '· 非整数')],
      ['设备像素比', String(dpr)],
      ['底图处理', '1536×1024 → 512×320 · 96 色'],
      ['渲染管线', 'Canvas 2D · 最近邻'],
      ['可交互热区', String(HOTSPOTS.length)],
      ['实时帧率', state.fps + ' FPS']
    ];
    dom.infoList.innerHTML = rows.map(([k, v]) => '<dt>' + k + '</dt><dd>' + v + '</dd>').join('');
    const dds = dom.infoList.querySelectorAll('dd');
    if (dds.length) dds[dds.length - 1].id = 'info-fps';
  }

  function updateFps() {
    const el = document.getElementById('info-fps');
    if (el) el.textContent = state.fps + ' FPS';
  }

  /* ============================================================
     16. 存档
     ============================================================ */
  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        read: [...state.photosRead],
        musicOn: state.musicOn
      }));
    } catch (e) { /* 忽略隐私模式或配额问题 */ }
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (Array.isArray(d.read)) d.read.forEach((k) => state.photosRead.add(k));
      if (typeof d.musicOn === 'boolean') state.musicOn = d.musicOn;
    } catch (e) { /* 忽略 */ }
  }

  /* ============================================================
     17. Toast
     ============================================================ */
  let toastTimer = null;
  function toast(msg, ms) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove('show'), ms || 2200);
  }

  /* ============================================================
     18. 事件绑定
     ============================================================ */
  function bindStaticEvents() {
    dom.btnMusic.addEventListener('click', () => toggleMusic(false));
    dom.btnInfo.addEventListener('click', () => {
      updateInfo();
      showOverlay('info');
      AudioEngine.sfx('click');
    });

    dom.dialogNext.addEventListener('click', advanceDialog);
    dom.dialogClose.addEventListener('click', (e) => {
      e.stopPropagation();
      dialogQueue = [];
      closeDialog(true);
      AudioEngine.sfx('click');
    });
    dom.screen.addEventListener('pointerdown', handleScenePointer);
    dom.screen.addEventListener('contextmenu', (e) => e.preventDefault());
    dom.letter.addEventListener('click', (e) => {
      if (e.target === dom.letter) hideOverlay('letter');
    });
    dom.lightbox.addEventListener('click', (e) => {
      if (e.target === dom.lightbox) hideOverlay('lightbox');
    });

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-close');
        hideOverlay(name);
        AudioEngine.sfx('click');
      });
    });

    dom.optInt.addEventListener('change', () => {
      state.integerScale = dom.optInt.checked;
      layout();
      updateInfo();
      toast(state.integerScale ? '已切换为整数倍缩放' : '已切换为填满窗口');
    });

    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 90);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!dom.lightbox.classList.contains('hidden')) hideOverlay('lightbox');
        else if (!dom.gallery.classList.contains('hidden')) hideOverlay('gallery');
        else if (!dom.info.classList.contains('hidden')) hideOverlay('info');
        else if (!dom.letter.classList.contains('hidden')) hideOverlay('letter');
        else if (dialogCurrent) closeDialog(false);
      }
    });

    const unlock = () => { ensureAudio(); };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });

    // 手机切到后台/锁屏再回来：浏览器会挂起音频与 AudioContext，
    // 这里在回到前台时恢复之前正在播放的音乐，避免长时间卡顿/静音。
    let wasPlayingBeforeHide = false;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        wasPlayingBeforeHide = isMusicPlaying();
        pauseRenderLoop();                 // 后台停止渲染，省电省 CPU
      } else {
        resumeRenderLoop();                // 回到前台恢复渲染
        if (wasPlayingBeforeHide) {
          wasPlayingBeforeHide = false;
          // 恢复被系统挂起的 AudioContext（合成音效/BGM 用）
          AudioEngine.resume();
          // 用短延时等待浏览器解除音频限制后再恢复播放
          setTimeout(() => {
            if (state.musicOn && !isMusicPlaying()) startMusicIfWanted();
          }, 120);
        }
      }
    });
    // iOS 从后台返回有时只触发 pageshow，不触发 visibilitychange
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) resumeRenderLoop();
      if (e.persisted && state.musicOn && !isMusicPlaying()) {
        AudioEngine.resume();
        setTimeout(() => {
          if (state.musicOn && !isMusicPlaying()) startMusicIfWanted();
        }, 120);
      }
    });
  }

  /* ============================================================
     19. 调试入口（预览用）
     ============================================================ */
  function applyHash() {
    const h = location.hash.replace('#', '');
    if (!h) return;
    setTimeout(() => {
      if (h === 'gallery') openGallery();
      else if (h === 'info') { updateInfo(); showOverlay('info'); }
      else if (h === 'letter') showOverlay('letter');
      else if (h === 'lightbox') openLightbox({
        url: images.cake.src, title: MEMORIES[1].title, note: MEMORIES[1].note
      });
      else if (h === 'ending') {
        state.phase = 'ending';
        state.cakeDone = true;
        state.candlesLit = [false, false, false, false];
        state.lightTarget = 1.35;
        burstConfetti(80);
        state.confettiUntil = timeSec + 2;
        state.flash = 0.25;
      } else if (h === 'night') {
        state.lightsOn = false;
      }
    }, 600);
  }

  /* ============================================================
     20. 音频
     ============================================================ */
  const AudioEngine = (() => {
    let ac = null;
    let master = null;
    let musicBus = null;
    let delay = null;
    let playing = false;
    let timer = null;
    let next = 0;
    let step = 0;
    let available = true;

    const BPM = 76;
    const BEAT = 60 / BPM;
    const BAR = BEAT * 4;
    const CHORDS = [
      [53, 57, 60, 64], // Fmaj7
      [48, 52, 55, 59], // Cmaj7
      [50, 53, 57, 60], // Dm7
      [46, 50, 53, 57]  // Bbmaj7
    ];
    const MELODY = [72, 76, 79, 76, 74, 72, 67, 72, 69, 72, 77, 76, 74, 70, 67, 62];

    function midi(n) { return 440 * Math.pow(2, (n - 69) / 12); }

    function init() {
      if (ac || !available) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { available = false; return; }
        ac = new AC();
        master = ac.createGain();
        master.gain.value = 0.72;
        master.connect(ac.destination);

        musicBus = ac.createGain();
        musicBus.gain.value = 0.0001;
        musicBus.connect(master);

        delay = ac.createDelay(1.0);
        delay.delayTime.value = 0.29;
        const fb = ac.createGain();
        fb.gain.value = 0.28;
        const wet = ac.createGain();
        wet.gain.value = 0.3;
        delay.connect(fb);
        fb.connect(delay);
        delay.connect(wet);
        wet.connect(musicBus);
      } catch (e) {
        available = false;
      }
    }

    function tone(freq, at, dur, vol, type, dest) {
      if (!ac) return;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, at);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g);
      g.connect(dest || musicBus);
      if (delay) g.connect(delay);
      o.start(at);
      o.stop(at + dur + 0.05);
    }

    function noise(at, dur, vol, cutoff, dest, sweepDown) {
      if (!ac) return;
      const len = Math.max(1, Math.floor(ac.sampleRate * dur));
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource();
      src.buffer = buf;
      const f = ac.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(cutoff, at);
      if (sweepDown) f.frequency.exponentialRampToValueAtTime(180, at + dur);
      const g = ac.createGain();
      g.gain.setValueAtTime(vol, at);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      src.connect(f);
      f.connect(g);
      g.connect(dest || master);
      src.start(at);
      src.stop(at + dur);
    }

    function scheduleBar(at) {
      if (!ac) return;
      const chord = CHORDS[step % CHORDS.length];

      // 低音
      tone(midi(chord[0] - 12), at, BAR * 0.9, 0.085, 'triangle');
      tone(midi(chord[0] - 12), at + BEAT * 2, BAR * 0.42, 0.05, 'triangle');

      // 八分音符琶音
      const pattern = [0, 1, 2, 3, 2, 1, 2, 3];
      for (let i = 0; i < 8; i++) {
        tone(midi(chord[pattern[i]] + 12), at + i * BEAT / 2, BEAT * 0.52, 0.036, 'sine');
      }

      // 主旋律
      const m = MELODY[step % MELODY.length];
      tone(midi(m), at + BEAT * 0.5, BEAT * 1.35, 0.042, 'triangle');
      tone(midi(m + 12), at + BEAT * 2.5, BEAT * 0.85, 0.02, 'sine');

      // 很轻的和声垫
      chord.forEach((n) => tone(midi(n), at, BAR * 0.95, 0.009, 'triangle'));

      step++;
    }

    function scheduler() {
      if (!ac || !playing) return;
      while (next < ac.currentTime + 0.26) {
        scheduleBar(next);
        next += BAR;
      }
    }

    function startMusic() {
      // 没有真实用户手势时不要创建 AudioContext，避免浏览器警告
      if (navigator.userActivation && !navigator.userActivation.isActive) return;
      init();
      if (!ac) return;
      if (ac.state === 'suspended') ac.resume();
      if (playing) return;
      playing = true;
      step = 0;
      next = ac.currentTime + 0.08;
      musicBus.gain.cancelScheduledValues(ac.currentTime);
      musicBus.gain.setValueAtTime(0.0001, ac.currentTime);
      musicBus.gain.exponentialRampToValueAtTime(0.15, ac.currentTime + 1.4);
      scheduler();
      clearInterval(timer);
      timer = setInterval(scheduler, 80);
      updateMusicBtn();
    }

    function stopMusic() {
      if (!ac) return;
      playing = false;
      clearInterval(timer);
      musicBus.gain.cancelScheduledValues(ac.currentTime);
      musicBus.gain.setTargetAtTime(0.0001, ac.currentTime, 0.18);
      updateMusicBtn();
    }

    function sfx(kind) {
      if (!ac) return;
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + 0.01;

      switch (kind) {
        case 'click':
          tone(760, t, 0.045, 0.035, 'square', master);
          break;
        case 'paper':
          noise(t, 0.16, 0.03, 2600, master);
          break;
        case 'blow':
          noise(t, 0.62, 0.05, 900, master, true);
          break;
        case 'puff':
          noise(t, 0.18, 0.02, 500, master, true);
          break;
        case 'chime':
          [72, 76, 79, 84].forEach((n, i) => tone(midi(n), t + i * 0.085, 0.55, 0.035, 'sine', master));
          break;
        case 'meow':
          meow(t);
          break;
        default:
          break;
      }
    }

    function meow(t) {
      if (!ac) return;
      const o = ac.createOscillator();
      const g = ac.createGain();
      const lfo = ac.createOscillator();
      const lg = ac.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(690, t);
      o.frequency.linearRampToValueAtTime(910, t + 0.1);
      o.frequency.linearRampToValueAtTime(540, t + 0.34);
      lfo.frequency.value = 22;
      lg.gain.value = 16;
      lfo.connect(lg);
      lg.connect(o.frequency);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      o.connect(g);
      g.connect(master);
      o.start(t);
      lfo.start(t);
      o.stop(t + 0.42);
      lfo.stop(t + 0.42);
    }

    // 恢复被手机系统挂起的音频上下文（切后台/锁屏后）
    function resume() {
      if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
    }

    return {
      init,
      resume,
      startMusic,
      stopMusic,
      sfx,
      isPlaying: () => playing
    };
  })();

  function ensureAudio() {
    if (navigator.userActivation && !navigator.userActivation.isActive) return;
    AudioEngine.init();
    updateMusicBtn();
  }

  /* ============================================================
     20b. MP3 播放器 + LRC 歌词同步
     ============================================================ */
  const MusicPlayer = (() => {
    let audio = null;          // HTMLAudioElement
    let lines = [];            // [{ t: 秒, text }]
    let activeIdx = -1;
    let objectUrl = null;      // 用户所选文件创建的 URL，切歌时回收
    let lrcUrl = null;
    let ready = false;
    let pendingName = '';

    function ensureElement() {
      if (audio) return audio;
      audio = new Audio();
      audio.preload = 'auto';
      audio.loop = true;
      audio.volume = 0.55;
      audio.addEventListener('ended', () => {
        if (state.musicOn && state.useMp3) { /* loop=true 时通常不会触发 */ }
      });
      // 时间更新驱动歌词
      audio.addEventListener('timeupdate', syncLyrics);
      audio.addEventListener('seeked', syncLyrics);
      audio.addEventListener('play', () => {
        state.musicOn = true;
        updateMusicBtn();
        if (dom.lyricsState) dom.lyricsState.textContent = '♪';
      });
      audio.addEventListener('pause', () => {
        updateMusicBtn();
        if (dom.lyricsState) dom.lyricsState.textContent = '❚❚';
      });
      return audio;
    }

    // 解析 LRC：支持 [mm:ss]、[mm:ss.xx]、多时间戳行
    function parseLRC(text) {
      const out = [];
      const re = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
      String(text || '').split(/\r?\n/).forEach((raw) => {
        const times = [];
        let m;
        re.lastIndex = 0;
        while ((m = re.exec(raw)) !== null) {
          const min = parseInt(m[1], 10);
          const sec = parseInt(m[2], 10);
          const frac = m[3] ? parseInt(m[3], 10) / Math.pow(10, m[3].length) : 0;
          times.push(min * 60 + sec + frac);
        }
        if (!times.length) return;
        const content = raw.replace(re, '').trim();
        if (!content) return;
        times.forEach((t) => out.push({ t, text: content }));
      });
      out.sort((a, b) => a.t - b.t);
      return out;
    }

    function load(track) {
      ensureElement();
      if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
      if (lrcUrl) { URL.revokeObjectURL(lrcUrl); lrcUrl = null; }

      let src = track.src;
      if (track.file) {
        src = URL.createObjectURL(track.file);
        objectUrl = src;
      }
      audio.src = src;
      audio.load();

      // 切歌：重置歌词状态并重建列表，绝不残留上一首的高亮
      resetLyrics();
      const lrcText = track.lrcText ||
        (Array.isArray(track.lrc) ? track.lrc.join('\n') : (typeof track.lrc === 'string' ? track.lrc : ''));
      if (lrcText) setLyrics(lrcText);

      pendingName = track.name || '未知曲目';
      if (dom.trackName) dom.trackName.textContent = pendingName;
      ready = true;
      state.useMp3 = true;

      return audio.play().then(() => {
        state.musicOn = true;
        save();
        updateMusicBtn();
        return true;
      }).catch(() => {
        // 自动播放被拦截：保持暂停，等用户点音乐按钮
        updateMusicBtn();
        return false;
      });
    }

    function setLyrics(text) {
      lines = parseLRC(text);
      resetRender();
      if (lines.length && dom.lyrics) dom.lyrics.classList.add('show');
      syncLyrics();
    }

    function resetLyrics() {
      lines = [];
      activeIdx = -1;
      resetRender();
      if (dom.lyrics) dom.lyrics.classList.remove('show');
    }

    function resetRender() {
      if (dom.lyricsLines) dom.lyricsLines.innerHTML = '';
    }

    function syncLyrics() {
      if (!dom.lyricsLines || !lines.length) return;
      if (!audio || !state.useMp3) return;
      const t = audio.currentTime || 0;

      let idx = -1;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].t <= t + 0.08) idx = i;
        else break;
      }
      if (idx < 0) idx = 0;

      // 首帧或索引变化时才重建/移动，避免每 250ms 重排 DOM
      if (idx === activeIdx && dom.lyricsLines.children.length) return;
      activeIdx = idx;

      const VIEW = 3;                       // 中间为当前行，上下各一行
      const start = Math.max(0, idx - 1);
      const end = Math.min(lines.length - 1, idx + 1);
      let html = '<div class="lyrics-viewport">';
      for (let i = start; i <= end; i++) {
        const isActive = i === idx;
        const meta = /^(制作人|作词|作曲|编曲|吉他|和声|录音|音频|混音|母带)/.test(lines[i].text);
        html += '<div class="lyrics-line' + (isActive ? ' active' : '') + (meta ? ' meta' : '') + '">' +
          escapeHtml(lines[i].text) + '</div>';
      }
      html += '</div>';
      dom.lyricsLines.innerHTML = html;

      // 让当前行垂直居中：容器高度 = 1 行；viewport 上移 (idx - start) 行
      const vp = dom.lyricsLines.querySelector('.lyrics-viewport');
      if (vp) {
        const lineH = (idx - start) * 100 / (end - start + 1);
        vp.style.transform = 'translateY(-' + lineH.toFixed(2) + '%)';
      }
    }

    function play() {
      ensureElement();
      if (!ready) return load(DEFAULT_TRACK);
      return audio.play().then(() => true).catch(() => false);
    }

    function pause() {
      if (audio) audio.pause();
    }

    function isPlaying() {
      return !!(audio && !audio.paused && !audio.ended);
    }

    function stop() {
      if (audio) { audio.pause(); audio.currentTime = 0; }
      activeIdx = -1;
      resetRender();
    }

    function name() { return pendingName || DEFAULT_TRACK.name; }
    function hasSource() { return ready && !!audio && !!audio.src; }

    // 用户选择本地 MP3 / LRC
    function loadUserFiles(mp3File, lrcFile) {
      const track = {
        name: mp3File ? mp3File.name.replace(/\.[^.]+$/, '') : name(),
        file: mp3File || null,
        src: mp3File ? null : (audio ? audio.src : DEFAULT_TRACK.src),
        lrcText: null
      };
      if (lrcFile) {
        return lrcFile.text().then((txt) => {
          track.lrcText = txt;
          if (!mp3File) {
            // 只换歌词：不清空音频，仅重置歌词并重播
            audio.pause();
            setLyrics(txt);
            return audio.play().then(() => true).catch(() => false);
          }
          return load(track);
        });
      }
      return load(track);
    }

    return {
      load, setLyrics, resetLyrics, play, pause, stop,
      isPlaying, hasSource, name, loadUserFiles,
      parseLRC,
      get audio() { return audio; }
    };
  })();

  // 调试钩子：方便预览时检查状态，不影响正常游玩
  window.__room = {
    state, girl, moveTo, findPath, closeDialog, openGallery, openLetter, blowCandles,
    music: {
      load: (t) => MusicPlayer.load(t),
      setLyrics: (t) => MusicPlayer.setLyrics(t),
      parseLRC: (t) => MusicPlayer.parseLRC(t),
      play: () => MusicPlayer.play(),
      pause: () => MusicPlayer.pause(),
      hasSource: () => MusicPlayer.hasSource(),
      name: () => MusicPlayer.name(),
      audio: () => MusicPlayer.audio,
      defaultTrack: DEFAULT_TRACK
    }
  };

})();
