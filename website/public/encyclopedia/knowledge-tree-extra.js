window.KNOWLEDGE_TREE_SETS = {
  magic: {
    label: "属性发动逻辑",
    width: 1600,
    height: 620,
    nodes: [
      {id:"M00",name:"属性发动逻辑",tier:"T0",group:"magic",branch:"魔法语法 · 总论",x:800,y:80,req:[],formula:"魔法发动、语法与施放方式的总论",basis:"原树标题"},
      {id:"M01",name:"咏唱",tier:"T1",group:"magic",branch:"属性发动逻辑",x:150,y:230,req:["M00"],formula:"元素系，正灵能",basis:"原树分组"},
      {id:"M02",name:"诅咒",tier:"T1",group:"magic",branch:"属性发动逻辑",x:300,y:230,req:["M00"],formula:"元素系，负灵能",basis:"原树分组"},
      {id:"M03",name:"本能",tier:"T1",group:"magic",branch:"属性发动逻辑",x:450,y:230,req:["M00"],formula:"全属性可能",basis:"原树分组"},
      {id:"M04",name:"被动",tier:"T1",group:"magic",branch:"属性发动逻辑",x:600,y:230,req:["M00"],formula:"全属性可能",basis:"原树分组"},
      {id:"M10",name:"魔能语法",tier:"T1",group:"magic",branch:"魔能语法",x:790,y:230,req:["M00"],formula:"魔能法则体系",basis:"原树分组"},
      {id:"M11",name:"蓝魔法则",tier:"T2",group:"magic",branch:"魔能语法",x:730,y:420,req:["M10"],formula:"防御性 / 稳定性 / 秩序性",basis:"原树分组"},
      {id:"M12",name:"红魔法则",tier:"T2",group:"magic",branch:"魔能语法",x:850,y:420,req:["M10"],formula:"攻击性 / 破坏性 / 诅咒性",basis:"原树分组"},
      {id:"M20",name:"神能语法",tier:"T1",group:"magic",branch:"神能语法（白魔法）",x:1000,y:230,req:["M00"],formula:"白魔法体系",basis:"原树分组"},
      {id:"M21",name:"圣诗",tier:"T2",group:"magic",branch:"神能语法（白魔法）",x:960,y:420,req:["M20"],formula:"增幅性 / 祝福性",basis:"原树分组"},
      {id:"M22",name:"韵律",tier:"T2",group:"magic",branch:"神能语法（白魔法）",x:1080,y:420,req:["M20"],formula:"调律性 / 修复性",basis:"原树分组"},
      {id:"M30",name:"新语法",tier:"T1",group:"magic",branch:"新语法",x:1210,y:230,req:["M00"],formula:"开发中的新语法体系",basis:"原树分组"},
      {id:"M31",name:"黑魔法则",tier:"T2",group:"magic",branch:"新语法",x:1210,y:420,req:["M30"],formula:"全属性可能，开发中",basis:"原树分组"},
      {id:"M40",name:"施放",tier:"T1",group:"magic",branch:"施放方式",x:1430,y:230,req:["M00"],formula:"魔法施放形式",basis:"原树分组"},
      {id:"M41",name:"光环",tier:"T2",group:"magic",branch:"施放方式",x:1330,y:420,req:["M40"],formula:"施放方式",basis:"原树分组"},
      {id:"M42",name:"封印",tier:"T2",group:"magic",branch:"施放方式",x:1430,y:420,req:["M40"],formula:"施放方式",basis:"原树分组"},
      {id:"M43",name:"召唤",tier:"T2",group:"magic",branch:"施放方式",x:1530,y:420,req:["M40"],formula:"施放方式",basis:"原树分组"}
    ]
  },
  blood: {
    label: "血源",
    width: 1200,
    height: 560,
    nodes: [
      {id:"A27",name:"血源",tier:"T2",group:"blood",branch:"灵能系",x:600,y:70,req:[],formula:"灵能属性",basis:"原树分组"},
      {id:"B00",name:"异化律",tier:"T1",group:"blood",branch:"血源理论",x:600,y:215,req:["A27"],formula:"血源的异化机制",basis:"原树标题 / 连接"},
      {id:"B01",name:"扭曲",tier:"T2",group:"blood",branch:"异化律",x:140,y:410,req:["B00"],formula:"魔化生命本质",result:"血魔",basis:"原树分组"},
      {id:"B02",name:"进化",tier:"T2",group:"blood",branch:"异化律",x:320,y:410,req:["B00"],formula:"兽性变形与肉体进化",result:"人狼",basis:"原树分组"},
      {id:"B03",name:"同源",tier:"T2",group:"blood",branch:"异化律",x:500,y:410,req:["B00"],formula:"古老力量的融合与继承",result:"龙",basis:"原树分组"},
      {id:"B04",name:"契约",tier:"T2",group:"blood",branch:"异化律",x:680,y:410,req:["B00"],formula:"誓约与灵魂契约",result:"恶魔",basis:"原树分组"},
      {id:"B05",name:"阶级",tier:"T2",group:"blood",branch:"异化律",x:860,y:410,req:["B00"],formula:"血统上下制",result:"吸血鬼 / 眷属",basis:"原树分组"},
      {id:"B06",name:"献祭",tier:"T2",group:"blood",branch:"异化律",x:1040,y:410,req:["B00"],formula:"以代价换取力量",result:"魔人",basis:"原树分组"}
    ]
  },
  abyss: {
    label: "蚀渊科技",
    width: 1000,
    height: 520,
    nodes: [
      {id:"V10",name:"蚀渊科技",tier:"T0",group:"abyss",branch:"蚀渊科技",x:500,y:75,req:[],formula:"蚀渊科技体系根节点",basis:"原树分组"},
      {id:"V11",name:"蚀星方舟",tier:"T1",group:"abyss",branch:"蚀渊科技",x:500,y:240,req:["V10"],formula:"蚀星方舟技术",result:"裂渊弹",basis:"原树分组"},
      {id:"V12",name:"裂渊弹",tier:"T2",group:"abyss",branch:"蚀渊科技",x:500,y:410,req:["V11"],formula:"蚀星方舟的产物",basis:"原文产物关系"}
    ]
  },
  learza: {
    label: "Learza 研究",
    width: 1800,
    height: 1520,
    nodes: [
      {id:"V00",name:"虚空",tier:"T0",group:"learza",branch:"虚空研究",x:180,y:70,req:[],formula:"虚空物质体系根节点",basis:"用户明确设定"},
      {id:"V01",name:"蚀月矿",tier:"T1",group:"learza",branch:"虚空研究",x:180,y:210,req:["V00"],formula:"虚空 → 蚀月矿",basis:"用户明确设定"},
      {id:"L01",name:"黑物质",tier:"T2",group:"learza",branch:"虚空研究",x:280,y:360,req:["V01"],formula:"蚀月矿 → 黑物质",basis:"用户明确设定"},
      {id:"V13",name:"黑火硫",tier:"T2",group:"learza",branch:"虚空研究",x:80,y:360,req:["V01"],formula:"蚀月矿 → 黑火硫",basis:"用户明确设定"},
      {id:"L02",name:"黑物质可细胞化",tier:"T3",group:"learza",branch:"黑物质技术",x:280,y:520,req:["L01","L31"],formula:"黑物质 + 鲜血 → 黑物质可细胞化",basis:"用户明确设定"},
      {id:"L03",name:"黑物质饰品V1",tier:"T4",group:"learza",branch:"黑物质技术",x:300,y:700,req:["L02"],formula:"黑物质可细胞化 → 黑物质饰品V1",basis:"用户明确设定"},
      {id:"L04",name:"黑物质饰品V2",tier:"T5",group:"learza",branch:"跨学科融合",x:800,y:880,req:["L81","L42","L03","L05"],formula:"灵魂注入黑物质 + 禁忌晶核 + 黑物质饰品V1 + Clavis虚空反应 → 黑物质饰品V2",basis:"用户明确设定"},
      {id:"L05",name:"Clavis虚空反应",tier:"T1",group:"learza",branch:"Clavis研究",x:380,y:210,req:["V00"],formula:"研究 Clavis 的虚空反应",basis:"原树位置关系，待确认"},
      {id:"L10",name:"终焉兵备计划Ⅰ",tier:"T0",group:"learza",branch:"终焉兵备计划Ⅰ",x:800,y:1100,req:[],formula:"Learza 的终焉兵备计划Ⅰ",basis:"用户明确设定"},
      {id:"L11",name:"罪的心脏",tier:"T1",group:"learza",branch:"终焉兵备计划Ⅰ",x:680,y:1240,req:["L10"],formula:"罪的心脏",basis:"原树层级"},
      {id:"L12",name:"终焉兵备计划Ⅱ",tier:"T0",group:"learza",branch:"终焉兵备计划Ⅱ",x:1360,y:1030,req:[],formula:"Learza 的终焉兵备计划Ⅱ",basis:"用户明确设定"},
      {id:"L20",name:"禁忌默示录",tier:"T0",group:"learza",branch:"禁忌默示录",x:1000,y:70,req:[],formula:"Learza 禁忌研究总论",basis:"原文标题"},
      {id:"L21",name:"禁忌种植学",tier:"T1",group:"learza",branch:"禁忌默示录",x:560,y:210,req:["L20"],formula:"禁忌种植学",basis:"原树分组"},
      {id:"L22",name:"禁忌炼金术",tier:"T1",group:"learza",branch:"禁忌默示录",x:1040,y:210,req:["L20"],formula:"禁忌炼金术",basis:"原树分组"},
      {id:"L23",name:"禁忌生物学",tier:"T1",group:"learza",branch:"禁忌默示录",x:820,y:210,req:["L20"],formula:"禁忌生物学",basis:"原树分组"},
      {id:"L24",name:"禁忌灵能学",tier:"T1",group:"learza",branch:"禁忌默示录",x:1240,y:210,req:["L20"],formula:"禁忌灵能学",basis:"原树分组"},
      {id:"L25",name:"禁忌灵魂学",tier:"T1",group:"learza",branch:"禁忌默示录",x:1440,y:210,req:["L20"],formula:"禁忌灵魂学",basis:"原树分组"},
      {id:"L31",name:"鲜血",tier:"T2",group:"learza",branch:"禁忌种植学",x:520,y:360,req:["L21"],formula:"禁忌种植研究材料",basis:"原树位置关系，待确认"},
      {id:"L32",name:"血脉蔷薇",tier:"T3",group:"learza",branch:"禁忌种植学",x:420,y:520,req:["L21"],formula:"禁忌种植学 → 血脉蔷薇",basis:"用户明确设定"},
      {id:"L33",name:"血葡萄",tier:"T3",group:"learza",branch:"禁忌种植学",x:520,y:520,req:["L21"],formula:"禁忌种植学 → 血葡萄",basis:"用户明确设定"},
      {id:"L35",name:"脉生花",tier:"T3",group:"learza",branch:"禁忌种植学",x:620,y:520,req:["L21"],formula:"禁忌种植学 → 脉生花",basis:"用户明确设定"},
      {id:"L34",name:"血红酒",tier:"T4",group:"learza",branch:"禁忌种植学",x:470,y:680,req:["L33"],formula:"血葡萄的产物",basis:"原文产物关系"},
      {id:"L36",name:"脉生精粹",tier:"T4",group:"learza",branch:"禁忌种植学",x:600,y:680,req:["L35"],formula:"脉生花的产物",basis:"原文产物关系"},
      {id:"L41",name:"禁忌炼矿",tier:"T2",group:"learza",branch:"禁忌炼金术",x:1040,y:360,req:["L22"],formula:"禁忌炼矿",basis:"原树位置关系，待确认"},
      {id:"L42",name:"禁忌晶核",tier:"T3",group:"learza",branch:"禁忌炼金术",x:1040,y:520,req:["L41"],formula:"禁忌晶核",basis:"原树层级"},
      {id:"L43",name:"灵魂结晶",tier:"T4",group:"learza",branch:"禁忌炼金术",x:1080,y:700,req:["L42"],formula:"禁忌晶核的产物",basis:"原文产物关系"},
      {id:"L51",name:"仿生骸体",tier:"T4",group:"learza",branch:"禁忌生物学",x:600,y:840,req:["L36","L53"],formula:"脉生精粹 + 仿生躯壳 → 仿生骸体",basis:"用户明确设定"},
      {id:"L52",name:"亡灵骑士骸甲",tier:"T5",group:"learza",branch:"禁忌生物学",x:600,y:1000,req:["L51"],formula:"仿生骸体的产物",basis:"原文产物关系"},
      {id:"L53",name:"仿生躯壳",tier:"T3",group:"learza",branch:"禁忌生物学",x:900,y:520,parent:"L23",req:["L61"],formula:"灵子 + 禁忌生物学 → 仿生躯壳",basis:"用户明确设定"},
      {id:"L54",name:"黑钢",tier:"T4",group:"learza",branch:"跨学科融合",x:980,y:700,req:["L81","L41"],formula:"灵魂注入黑物质 + 禁忌炼矿 → 黑钢",basis:"用户明确设定"},
      {id:"L61",name:"灵子",tier:"T2",group:"learza",branch:"禁忌灵能学",x:1240,y:360,req:["L24"],formula:"灵子研究",basis:"原树分组"},
      {id:"L71",name:"提灯·白夜",tier:"T3",group:"learza",branch:"禁忌灵魂学",x:1360,y:520,req:["L61","L75"],formula:"灵子 + 灵魂锁链 → 提灯·白夜",basis:"用户明确设定"},
      {id:"L72",name:"幽灵舰V1",tier:"T5",group:"learza",branch:"跨学科融合",x:1420,y:880,req:["L54","L71","L76","L81"],formula:"黑钢 + 提灯·白夜 + 幽灵马车 + 灵魂注入黑物质 → 幽灵舰V1",basis:"用户明确设定"},
      {id:"L73",name:"虚空幽灵舰V2",tier:"T6",group:"learza",branch:"终焉兵备计划Ⅱ",x:1360,y:1240,parent:"L12",req:["L72","L04","L82"],formula:"黑物质饰品V2 + 黑物质涂层 + 幽灵舰V1 → 虚空幽灵舰V2",basis:"用户明确设定"},
      {id:"L74",name:"灵能舰首炮",tier:"T7",group:"learza",branch:"终焉兵备计划Ⅱ",x:1450,y:1430,parent:"L73",req:["L61","L54"],formula:"灵子 + 黑钢 → 灵能舰首炮",basis:"用户明确设定"},
      {id:"L75",name:"灵魂锁链",tier:"T2",group:"learza",branch:"禁忌灵魂学",x:1440,y:360,req:["L25"],formula:"灵魂锁链",basis:"原树分组"},
      {id:"L76",name:"幽灵马车",tier:"T3",group:"learza",branch:"禁忌灵魂学",x:1500,y:700,req:["L75"],formula:"灵魂锁链的产物",basis:"原文产物关系"},
      {id:"L81",name:"灵魂注入黑物质",tier:"T3",group:"learza",branch:"禁忌生物学",x:800,y:520,parent:"L23",req:[],formula:"禁忌生物学 → 灵魂注入黑物质",basis:"用户明确设定"},
      {id:"L82",name:"黑物质涂层",tier:"T4",group:"learza",branch:"跨学科融合",x:880,y:700,req:["L81"],formula:"灵魂注入黑物质 → 黑物质涂层",basis:"用户明确设定"},
      {id:"L90",name:"亡灵复骸工程",tier:"T6",group:"learza",branch:"终焉兵备计划Ⅰ",x:900,y:1430,parent:"L10",req:["L52","L43","L11","L04"],formula:"亡灵骑士骸甲 + 灵魂结晶 + 罪的心脏 + 黑物质饰品V2 → 亡灵复骸工程",basis:"用户明确设定"}
    ]
  }
};

window.NODE_EN = {
  A00:"Universal Attributes Encyclopedia",A10:"Elements",A11:"Wind",A12:"Fire",A13:"Water",A14:"Earth",A15:"Lightning",
  A20:"Spiritual Energy",A21:"Divine",A22:"Demonic",A23:"Spirit",A24:"Soul",A25:"Light",A26:"Dark",A27:"Blood Origin",A28:"Chaos",A29:"Vitality",A30:"Corruption",
  A40:"Special",A41:"Illusion",A42:"Gravity",A43:"Alchemy",A44:"Spacetime",A45:"Awakening",A50:"Unknown Concepts",A51:"Abyss",A52:"Infinity",
  P00:"Compound Elements",P01:"Hot Wind",P02:"Smoke",P03:"Ash",P04:"Sand",P05:"Mist",P06:"Ice",P07:"Steam",P08:"Mud",P09:"Magma",P10:"Oil",P11:"Explosion",P12:"Thunderstorm",P13:"Swamp",P14:"Magnetism",P15:"Water Conduction",
  Q00:"Composite Spirit Logic",Q01:"Divine Wind",Q02:"Demonfire",Q03:"Spirit Water",Q04:"Soul Earth",Q05:"Solar Thunder",Q06:"Shadow Thunder",
  M00:"Attribute Activation Logic",M01:"Chant",M02:"Curse",M03:"Instinct",M04:"Passive",M10:"Arcane Syntax",M11:"Blue Magic Law",M12:"Red Magic Law",M20:"Divine Syntax",M21:"Sacred Hymn",M22:"Rhythm",M30:"New Syntax",M31:"Black Magic Law",M40:"Casting",M41:"Aura",M42:"Seal",M43:"Summon",
  B00:"Law of Mutation",B01:"Distortion",B02:"Evolution",B03:"Shared Origin",B04:"Contract",B05:"Hierarchy",B06:"Sacrifice",
  V00:"Void",V01:"Eroded Moon Ore",V10:"Abyss-Erosion Technology",V11:"Star-Eater Ark",V12:"Rift-Abyss Shell",V13:"Blackfire Sulfur",
  L00:"Void Research",L01:"Dark Matter",L02:"Cellular Dark Matter",L03:"Dark Matter Accessory V1",L04:"Dark Matter Accessory V2",L05:"Clavis Void Reaction",
  L10:"Endwar Arsenal Plan I",L11:"Heart of Sin",L12:"Endwar Arsenal Plan II",L20:"Forbidden Apocalypse",L21:"Forbidden Botany",L22:"Forbidden Alchemy",L23:"Forbidden Biology",L24:"Forbidden Psionics",L25:"Forbidden Soulcraft",
  L31:"Fresh Blood",L32:"Bloodline Rose",L33:"Blood Grape",L34:"Blood-Red Wine",L35:"Veinbloom",L36:"Veinbloom Essence",
  L41:"Forbidden Mining",L42:"Forbidden Crystal Core",L43:"Soul Crystal",L51:"Bionic Remains",L52:"Undead Knight Carapace",L53:"Bionic Vessel",L54:"Black Steel",L61:"Spiriton",
  L71:"Lantern · White Night",L72:"Ghost Ship V1",L73:"Void Ghost Ship V2",L74:"Psionic Bow Cannon",L75:"Soul Chain",L76:"Ghost Carriage",L81:"Soul-Infused Dark Matter",L82:"Dark Matter Coating",L90:"Undead Rebody Engineering"
};

window.NODE_SHORT_EN = {
  A00:"Universal Atlas",A20:"Spirit Energy",A50:"Unknown",P00:"Compound",Q00:"Spirit Logic",
  M00:"Activation Logic",M11:"Blue Law",M12:"Red Law",M20:"Divine Syntax",M31:"Black Law",
  V10:"Erosion Tech",V11:"Star-Eater Ark",V12:"Rift Shell",
  L00:"Void Research",L02:"Cellular Matter",L03:"Accessory V1",L04:"Accessory V2",L05:"Clavis Reaction",L10:"Arsenal Plan I",L12:"Arsenal Plan II",L20:"Apocalypse",
  L21:"Botany",L22:"Alchemy",L23:"Biology",L24:"Psionics",L25:"Soulcraft",L32:"Blood Rose",L34:"Red Wine",L36:"Vein Essence",
  L41:"Dark Mining",L42:"Crystal Core",L51:"Bionic Remains",L52:"Knight Carapace",L53:"Bionic Vessel",L71:"White Night",L73:"Ghost Ship V2",L74:"Bow Cannon",L81:"Soul + Matter",L82:"Matter Coating",L90:"Rebody Project"
};

window.NODE_ICONS = {
  A00:"✦",A10:"◈",A11:"🌪",A12:"🔥",A13:"💧",A14:"🪨",A15:"⚡",A20:"✧",A21:"☀",A22:"♠",A23:"✨",A24:"👻",A25:"☼",A26:"☾",A27:"🩸",A28:"🌀",A29:"🌱",A30:"☣",
  A40:"◆",A41:"🎭",A42:"🪐",A43:"⚗",A44:"⌛",A45:"🪽",A50:"?",A51:"◉",A52:"∞",P00:"✣",P01:"♨",P02:"☁",P03:"▪",P04:"⌁",P05:"≋",P06:"❄",P07:"♨",P08:"●",P09:"🌋",P10:"◒",P11:"💥",P12:"⛈",P13:"♒",P14:"🧲",P15:"⚡",
  Q00:"✤",Q01:"🌬",Q02:"🔥",Q03:"💧",Q04:"◆",Q05:"⚡",Q06:"⚡",
  M00:"✦",M01:"♫",M02:"☠",M03:"◉",M04:"∞",M10:"📘",M11:"🛡",M12:"⚔",M20:"✟",M21:"♪",M22:"♬",M30:"✧",M31:"⬛",M40:"✋",M41:"◎",M42:"🔒",M43:"◇",
  B00:"🧬",B01:"🌀",B02:"🐺",B03:"🐉",B04:"📜",B05:"♛",B06:"🗡",
  V00:"◉",V01:"🌑",V10:"⚙",V11:"🚢",V12:"✹",V13:"♨",
  L00:"🔬",L01:"⬛",L02:"🧬",L03:"💍",L04:"💎",L05:"◈",L10:"⚔",L11:"♥",L12:"⚔",L20:"📖",L21:"🌿",L22:"⚗",L23:"🧬",L24:"✦",L25:"👻",L31:"🩸",L32:"🌹",L33:"🍇",L34:"🍷",L35:"✿",L36:"💧",L41:"⛏",L42:"💎",L43:"🔮",L51:"☠",L52:"🛡",L53:"♙",L54:"⬟",L61:"✧",L71:"🏮",L72:"⛵",L73:"🚢",L74:"✹",L75:"⛓",L76:"♞",L81:"◆",L82:"⬡",L90:"⚙"
};

window.PHRASE_EN = {
  "世界属性体系根节点":"Root of the world's attribute system","基础元素分类":"Basic elemental classification","灵能属性分类":"Spiritual-energy classification","特殊属性分类":"Special-attribute classification","未知概念分类":"Unknown-concept classification",
  "基础元素":"Basic element","灵能属性":"Spiritual attribute","特殊属性":"Special attribute","未知概念":"Unknown concept","元素组合理论":"Elemental combination theory","元素系 + 灵能系":"Elements + Spiritual Energy",
  "魔法发动、语法与施放方式的总论":"Overview of activation, syntax, and casting","元素系，正灵能":"Elements and positive spiritual energy","元素系，负灵能":"Elements and negative spiritual energy","全属性可能":"All attributes possible",
  "魔能法则体系":"Arcane-law system","防御性 / 稳定性 / 秩序性":"Defensive / Stable / Orderly","攻击性 / 破坏性 / 诅咒性":"Offensive / Destructive / Cursing","白魔法体系":"White-magic system","增幅性 / 祝福性":"Amplifying / Blessing","调律性 / 修复性":"Harmonizing / Restorative","开发中的新语法体系":"New syntax under development","全属性可能，开发中":"All attributes possible; under development","魔法施放形式":"Magic casting form","施放方式":"Casting method",
  "血源的异化机制":"Mutation mechanism of Blood Origin","魔化生命本质":"Demonic alteration of life's essence","兽性变形与肉体进化":"Bestial transformation and physical evolution","古老力量的融合与继承":"Fusion and inheritance of ancient power","誓约与灵魂契约":"Oaths and soul contracts","血统上下制":"Bloodline hierarchy","以代价换取力量":"Power obtained through sacrifice",
  "虚空物质体系根节点":"Root of the void-matter system","蚀渊科技体系根节点":"Root of Abyss-Erosion technology","原表未记录具体机制":"No specific mechanism recorded","蚀星方舟技术":"Star-Eater Ark technology","蚀星方舟的产物":"Product of the Star-Eater Ark",
  "原树标题":"Original tree title","原文标题":"Explicit source title","原树分组":"Original tree grouping","公式明确 + 原树分组":"Explicit formula + original grouping","原树标题 / 连接":"Original title / connection","结构根节点":"Structural root","原树位置关系，待确认":"Original positional relation; pending confirmation","原文产物关系":"Explicit product relation","原树层级":"Original hierarchy","原文前提明确":"Explicit prerequisite","试验依赖，待确认":"Experimental dependency; pending confirmation","用户明确设定":"User-confirmed canon",
  "Learza 的终焉兵备计划Ⅰ":"Learza's Endwar Arsenal Plan I","Learza 的终焉兵备计划Ⅱ":"Learza's Endwar Arsenal Plan II",
  "Learza 智之贤者研究虚空":"Learza, Sage of Wisdom, researches the Void","黑物质研究":"Dark Matter research","黑物质可细胞化":"Cellular Dark Matter","第一代黑物质饰品":"First-generation Dark Matter accessory","第二代黑物质饰品":"Second-generation Dark Matter accessory","研究 Clavis 的虚空反应":"Research Clavis's Void reaction","Learza 的终焉兵备计划":"Learza's Endwar Arsenal Plan","罪的心脏":"Heart of Sin","Learza 禁忌研究总论":"Overview of Learza's forbidden research","禁忌种植研究材料":"Forbidden botanical research material","血葡萄的产物":"Product of the Blood Grape","脉生花的产物":"Product of Veinbloom","禁忌炼矿":"Forbidden mining","禁忌晶核":"Forbidden Crystal Core","禁忌晶核的产物":"Product of the Forbidden Crystal Core","仿生骸体":"Bionic Remains","仿生骸体的产物":"Product of Bionic Remains","仿生躯壳":"Bionic Vessel","仿生躯壳的产物":"Product of the Bionic Vessel","灵子研究":"Spiriton research","提灯“白夜”":"Lantern “White Night”","第一代幽灵舰":"First-generation Ghost Ship","第二代虚空幽灵舰":"Second-generation Void Ghost Ship","灵能舰首炮":"Psionic Bow Cannon","灵魂锁链":"Soul Chain","灵魂锁链的产物":"Product of the Soul Chain","灵魂注入黑物质的产物":"Product of Soul-Infused Dark Matter",
  "暂无已记录后续":"No recorded follow-up","突破界限 / 飞升成神":"Break limits / Ascend to godhood","吸血鬼 / 眷属":"Vampire / Thrall","血魔":"Blood Demon","人狼":"Werewolf","龙":"Dragon","恶魔":"Demon","魔人":"Demonkin"
};
