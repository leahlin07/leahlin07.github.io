/* =========================================================
   Stitch Canton — 网站所有文字内容都在这个文件里
   ---------------------------------------------------------
   三语说明：
   - 网站有 EN（英文）/ 中文 / 日文 三种语言，默认打开是英文。
   - I18N 里是"界面文字"（导航、标题、按钮、项目介绍等）。
   - WORKS 里每一份作品：
       id / image / ratio / date 是通用的，三种语言共用，只写一次；
       i18n 里面的 en / zh / ja 只需要填三种语言的标题和地点。
   - 怎么加一份作品：复制一整块 {...}（从 { 到 }），粘贴到 ] 前面，
     注意两块之间要有英文逗号 , 。里面的 en / zh / ja 三块都要填。
   - 换图片：把照片放进 assets/works/ 文件夹，把 image 改成
     "assets/works/你的文件名.jpg"，竖图 ratio 用 "3:4"，横图用 "4:3"。
   提示：引号一律用英文的 " "，不要用中文的 “ ”。
   ========================================================= */

// 站点固定信息（三语共用）
window.SITE = {
  title: "Stitch Canton",
  author: "Leah / 棱长总和"
};

// 界面文字（三种语言）
window.I18N = {
  en: {
    docTitle: "Stitch Canton — Urban Cracks & Patches",
    docDesc: "An alien's gaze on the overlooked corners of Guangzhou: urban cracks and patches.",
    brandAria: "Back to top",
    navAria: "Main navigation",
    langAria: "Language",
    navHome: "Home",
    navArchive: "Archive",
    navAbout: "About",
    heroKicker: "FIELD ARCHIVE  /  001—∞",
    heroSub: "URBAN CRACKS & PATCHES · AN ALIEN'S GAZE",
    heroIntro: "From an alien's point of view, observing the corners of Guangzhou that usually go unnoticed. Wherever the city cracks, someone stitches it back together — this is the archive of those cracks and patches.",
    markAlt: "Eye and cracks mark",
    scrollCue: "EXPLORE ARCHIVE",
    archiveKicker: "02 / ARCHIVE",
    archiveTitle: "Research Archive",
    archiveDesc: "Each photograph is a field observation. Click a thumbnail to open the full dossier.",
    aboutKicker: "03 / ABOUT",
    aboutTitle: "About the Project",
    aboutText: "This is a visual archive of \"urban cracks and patches\". We look at Guangzhou through the eyes of an outsider: cracks in walls, repairs on roads, notices pasted over and over under the arcades. Small as they are, they record how a city is worn down by time and gently stitched back together by everyday life.",
    fieldAuthor: "FIELD AUTHOR",
    specLocationLabel: "LOCATION",
    specLocationValue: "Guangzhou, China",
    specArchiveLabel: "ARCHIVE",
    specArchiveValue: "Urban cracks & patches",
    footerNote: "Urban cracks & patches · An alien's gaze · Guangzhou",
    backToTop: "BACK TO TOP ↑",
    viewDossier: "VIEW DOSSIER",
    viewAria: "Open dossier",
    archiveLabel: "ARCHIVE",
    modalClose: "Close dialog",
    modalDate: "Date taken",
    modalTime: "Time taken",
    modalLocation: "Location",
    modalRatio: "Ratio",
    modalTags: "Keywords",
    fieldNote: "FIELD NOTE / MY THOUGHTS",
    prev: "← PREV",
    next: "NEXT →",
    emptyGallery: "No archives yet. Add a work in content.js.",
    expandArchives: "Explore other archives found during observation",
    collapseArchives: "Hide other archives",
    socialKicker: "FOLLOW THE FIELD NOTES",
    socialLabel: "XIAOHONGSHU / RED",
    socialHint: "Scan the QR code to find me on Xiaohongshu",
    qrAlt: "Xiaohongshu QR code"
  },

  zh: {
    docTitle: "Stitch Canton — 城市裂隙与补丁",
    docDesc: "以外星人的视角观察广州那些平常不被注意到的角落：城市裂隙与补丁。",
    brandAria: "返回首页",
    navAria: "主导航",
    langAria: "语言",
    navHome: "首页",
    navArchive: "档案",
    navAbout: "关于",
    heroKicker: "田野档案 / 001—∞",
    heroSub: "城市裂隙与补丁 · 外星人视点",
    heroIntro: "以外星人的视角，观察广州那些平常不被注意到的角落。城市裂开的地方，总有人把它缝起来——这里是这些裂隙与补丁的研究档案。",
    markAlt: "眼睛与裂隙标记",
    scrollCue: "浏览档案",
    archiveKicker: "02 / 档案",
    archiveTitle: "研究档案",
    archiveDesc: "每一张照片都是一次观察记录。点击缩略图，展开完整档案。",
    aboutKicker: "03 / 关于",
    aboutTitle: "关于项目",
    aboutText: "这是一份关于「城市裂隙与补丁」的视觉档案。我们用外来者的目光重新打量广州：墙角的裂缝、路面的修补、骑楼下被反复粘贴的告示。它们很小，却记录着一座城市如何被时间磨损，又如何被日常温柔地缝补。",
    fieldAuthor: "记录者",
    specLocationLabel: "地点",
    specLocationValue: "中国 · 广州",
    specArchiveLabel: "主题",
    specArchiveValue: "城市裂隙与补丁",
    footerNote: "城市裂隙与补丁 · 外星人视点 · 广州",
    backToTop: "回到顶部 ↑",
    viewDossier: "查看档案",
    viewAria: "打开档案",
    archiveLabel: "档案编号",
    modalClose: "关闭弹窗",
    modalDate: "拍摄时间",
    modalTime: "拍摄时刻",
    modalLocation: "拍摄地点",
    modalRatio: "画面比例",
    modalTags: "观察关键词",
    fieldNote: "FIELD NOTE / 我的想法",
    prev: "← 上一份",
    next: "下一份 →",
    emptyGallery: "档案还没有内容。请在 content.js 里添加第一份作品。",
    expandArchives: "探索观察中所得的其他档案",
    collapseArchives: "收起其他档案",
    socialKicker: "关注我的观察笔记",
    socialLabel: "小红书",
    socialHint: "扫描二维码，在小红书找到我",
    qrAlt: "小红书账号二维码"
  },

  ja: {
    docTitle: "Stitch Canton — 都市の裂け目と補綴",
    docDesc: "異星人の視点から、広州の普段は見落とされる隅々を観察する：都市の裂け目と補綴。",
    brandAria: "トップへ戻る",
    navAria: "メインナビゲーション",
    langAria: "言語",
    navHome: "ホーム",
    navArchive: "アーカイブ",
    navAbout: "概要",
    heroKicker: "フィールド記録  /  001—∞",
    heroSub: "都市の裂け目と補綴 · 異星人のまなざし",
    heroIntro: "異星人の視点から、広州の普段は見落とされる隅々を観察する。裂け目が生まれた場所には、必ず誰かが縫い合わせている——ここはその裂け目と補綴の研究記録である。",
    markAlt: "目と裂け目のマーク",
    scrollCue: "記録を見る",
    archiveKicker: "02 / アーカイブ",
    archiveTitle: "研究アーカイブ",
    archiveDesc: "一枚の写真が一回の観察記録。サムネイルをクリックすると完全な記録が開きます。",
    aboutKicker: "03 / 概要",
    aboutTitle: "プロジェクトについて",
    aboutText: "これは「都市の裂け目と補綴」に関する視覚的な記録である。異星人の眼で広州を見つめる——壁のひび、路面の補修、騎楼の下に何度も貼り重ねられた貼り紙。それらは小さいながら、都市が時間によってすり減り、日常によって優しく縫い合わされてきたことを記録している。",
    fieldAuthor: "記録者",
    specLocationLabel: "場所",
    specLocationValue: "中国・広州",
    specArchiveLabel: "テーマ",
    specArchiveValue: "都市の裂け目と補綴",
    footerNote: "都市の裂け目と補綴 · 異星人の視点 · 広州",
    backToTop: "トップへ ↑",
    viewDossier: "記録を見る",
    viewAria: "記録を開く",
    archiveLabel: "記録番号",
    modalClose: "閉じる",
    modalDate: "撮影日",
    modalTime: "撮影時刻",
    modalLocation: "撮影場所",
    modalRatio: "比率",
    modalTags: "キーワード",
    fieldNote: "FIELD NOTE / 私の考え",
    prev: "← 前へ",
    next: "次へ →",
    emptyGallery: "まだ記録がありません。content.js に作品を追加してください。",
    expandArchives: "観察の中で見つかった他の記録を探索する",
    collapseArchives: "他の記録を隠す",
    socialKicker: "観察ノートをフォロー",
    socialLabel: "小红书（RED）",
    socialHint: "QRコードをスキャンして、小红书で私を見つけてください",
    qrAlt: "小红书アカウントのQRコード"
  }
};

// 作品档案列表（示例内容，请替换成你自己的照片和想法）
// 作品档案 01—84：编号 / 日期 / 时间 / 地点 / 标题来自 works.docx；已去掉想法等额外内容。
window.WORKS = [
  {
    id: "01",
    image: "assets/works/01.jpg",
    ratio: "4:3",
    date: "2026/12/16",
    time: "12:55",
    i18n: {
      en: {
        title: "A colorful manhole cover",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "五彩缤纷的井盖",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "色とりどりのマンホール蓋",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "02",
    image: "assets/works/02.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "10:31",
    i18n: {
      en: {
        title: "New life in broken bricks",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "断裂砖块中的新生命",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "破れたレンガの中の新しい命",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "03",
    image: "assets/works/03.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "10:30",
    i18n: {
      en: {
        title: "The red fire hydrant and the moss between the brick gaps",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "红色消防栓和砖缝间的青苔",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "赤い消火栓とレンガの隙間の苔",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "04",
    image: "assets/works/04.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "10:26",
    i18n: {
      en: {
        title: "A worn slop",
        location: "SCUT teaching area"
      },
      zh: {
        title: "被磨损的斜坡",
        location: "华南理工大学教学区"
      },
      ja: {
        title: "摩耗されたスロープ",
        location: "華南理工大学教育エリア"
      }
    }
  },
  {
    id: "05",
    image: "assets/works/05.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "10:31",
    i18n: {
      en: {
        title: "Green in the brick gaps",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "砖缝间的绿色",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "レンガの隙間の緑",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "06",
    image: "assets/works/06.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "10:32",
    i18n: {
      en: {
        title: "Greenery in the gaps of cement",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "水泥缝间的绿色",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "セメントの隙間の緑",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "07",
    image: "assets/works/07.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "11:18",
    i18n: {
      en: {
        title: "The protrusion by the escalator and the reflection on the wall",
        location: "Guangzhou Metro Chebeinan Station"
      },
      zh: {
        title: "扶梯边的凸起和墙面上的倒影",
        location: "广州地铁车陂南站"
      },
      ja: {
        title: "エスカレーター脇の突起と壁面の映り込み",
        location: "広州地下鉄車陂南駅"
      }
    }
  },
  {
    id: "08",
    image: "assets/works/08.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "13:59",
    i18n: {
      en: {
        title: "Unnatural floor tiles",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "突兀的地砖",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "不自然な床タイル",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "09",
    image: "assets/works/09.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "14:08",
    i18n: {
      en: {
        title: "Distinctive floor tile patterns",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "有个性的地砖花纹",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "個性的な床タイルの柄",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "10",
    image: "assets/works/10.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "14:46",
    i18n: {
      en: {
        title: "Creative arrangement",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "有创造性的布置",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "創造的な配置",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "11",
    image: "assets/works/11.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "14:52",
    i18n: {
      en: {
        title: "The expression formed by the reflection of the price sign",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "价格牌反光形成的表情",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "価格札の反射による表情",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "12",
    image: "assets/works/12.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "15:54",
    i18n: {
      en: {
        title: "The black and white keys on the ground",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "地面上的黑白键",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "地面の白黒鍵盤",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "13",
    image: "assets/works/13.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "16:10",
    i18n: {
      en: {
        title: "Tilted warning sign",
        location: "Guangzhou Metro Sanxi Station"
      },
      zh: {
        title: "歪斜的警示牌",
        location: "广州地铁三溪站"
      },
      ja: {
        title: "傾いた警告標識",
        location: "広州地下鉄三渓駅"
      }
    }
  },
  {
    id: "14",
    image: "assets/works/14.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "16:13",
    i18n: {
      en: {
        title: "Broken bricks",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "破损的砖块",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "壊れたレンガ",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "15",
    image: "assets/works/15.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:10",
    i18n: {
      en: {
        title: "Warning sign reinforced with tape",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "被胶带加固的警示牌",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "テープで補強された警告看板",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "16",
    image: "assets/works/16.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:21",
    i18n: {
      en: {
        title: "Mysterious Eaves",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "神秘的屋檐",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "神秘的な屋根",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "17",
    image: "assets/works/17.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:23",
    i18n: {
      en: {
        title: "Monument sign",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "精神堡垒",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "モニュメントサイン",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "18",
    image: "assets/works/18.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "16:24",
    i18n: {
      en: {
        title: "Damaged water horse",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "破损的水马",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "破損したウォーターバリア",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "19",
    image: "assets/works/19.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:25",
    i18n: {
      en: {
        title: "Lifesaving appliance",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "救生设施",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "救命設備",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "20",
    image: "assets/works/20.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "16:31",
    i18n: {
      en: {
        title: "Golden sculpture",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "金色雕塑",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "金色の彫刻",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "21",
    image: "assets/works/21.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:32",
    i18n: {
      en: {
        title: "Rain protection facilities at pipe connections",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "管道连接处的避雨设施",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "配管接続部の雨よけ施設",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "22",
    image: "assets/works/22.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:42",
    i18n: {
      en: {
        title: "Three-color floor tiles",
        location: "YUZHU TIME Shopping Center"
      },
      zh: {
        title: "三色地砖",
        location: "YUZHU TIME 购物中心"
      },
      ja: {
        title: "三色の床タイル",
        location: "YUZHU TIME ショッピングセンター"
      }
    }
  },
  {
    id: "23",
    image: "assets/works/23.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:47",
    i18n: {
      en: {
        title: "Five rivets",
        location: "Guangzhou Metro Sanxi Station"
      },
      zh: {
        title: "五个铆钉",
        location: "广州地铁三溪站"
      },
      ja: {
        title: "五つのリベット",
        location: "広州地下鉄三渓駅"
      }
    }
  },
  {
    id: "24",
    image: "assets/works/24.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:49",
    i18n: {
      en: {
        title: "The “water ripples” on the door",
        location: "Guangzhou Metro Sanxi Station"
      },
      zh: {
        title: "门上的“水波纹”",
        location: "广州地铁三溪站"
      },
      ja: {
        title: "ドアの「水の波紋」です",
        location: "広州地下鉄三渓駅"
      }
    }
  },
  {
    id: "25",
    image: "assets/works/25.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "16:52",
    i18n: {
      en: {
        title: "Creative arrangement",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "有创意的布置",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "クリエイティブな配置",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "26",
    image: "assets/works/26.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "17:34",
    i18n: {
      en: {
        title: "Grid-like wear",
        location: "M·LIVE Shopping Center"
      },
      zh: {
        title: "网格状的磨损",
        location: "M·LIVE 购物中心"
      },
      ja: {
        title: "格子状の摩耗",
        location: "M·LIVE ショッピングセンター"
      }
    }
  },
  {
    id: "27",
    image: "assets/works/27.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "18:01",
    i18n: {
      en: {
        title: "Tile gaps in different colors",
        location: "Guangzhou Metro Sanxi Station"
      },
      zh: {
        title: "不同颜色的瓷砖缝隙",
        location: "广州地铁三溪站"
      },
      ja: {
        title: "異なる色のタイル目地",
        location: "広州地下鉄三渓駅"
      }
    }
  },
  {
    id: "28",
    image: "assets/works/28.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "21:23",
    i18n: {
      en: {
        title: "Control panel",
        location: "SCUT teaching area"
      },
      zh: {
        title: "控制面板",
        location: "华南理工大学教学区"
      },
      ja: {
        title: "こんとろーるぱねる",
        location: "華南理工大学教育エリア"
      }
    }
  },
  {
    id: "29",
    image: "assets/works/29.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "21:24",
    i18n: {
      en: {
        title: "The pockmarked surface after repair",
        location: "SCUT teaching area"
      },
      zh: {
        title: "修补后的千疮百孔",
        location: "华南理工大学教学区"
      },
      ja: {
        title: "補修後の穴だらけ",
        location: "華南理工大学教育エリア"
      }
    }
  },
  {
    id: "30",
    image: "assets/works/30.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "21:32",
    i18n: {
      en: {
        title: "Up and down",
        location: "SCUT teaching area"
      },
      zh: {
        title: "上下",
        location: "华南理工大学教学区"
      },
      ja: {
        title: "上下",
        location: "華南理工大学教育エリア"
      }
    }
  },
  {
    id: "31",
    image: "assets/works/31.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "21:39",
    i18n: {
      en: {
        title: "The shine on the curb tiles",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "路沿瓷砖上的光亮",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "縁石タイルの光沢",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "32",
    image: "assets/works/32.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "21:40",
    i18n: {
      en: {
        title: "Stone blocks and rings",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "石墩和圈圈",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "石の台と輪",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "33",
    image: "assets/works/33.jpg",
    ratio: "4:3",
    date: "2026/12/17",
    time: "21:41",
    i18n: {
      en: {
        title: "Gaze into the abyss",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "凝视深渊",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "深淵を凝視する",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "34",
    image: "assets/works/34.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "21:41",
    i18n: {
      en: {
        title: "Cracks in the volleyball court surface",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "排球场地面的裂纹",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "バレーボールコートの床のひび割れ",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "35",
    image: "assets/works/35.jpg",
    ratio: "3:4",
    date: "2026/12/17",
    time: "21:41",
    i18n: {
      en: {
        title: "Reflection",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "倒影",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "水面の反射",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "36",
    image: "assets/works/36.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "8:21",
    i18n: {
      en: {
        title: "Red",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "红",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "赤い色",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "37",
    image: "assets/works/37.jpg",
    ratio: "4:3",
    date: "2026/12/18",
    time: "8:22",
    i18n: {
      en: {
        title: "Virtual Stairs",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "虚拟的阶梯",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "仮想の階段",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "38",
    image: "assets/works/38.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "8:26",
    i18n: {
      en: {
        title: "The Trash Can's Medal",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "垃圾桶的勋章",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "ゴミ箱の勲章",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "39",
    image: "assets/works/39.jpg",
    ratio: "4:3",
    date: "2026/12/18",
    time: "8:32",
    i18n: {
      en: {
        title: "Cracks on the cafeteria table surface",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "食堂桌面的裂纹",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "食堂のテーブルのひび割れ",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "40",
    image: "assets/works/40.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "8:52",
    i18n: {
      en: {
        title: "Stars by the pool",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "水池边的繁星",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "池のほとりの星々",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "41",
    image: "assets/works/41.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "8:53",
    i18n: {
      en: {
        title: "The “King” of the ground",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "地面的“王”",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "地面の「王」",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "42",
    image: "assets/works/42.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "8:54",
    i18n: {
      en: {
        title: "Hanging",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "悬挂",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "ぶら下げる",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "43",
    image: "assets/works/43.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "8:55",
    i18n: {
      en: {
        title: "Thunderbolt",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "霹雳",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "へきれき",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "44",
    image: "assets/works/44.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "8:56",
    i18n: {
      en: {
        title: "Restriction? Traces?",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "束缚？痕迹？",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "束縛？痕跡？",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "45",
    image: "assets/works/45.jpg",
    ratio: "4:3",
    date: "2026/12/18",
    time: "8:59",
    i18n: {
      en: {
        title: "Does the earth need to make phone calls too?",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "大地也要打电话吗？",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "大地も電話をかけますか？",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "46",
    image: "assets/works/46.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "9:00",
    i18n: {
      en: {
        title: "Squares and Circles",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "方圆",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "方と円",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "47",
    image: "assets/works/47.jpg",
    ratio: "4:3",
    date: "2026/12/18",
    time: "9:02",
    i18n: {
      en: {
        title: "Glasses",
        location: "SCUT dormitory area"
      },
      zh: {
        title: "眼镜",
        location: "华南理工大学宿舍区"
      },
      ja: {
        title: "めがね",
        location: "華南理工大学寄宿舎エリア"
      }
    }
  },
  {
    id: "48",
    image: "assets/works/48.jpg",
    ratio: "4:3",
    date: "2026/12/18",
    time: "13:07",
    i18n: {
      en: {
        title: "“Water ripples” reflected in metal",
        location: "Guangzhou Metro Museum"
      },
      zh: {
        title: "金属倒映出的“水波纹”",
        location: "广州地铁博物馆"
      },
      ja: {
        title: "金属に映る「水面の波紋」",
        location: "広州地下鉄博物館"
      }
    }
  },
  {
    id: "49",
    image: "assets/works/49.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "13:12",
    i18n: {
      en: {
        title: "Warning sign on the stairs",
        location: "Guangzhou Metro Museum"
      },
      zh: {
        title: "楼梯上的警示标记",
        location: "广州地铁博物馆"
      },
      ja: {
        title: "階段上の注意標識",
        location: "広州地下鉄博物館"
      }
    }
  },
  {
    id: "50",
    image: "assets/works/50.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "13:14",
    i18n: {
      en: {
        title: "Dots",
        location: "Guangzhou Metro Museum"
      },
      zh: {
        title: "点点",
        location: "广州地铁博物馆"
      },
      ja: {
        title: "てんてん",
        location: "広州地下鉄博物館"
      }
    }
  },
  {
    id: "51",
    image: "assets/works/51.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "13:40",
    i18n: {
      en: {
        title: "Bricks",
        location: "Guangzhou Metro Museum"
      },
      zh: {
        title: "砖块",
        location: "广州地铁博物馆"
      },
      ja: {
        title: "レンガ",
        location: "広州地下鉄博物館"
      }
    }
  },
  {
    id: "52",
    image: "assets/works/52.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "17:06",
    i18n: {
      en: {
        title: "Pasteup",
        location: "Wansheng Plaza"
      },
      zh: {
        title: "拼贴",
        location: "Wansheng Plaza"
      },
      ja: {
        title: "コラージュ",
        location: "Wansheng Plaza"
      }
    }
  },
  {
    id: "53",
    image: "assets/works/53.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "17:08",
    i18n: {
      en: {
        title: "Exposed wires",
        location: "Wansheng Plaza"
      },
      zh: {
        title: "凸出的电线",
        location: "Wansheng Plaza"
      },
      ja: {
        title: "飛び出している電線",
        location: "Wansheng Plaza"
      }
    }
  },
  {
    id: "54",
    image: "assets/works/54.jpg",
    ratio: "3:4",
    date: "2026/12/18",
    time: "19:02",
    i18n: {
      en: {
        title: "Interwoven Colors",
        location: "Nimble Plaza"
      },
      zh: {
        title: "色彩交织",
        location: "Nimble Plaza"
      },
      ja: {
        title: "色彩が交錯する",
        location: "ニンブルプラザ"
      }
    }
  },
  {
    id: "55",
    image: "assets/works/55.jpg",
    ratio: "3:4",
    date: "2026/12/19",
    time: "7:30",
    i18n: {
      en: {
        title: "A paperclip on the sewer",
        location: "Guangzhou Metro Nancun Wanbo Station"
      },
      zh: {
        title: "下水道上的回形针",
        location: "广州地铁南村万博站"
      },
      ja: {
        title: "下水道のクリップ",
        location: "広州地下鉄南村万博駅"
      }
    }
  },
  {
    id: "56",
    image: "assets/works/56.jpg",
    ratio: "4:3",
    date: "2026/12/19",
    time: "8:06",
    i18n: {
      en: {
        title: "The alien lander",
        location: "Guangzhou Metro Beijiao Park Station"
      },
      zh: {
        title: "外星人的登陆器",
        location: "广州地铁北滘公园站"
      },
      ja: {
        title: "宇宙人の着陸船",
        location: "広州地下鉄北滘公園駅"
      }
    }
  },
  {
    id: "57",
    image: "assets/works/57.jpg",
    ratio: "3:4",
    date: "2026/12/19",
    time: "8:30",
    i18n: {
      en: {
        title: "Switch",
        location: "Daliang Belfry Station"
      },
      zh: {
        title: "开关",
        location: "大良钟楼站"
      },
      ja: {
        title: "バルブ",
        location: "大良鐘楼駅"
      }
    }
  },
  {
    id: "58",
    image: "assets/works/58.jpg",
    ratio: "3:4",
    date: "2026/12/19",
    time: "8:34",
    i18n: {
      en: {
        title: "Look up when it rains",
        location: "Daliang Belfry Station"
      },
      zh: {
        title: "下雨时抬头",
        location: "大良钟楼站"
      },
      ja: {
        title: "雨が降っているときに見上げる",
        location: "大良鐘楼駅"
      }
    }
  },
  {
    id: "59",
    image: "assets/works/59.jpg",
    ratio: "3:4",
    date: "2026/12/19",
    time: "8:37",
    i18n: {
      en: {
        title: "Pile up",
        location: "Daliang Belfry Station"
      },
      zh: {
        title: "堆叠",
        location: "大良钟楼站"
      },
      ja: {
        title: "積み重ねる",
        location: "大良鐘楼駅"
      }
    }
  },
  {
    id: "60",
    image: "assets/works/60.jpg",
    ratio: "4:3",
    date: "2026/12/19",
    time: "8:40",
    i18n: {
      en: {
        title: "Flowing",
        location: "Daliang Beltry Station"
      },
      zh: {
        title: "流动",
        location: "大良钟楼站"
      },
      ja: {
        title: "流れる",
        location: "大良鐘楼駅"
      }
    }
  },
  {
    id: "61",
    image: "assets/works/61.jpg",
    ratio: "4:3",
    date: "2026/12/19",
    time: "11:38",
    i18n: {
      en: {
        title: "One grid after another",
        location: "Qinghui Garden"
      },
      zh: {
        title: "一格格",
        location: "清晖园"
      },
      ja: {
        title: "一つ一つの格子",
        location: "清晖園"
      }
    }
  },
  {
    id: "62",
    image: "assets/works/62.jpg",
    ratio: "3:4",
    date: "2026/12/19",
    time: "14:55",
    i18n: {
      en: {
        title: "The Cat Looking in the Mirror",
        location: "SLant Coffee"
      },
      zh: {
        title: "照镜子的猫",
        location: "SLant Coffee"
      },
      ja: {
        title: "鏡を見る猫",
        location: "SLant Coffee"
      }
    }
  },
  {
    id: "63",
    image: "assets/works/63.jpg",
    ratio: "4:3",
    date: "2026/12/19",
    time: "14:56",
    i18n: {
      en: {
        title: "Leading deep into",
        location: "SLant Coffee"
      },
      zh: {
        title: "通向深处",
        location: "SLant Coffee"
      },
      ja: {
        title: "奥深くへ通じる",
        location: "SLant Coffee"
      }
    }
  },
  {
    id: "64",
    image: "assets/works/64.jpg",
    ratio: "4:3",
    date: "2026/12/19",
    time: "16:20",
    i18n: {
      en: {
        title: "Station Control Center",
        location: "Guangzhou Metro Hanxichanglong Station"
      },
      zh: {
        title: "車站控制室",
        location: "广州地铁汉溪长隆站"
      },
      ja: {
        title: "駅制御室",
        location: "広州地下鉄漢渓長隆駅"
      }
    }
  },
  {
    id: "65",
    image: "assets/works/65.jpg",
    ratio: "3:4",
    date: "2026/12/19",
    time: "16:39",
    i18n: {
      en: {
        title: "Joint",
        location: "Hanxi K11 Select"
      },
      zh: {
        title: "拼接",
        location: "汉溪 K11 Select"
      },
      ja: {
        title: "つなぎ合わせる",
        location: "漢渓 K11 Select"
      }
    }
  },
  {
    id: "66",
    image: "assets/works/66.jpg",
    ratio: "3:4",
    date: "2026/12/19",
    time: "18:48",
    i18n: {
      en: {
        title: "Extend",
        location: "Hanxi K11 Select"
      },
      zh: {
        title: "延伸",
        location: "汉溪 K11 Select"
      },
      ja: {
        title: "延ばす",
        location: "漢渓 K11 Select"
      }
    }
  },
  {
    id: "67",
    image: "assets/works/67.jpg",
    ratio: "4:3",
    date: "2026/12/19",
    time: "21:44",
    i18n: {
      en: {
        title: "Reversal",
        location: "Outside SCUT"
      },
      zh: {
        title: "顛倒",
        location: "华南理工大学校外"
      },
      ja: {
        title: "さかさま",
        location: "華南理工大学校外"
      }
    }
  },
  {
    id: "68",
    image: "assets/works/68.jpg",
    ratio: "4:3",
    date: "2026/12/19",
    time: "21:47",
    i18n: {
      en: {
        title: "The three responsibilities",
        location: "Outside SCUT"
      },
      zh: {
        title: "門前三包區域",
        location: "华南理工大学校外"
      },
      ja: {
        title: "門前三包区域",
        location: "華南理工大学校外"
      }
    }
  },
  {
    id: "69",
    image: "assets/works/69.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "7:23",
    i18n: {
      en: {
        title: "For emergency calls only",
        location: "Outside SCUT"
      },
      zh: {
        title: "僅限緊急呼叫",
        location: "华南理工大学校外"
      },
      ja: {
        title: "緊急時のみ",
        location: "華南理工大学校外"
      }
    }
  },
  {
    id: "70",
    image: "assets/works/70.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "7:40",
    i18n: {
      en: {
        title: "F",
        location: "Guangzhou Metro Wanshengwei Station"
      },
      zh: {
        title: "F",
        location: "广州地铁万胜围站"
      },
      ja: {
        title: "F",
        location: "広州地下鉄万勝囲駅"
      }
    }
  },
  {
    id: "71",
    image: "assets/works/71.jpg",
    ratio: "4:3",
    date: "2026/12/20",
    time: "7:44",
    i18n: {
      en: {
        title: "Train pulling into the station",
        location: "Guangzhou Metro Wanshengwei Station"
      },
      zh: {
        title: "列車進站",
        location: "广州地铁万胜围站"
      },
      ja: {
        title: "列車が駅に到着する",
        location: "広州地下鉄万勝囲駅"
      }
    }
  },
  {
    id: "72",
    image: "assets/works/72.jpg",
    ratio: "4:3",
    date: "2026/12/20",
    time: "7:50",
    i18n: {
      en: {
        title: "Warp",
        location: "Guangzhou Metro Line 8"
      },
      zh: {
        title: "扭曲",
        location: "广州地铁8号线"
      },
      ja: {
        title: "曲がる",
        location: "広州地下鉄8号線"
      }
    }
  },
  {
    id: "73",
    image: "assets/works/73.jpg",
    ratio: "4:3",
    date: "2026/12/20",
    time: "8:22",
    i18n: {
      en: {
        title: "Composite",
        location: "Guangzhou Metro Hualinsi Station"
      },
      zh: {
        title: "拼湊",
        location: "广州地铁华林寺站"
      },
      ja: {
        title: "複合",
        location: "広州地下鉄華林寺駅"
      }
    }
  },
  {
    id: "74",
    image: "assets/works/74.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "8:23",
    i18n: {
      en: {
        title: "Tier upon tier",
        location: "Liwan district"
      },
      zh: {
        title: "層層疊疊",
        location: "广州荔湾区"
      },
      ja: {
        title: "重なり合う",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "75",
    image: "assets/works/75.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "8:25",
    i18n: {
      en: {
        title: "E08",
        location: "Liwan district"
      },
      zh: {
        title: "E08",
        location: "广州荔湾区"
      },
      ja: {
        title: "E08",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "76",
    image: "assets/works/76.jpg",
    ratio: "4:3",
    date: "2026/12/20",
    time: "8:25",
    i18n: {
      en: {
        title: "Hindrance",
        location: "Liwan district"
      },
      zh: {
        title: "阻攔",
        location: "广州荔湾区"
      },
      ja: {
        title: "障碍",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "77",
    image: "assets/works/77.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "8:27",
    i18n: {
      en: {
        title: "Red, green and yellow",
        location: "Liwan district"
      },
      zh: {
        title: "红绿黄",
        location: "广州荔湾区"
      },
      ja: {
        title: "赤緑黄",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "78",
    image: "assets/works/78.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "8:29",
    i18n: {
      en: {
        title: "No.36",
        location: "Liwan district"
      },
      zh: {
        title: "No.36",
        location: "广州荔湾区"
      },
      ja: {
        title: "No.36",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "79",
    image: "assets/works/79.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "8:30",
    i18n: {
      en: {
        title: "Binding",
        location: "Liwan district"
      },
      zh: {
        title: "捆绑",
        location: "广州荔湾区"
      },
      ja: {
        title: "結える",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "80",
    image: "assets/works/80.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "8:30",
    i18n: {
      en: {
        title: "One-way street",
        location: "Liwan district"
      },
      zh: {
        title: "单行道",
        location: "广州荔湾区"
      },
      ja: {
        title: "一方通行",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "81",
    image: "assets/works/81.jpg",
    ratio: "4:3",
    date: "2026/12/20",
    time: "8:34",
    i18n: {
      en: {
        title: "Stick",
        location: "Liwan district"
      },
      zh: {
        title: "黏贴",
        location: "广州荔湾区"
      },
      ja: {
        title: "貼り付ける",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "82",
    image: "assets/works/82.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "8:29",
    i18n: {
      en: {
        title: "Colorful wires",
        location: "Liwan district"
      },
      zh: {
        title: "彩色線路",
        location: "广州荔湾区"
      },
      ja: {
        title: "カラー電線",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "83",
    image: "assets/works/83.jpg",
    ratio: "3:4",
    date: "2026/12/20",
    time: "10:23",
    i18n: {
      en: {
        title: "Chaos and Unity",
        location: "Liwan district"
      },
      zh: {
        title: "混亂与統一",
        location: "广州荔湾区"
      },
      ja: {
        title: "混乱と統一",
        location: "広州荔湾区"
      }
    }
  },
  {
    id: "84",
    image: "assets/works/84.jpg",
    ratio: "4:3",
    date: "2026/12/20",
    time: "10:26",
    i18n: {
      en: {
        title: "Display",
        location: "Liwan district"
      },
      zh: {
        title: "陳列",
        location: "广州荔湾区"
      },
      ja: {
        title: "陳列",
        location: "広州荔湾区"
      }
    }
  }
];
