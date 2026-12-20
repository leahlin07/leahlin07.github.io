/* =========================================================
   Stitch Canton — 网站所有文字内容都在这个文件里
   ---------------------------------------------------------
   三语说明：
   - 网站有 EN（英文）/ 中文 / 日文 三种语言，默认打开是英文。
   - I18N 里是"界面文字"（导航、标题、按钮、项目介绍等）。
   - WORKS 里每一份作品：
       id / image / ratio / date 是通用的，三种语言共用，只写一次；
       i18n 里面的 en / zh / ja 是三种语言的标题、地点、标签、摘要和想法。
   - 怎么加一份作品：复制一整块 {...}（从 { 到 }），粘贴到 ] 前面，
     注意两块之间要有英文逗号 , 。里面的 en / zh / ja 三块都要填。
   - 换图片：把照片放进 assets/works/ 文件夹，把 image 改成
     "assets/works/你的文件名.jpg"，竖图 ratio 用 "3:4"，横图用 "4:3"。
   提示：引号一律用英文的 " "，换行用 \n，不要用中文的 “ ”。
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
    designStudy: "DESIGN INTRODUCTION · FIELD STUDY",
    specLocationLabel: "LOCATION",
    specLocationValue: "Guangzhou, China",
    specMethodLabel: "METHOD",
    specMethodValue: "An alien's gaze / field observation",
    specArchiveLabel: "ARCHIVE",
    specArchiveValue: "Urban cracks & patches",
    footerNote: "Urban cracks & patches · An alien's gaze · Guangzhou",
    backToTop: "BACK TO TOP ↑",
    viewDossier: "VIEW DOSSIER",
    viewAria: "Open dossier",
    archiveLabel: "ARCHIVE",
    modalClose: "Close dialog",
    modalDate: "Date taken",
    modalLocation: "Location",
    modalRatio: "Ratio",
    modalTags: "Keywords",
    fieldNote: "FIELD NOTE / MY THOUGHTS",
    prev: "← PREV",
    next: "NEXT →",
    emptyGallery: "No archives yet. Add a work in content.js."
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
    designStudy: "设计导论 · 田野观察",
    specLocationLabel: "地点",
    specLocationValue: "中国 · 广州",
    specMethodLabel: "方法",
    specMethodValue: "外星人视点 / 田野观察",
    specArchiveLabel: "主题",
    specArchiveValue: "城市裂隙与补丁",
    footerNote: "城市裂隙与补丁 · 外星人视点 · 广州",
    backToTop: "回到顶部 ↑",
    viewDossier: "查看档案",
    viewAria: "打开档案",
    archiveLabel: "档案编号",
    modalClose: "关闭弹窗",
    modalDate: "拍摄时间",
    modalLocation: "拍摄地点",
    modalRatio: "画面比例",
    modalTags: "观察关键词",
    fieldNote: "FIELD NOTE / 我的想法",
    prev: "← 上一份",
    next: "下一份 →",
    emptyGallery: "档案还没有内容。请在 content.js 里添加第一份作品。"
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
    designStudy: "デザイン入門 · フィールドスタディ",
    specLocationLabel: "場所",
    specLocationValue: "中国・広州",
    specMethodLabel: "手法",
    specMethodValue: "異星人の視点 / フィールド観察",
    specArchiveLabel: "テーマ",
    specArchiveValue: "都市の裂け目と補綴",
    footerNote: "都市の裂け目と補綴 · 異星人の視点 · 広州",
    backToTop: "トップへ ↑",
    viewDossier: "記録を見る",
    viewAria: "記録を開く",
    archiveLabel: "記録番号",
    modalClose: "閉じる",
    modalDate: "撮影日",
    modalLocation: "撮影場所",
    modalRatio: "比率",
    modalTags: "キーワード",
    fieldNote: "FIELD NOTE / 私の考え",
    prev: "← 前へ",
    next: "次へ →",
    emptyGallery: "まだ記録がありません。content.js に作品を追加してください。"
  }
};

// 作品档案列表（示例内容，请替换成你自己的照片和想法）
window.WORKS = [
  {
    id: "001",
    image: "assets/works/01.svg",
    ratio: "3:4",
    date: "2026.03.14",
    i18n: {
      en: {
        title: "Stitched Seam on the Wall",
        location: "Enning Rd, Liwan, Guangzhou",
        tags: ["Wall", "Repair", "Everyday"],
        excerpt: "A fresh line of cement stitches an old wall's crack into a shallow scar.",
        thought: "An alien probably wouldn't notice this is a wall.\nWhat it notices is this line: someone, very slowly, stitching a city back together as it cracks. The patch is a different colour from the original — and that is exactly what makes it honest. It doesn't pretend it was never wounded."
      },
      zh: {
        title: "墙上的缝合线",
        location: "广州 · 荔湾区 恩宁路",
        tags: ["墙面", "修补", "日常"],
        excerpt: "一条新补的水泥线，把老墙的裂缝缝成了一道浅浅的疤。",
        thought: "外星人大概不会注意到这是一堵墙。\n它注意到的，是这条线：有人用很慢的速度，把一座正在裂开的城市重新缝合。补丁的颜色和原来不一样，这正是它诚实的地方——它不假装自己从未受伤。"
      },
      ja: {
        title: "壁の縫い目",
        location: "広州・荔湾区 恩寧路",
        tags: ["壁", "補修", "日常"],
        excerpt: "新しく補ったセメントの線が、古い壁のひびを浅い傷跡のように縫い合わせている。",
        thought: "異星人はおそらく、これが壁だとは気づかないだろう。\n彼らが気づくのはこの線だ——誰かが非常にゆっくりと、裂けていく都市を縫い直している。補綴の色は元と違う。だからこそ正直なのだ。かつて傷ついたことがなかったかのように装わない。"
      }
    }
  },
  {
    id: "002",
    image: "assets/works/02.svg",
    ratio: "4:3",
    date: "2026.04.02",
    i18n: {
      en: {
        title: "The Road's Second Skin",
        location: "Wenming Rd, Yuexiu, Guangzhou",
        tags: ["Pavement", "Trace"],
        excerpt: "Asphalt cut open and filled back in, leaving squares of uneven colour.",
        thought: "Seen from very high up, these squares look like a kind of pixelated skin.\nA city is not smooth — it is made of countless small surgeries. Every repair says: this place is still in use, still worth caring for."
      },
      zh: {
        title: "路面的第二种皮肤",
        location: "广州 · 越秀区 文明路",
        tags: ["路面", "痕迹"],
        excerpt: "沥青被切开又填回，留下颜色深浅不一的方块。",
        thought: "如果从很高的地方看下去，这些方块像某种像素化的皮肤。\n城市并不光滑，它由无数次小手术组成。每一次修补都在说：这里还在被使用，还值得被照顾。"
      },
      ja: {
        title: "路面の第二の皮膚",
        location: "広州・越秀区 文明路",
        tags: ["路面", "痕跡"],
        excerpt: "アスファルトが切り開かれ再び埋め戻され、濃淡異なる四角形が残っている。",
        thought: "高い場所から見下ろすと、これらの四角形はピクセル化された皮膚のように見える。\n都市は滑らかではない——無数の小さな手術でできている。補修のたびに語りかける：ここは今も使われ、今もケアする価値がある、と。"
      }
    }
  },
  {
    id: "003",
    image: "assets/works/03.svg",
    ratio: "3:4",
    date: "2026.05.21",
    i18n: {
      en: {
        title: "Layers of Notices under the Arcade",
        location: "Tongfu Rd, Haizhu, Guangzhou",
        tags: ["Paper", "Layering", "Time"],
        excerpt: "One notice pasted over another, corners curling up, stacked like geological strata.",
        thought: "I stood there for a long time.\nThe top sheet is freshly pasted; the old paper beneath shows only half a phone number. To an alien this might be some unknown written fossil; to me it is simply a street's memory fault line."
      },
      zh: {
        title: "骑楼下的告示层",
        location: "广州 · 海珠区 同福路",
        tags: ["纸", "叠加", "时间"],
        excerpt: "一张告示盖住另一张，边角翘起，像地层一样堆叠。",
        thought: "我站在那里看了很久。\n最上面那张纸是新贴的，下面露出的旧纸只留下半个电话号码。对外星人来说，这可能是某种未知的文字化石；对我来说，它只是一条街的记忆断层。"
      },
      ja: {
        title: "騎楼の下の貼り紙の層",
        location: "広州・海珠区 同福路",
        tags: ["紙", "重なり", "時間"],
        excerpt: "一枚の貼り紙が別の上に貼られ、角がめくれ、地層のように積み重なっている。",
        thought: "私はそこで長い間立ち尽くした。\n一番上の紙は貼ったばかりで、下から覗く古い紙には電話番号の半分しか残っていない。異星人にとっては未知の文字の化石かもしれない。私にとっては、ただ一本の通りの記憶の断層だ。"
      }
    }
  },
  {
    id: "004",
    image: "assets/works/04.svg",
    ratio: "4:3",
    date: "2026.06.08",
    i18n: {
      en: {
        title: "A Patch on the Drain Cover",
        location: "Tiyuxi Rd, Tianhe, Guangzhou",
        tags: ["Metal", "Wear"],
        excerpt: "A new iron plate welded onto the edge of a manhole cover, shaped like an ill-fitting puzzle piece.",
        thought: "This patch isn't beautiful — it's a little clumsy.\nBut that clumsiness is exactly what makes it feel familiar: a city is never designed all at once. It is being handled temporarily, and loved provisionally, all the time."
      },
      zh: {
        title: "排水盖的补丁",
        location: "广州 · 天河区 体育西路",
        tags: ["金属", "磨损"],
        excerpt: "一枚井盖边缘被焊上新的铁片，形状像一块不合身的拼图。",
        thought: "这块补丁并不美观，甚至有点笨拙。\n但正是这种笨拙让我觉得亲切：城市不是被一次性设计好的，它是一直在被临时处理、被将就地爱着。"
      },
      ja: {
        title: "排水蓋の補綴",
        location: "広州・天河区 体育西路",
        tags: ["金属", "摩耗"],
        excerpt: "マンホールの蓋の縁に新しい鉄板が溶接され、合わないパズルのピースのような形をしている。",
        thought: "この補綴は美しくない。少し不器用だ。\nだがその不器用さこそが親しみを感じさせる。都市は一度に設計されるものではない。それは常に暫定的に扱われ、暫定的に愛され続けている。"
      }
    }
  }
];
