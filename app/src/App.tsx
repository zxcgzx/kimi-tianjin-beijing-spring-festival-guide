import { useEffect, useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Ticket, 
  Utensils, 
  Train, 
  Calendar,
  Phone,
  Info,
  Thermometer,
  AlertCircle,
  Star,
  ChevronLeft,
  ChevronRight,
  Navigation,
  Heart,
  Camera
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface Spot {
  name: string;
  time: string;
  ticket: string;
  description: string;
  details: string[];
  tips: string[];
  photos: { desc: string; url: string }[];
  transport: string;
  food: string[];
  optional?: boolean;
}

interface DayPlan {
  day: number;
  title: string;
  theme: string;
  city: string;
  spots: Spot[];
}

function resolvePhotoUrl(rawUrl: string): string {
  if (!rawUrl) return rawUrl;
  if (/^https?:\/\//i.test(rawUrl) || rawUrl.startsWith('data:')) return rawUrl;

  const normalized = rawUrl.startsWith('/') ? rawUrl.slice(1) : rawUrl;
  const base = import.meta.env.BASE_URL || './';
  return base.endsWith('/') ? `${base}${normalized}` : `${base}/${normalized}`;
}

function commonsPhotoUrl(filename: string, width = 1600): string {
  const encoded = encodeURIComponent(filename).replace(/[!'()*]/g, (c) =>
    `%${c.charCodeAt(0).toString(16).toUpperCase()}`
  );
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=${width}`;
}

const dayPlans: DayPlan[] = [
  {
    day: 1,
    title: "腊月二十六（2月13日）",
    theme: "京城中轴·皇家风范",
    city: "北京",
    spots: [
      {
        name: "天安门广场",
        time: "上午 1-1.5小时",
        ticket: "免费（需预约）",
        description: "世界上最大的城市广场，中国的象征，是每个中国人心中的圣地。",
        details: [
          "【广场规模】南北长880米，东西宽500米，面积达44万平方米",
          "【主要建筑】天安门城楼、人民英雄纪念碑、毛主席纪念堂、人民大会堂、中国国家博物馆",
          "【升旗仪式】每天日出时分举行，需提前1-2小时到场占位",
          "【历史意义】1949年10月1日，毛泽东主席在此宣告中华人民共和国成立"
        ],
        tips: [
          "必须提前在'天安门广场预约参观'小程序预约",
          "安检严格，禁止携带易燃易爆物品",
          "金水桥是单向通行，只进不出，建议先逛纪念堂、国博，最后过金水桥去故宫",
          "最佳游览路线：纪念堂→人民大会堂→天安门广场→登城楼→故宫",
          "带身份证，安检需要查验"
        ],
        photos: [
          { desc: "天安门广场（广场全景）", url: commonsPhotoUrl("Tiananmen Square (4011959478).jpg") },
          { desc: "天安门城楼（广场北端地标）", url: commonsPhotoUrl("Tiananmen at Tiananmen Square.jpg") },
          { desc: "人民英雄纪念碑（广场核心纪念建筑）", url: commonsPhotoUrl("1996 -247-9a Beijing Tiananmen Square Monument to the People's Heroes (5069069722).jpg") }
        ],
        transport: "地铁1号线天安门东站B口，或地铁2号线前门站",
        food: [
          "前门大街：各种老字号小吃",
          "大栅栏：传统北京美食"
        ]
      },
      {
        name: "毛主席纪念堂",
        time: "上午 1小时",
        ticket: "免费（需预约）",
        description: "瞻仰伟大领袖毛主席遗容的庄严场所，是全国爱国主义教育示范基地。",
        details: [
          "【开放时间】周二至周日8:00-12:00（法定节假日另行通知）",
          "【预约方式】'毛主席纪念堂'微信公众号，提前1-6天预约，每天12:30放票",
          "【瞻仰流程】排队→安检→购买鲜花（3元/支）→瞻仰→离场",
          "【注意事项】必须按预约时间入场，可以晚到但不能早到",
          "【存包要求】需在东门马路对面免费寄存包、相机、水杯等"
        ],
        tips: [
          "必须提前在'毛主席纪念堂'微信公众号预约",
          "存包点在东门马路对面，需过马路寄存",
          "进入后需脱帽、关闭手机、保持肃静",
          "瞻仰全程约30秒，都在走动中",
          "可在出口处领取纸质纪念票"
        ],
        photos: [
          { desc: "毛主席纪念堂（正面外观）", url: commonsPhotoUrl("Chairman Mao Memorial Hall (54137048485).jpg") },
          { desc: "毛主席纪念堂（广场视角）", url: commonsPhotoUrl("Chairman Mao Memorial Hall (54135740517).jpg") },
          { desc: "毛主席纪念堂（历史照片）", url: commonsPhotoUrl("Beijing-1978 Mao Memorial Hall Paul Burns.jpg") }
        ],
        transport: "天安门广场内，步行可达",
        food: [
          "附近前门大街有餐厅",
          "建议参观后用餐"
        ]
      },
      {
        name: "人民大会堂",
        time: "上午 1.5-2小时",
        ticket: "成人30元",
        description: "全国人民代表大会开会地，国家最高权力机关所在地，建筑宏伟壮观。",
        details: [
          "【建筑规模】建筑面积17.18万平方米，高46.5米",
          "【主要厅室】万人大礼堂、宴会厅、全国人大常委会会议厅、各省代表团会议厅",
          "【万人大礼堂】可容纳1万人，穹顶有巨型五角星灯",
          "【参观亮点】可参观部分开放的会议厅，感受国家政治中心的庄严"
        ],
        tips: [
          "预约：'人民大会堂参观预约'小程序，提前1-3天预约，每天17:00放票",
          "不卡时段，当日预约均可入场",
          "禁止携带液体，1楼大厅有免费水和纸杯",
          "可带2万毫安及以下充电宝，馆内不可用",
          "想拍万人大礼堂五角星的，记得带自拍杆"
        ],
        photos: [
          { desc: "人民大会堂（正面外观）", url: commonsPhotoUrl("Great Hall of the People Beijing China.jpg") },
          { desc: "人民大会堂（穹顶/室内视角）", url: commonsPhotoUrl("Great Hall of the People Beijing China1.jpg") },
          { desc: "人民大会堂（外景）", url: commonsPhotoUrl("GreatHallofthePeoplepic1.jpg") }
        ],
        transport: "天安门广场西侧，步行可达",
        food: [
          "1楼大厅有免费水",
          "附近前门大街有餐厅"
        ]
      },
      {
        name: "中国国家博物馆",
        time: "下午 2-3小时",
        ticket: "免费（需预约）",
        description: "世界上建筑面积最大的博物馆，馆藏珍贵文物140余万件，是中华文明的宝库。",
        details: [
          "【建筑规模】建筑面积近20万平方米，地上5层，地下2层",
          "【镇馆之宝】后母戊鼎、四羊方尊、击鼓说唱俑、金缕玉衣等",
          "【必看展览】B1层'古代中国'基本陈列，涵盖从远古到明清的中华文明史",
          "【特色展厅】'复兴之路'、'中国古代青铜器艺术'、'中国古代瓷器艺术'等"
        ],
        tips: [
          "必须提前在'国家博物馆'微信公众号预约，提前7天17:00放票",
          "必须按预约时段入场，迟到超时不让进",
          "地铁1号线天安门东站D口出，专门进国博的队伍",
          "时间紧张直奔B1'古代中国'展厅，全是国宝中的国宝",
          "国博很大，建议预留3-4小时",
          "可带2万毫安充电宝，但馆内不可用"
        ],
        photos: [
          { desc: "中国国家博物馆（外观）", url: commonsPhotoUrl("National Museum of China (9835116674).jpg") },
          { desc: "中国国家博物馆（外观·另一角度）", url: commonsPhotoUrl("National Museum of China (9835158855).jpg") },
          { desc: "中国国家博物馆（建筑全景）", url: commonsPhotoUrl("National Museum of China, Beijing.jpg") }
        ],
        transport: "地铁1号线天安门东站D口出",
        food: [
          "馆内有咖啡厅",
          "建议参观后在前门大街用餐"
        ]
      },
      {
        name: "中国人民革命军事博物馆",
        time: "下午 2小时",
        ticket: "免费（需预约）",
        description: "全国唯一的大型综合性军事博物馆，馆藏武器装备和历史文物丰富，是军事爱好者的天堂。",
        details: [
          "【建筑规模】建筑面积15.3万平方米，陈列面积近6万平方米",
          "【主要展厅】兵器馆、军事艺术馆、礼品馆、土地革命战争馆、抗日战争馆、解放战争馆",
          "【镇馆之宝】东风一号导弹、歼-5战斗机、T-34坦克、U-2侦察机残骸",
          "【特色展品】各类轻重武器、军用飞机、坦克装甲车辆、导弹等"
        ],
        tips: [
          "预约：'中国人民革命军事博物馆'微信公众号，提前6天预约",
          "每天8:00、12:00、17:00、20:00放票",
          "周一闭馆，请避开周一",
          "建议预留2-3小时，军事迷可能需要更长时间",
          "有儿童考古体验区，需单独预约"
        ],
        photos: [
          { desc: "中国人民革命军事博物馆（馆舍外观）", url: commonsPhotoUrl("2019 Chinese People's Revolutionary Military Museum.jpg") },
          { desc: "馆内展品（坦克）", url: commonsPhotoUrl("ZTZ-99A tank front 20170902.jpg") },
          { desc: "馆内展品（导弹）", url: commonsPhotoUrl("C-611 Missile 20170919.jpg") }
        ],
        transport: "地铁1号线/9号线军事博物馆站A口",
        food: [
          "馆内有简餐",
          "附近复兴路有餐厅"
        ]
      },
      {
        name: "故宫博物院",
        time: "下午至傍晚 3-4小时",
        ticket: "旺季60元，淡季40元（需预约）",
        description: "世界上现存规模最大、保存最完整的木质结构古建筑群，是明清两代皇宫，世界文化遗产。",
        details: [
          "【建筑规模】占地面积72万平方米，建筑面积约15万平方米，有宫殿70多座、房屋9000多间",
          "【主要建筑】午门、太和殿、中和殿、保和殿、乾清宫、交泰殿、坤宁宫、御花园",
          "【必看珍宝】珍宝馆（宁寿宫）、钟表馆（奉先殿），需另购票",
          "【历史价值】1420年建成，近600年历史，24位皇帝在此执政"
        ],
        tips: [
          "必须提前在'故宫博物院'微信公众号预约，提前7天20:00放票",
          "周一闭馆，请避开周一",
          "建议走东华门沿护城河到午门，避开天安门安检排队",
          "下午场11:00就能进，16:30闭馆",
          "建议路线：午门→太和殿→乾清宫→御花园→珍宝馆→神武门出",
          "神武门出后可上景山看故宫全景"
        ],
        photos: [
          { desc: "故宫午门（正门）", url: "/gugong-wumen.jpg" },
          { desc: "太和殿（外观）", url: commonsPhotoUrl("Hall of Supreme Harmony.JPG") },
          { desc: "太和殿（广场视角）", url: commonsPhotoUrl("Hall of Supreme Harmony 2018. Forbidden City.jpg") }
        ],
        transport: "地铁1号线天安门东站，或从东华门步行至午门",
        food: [
          "故宫冰窖餐厅：人均80-120元",
          "神武门外的四季民福烤鸭（需预约）"
        ]
      }
    ]
  },
  {
    day: 2,
    title: "腊月二十七（2月14日）",
    theme: "胡同漫步·京味体验",
    city: "北京",
    spots: [
      {
        name: "北京大观园",
        time: "上午 2-3小时",
        ticket: "成人40元，学生20元",
        description: "87版《红楼梦》电视剧拍摄地，以《红楼梦》为蓝本建造的仿古园林，是红学爱好者的朝圣地。",
        details: [
          "【园林规模】占地13公顷，建筑面积8000余平方米",
          "【主要景点】潇湘馆（林黛玉住所）、怡红院（贾宝玉住所）、蘅芜苑（薛宝钗住所）、稻香村、暖香坞、省亲别墅",
          "【经典场景】沁芳桥（黛玉葬花处）、凹晶溪馆、凸碧山庄",
          "【影视取景】87版《红楼梦》主要拍摄地，完美复刻书中场景"
        ],
        tips: [
          "门票可现场购买，建议提前网上购票",
          "建议租借讲解器或请导游，深入了解红楼故事",
          "穿汉服拍照非常出片，园内有汉服租赁",
          "最佳游览时间：3-5月海棠花开，或雪后",
          "春节有'元妃省亲'古装巡游活动",
          "雨天游览别有韵味，烟雨中的大观园更有红楼意境"
        ],
        photos: [
          { desc: "大观园（正门/入口）", url: commonsPhotoUrl("Main gate, Daguanyuan.jpg") },
          { desc: "大观园（怡红院）", url: commonsPhotoUrl("Yihongyuan, Daguanyuan.jpg") },
          { desc: "大观园（园内建筑）", url: commonsPhotoUrl("Dicuiting, Daguanyuan.jpg") }
        ],
        transport: "地铁4号线陶然亭站B口出，步行约15分钟；或公交56路、423路大观园站",
        food: [
          "园内有茶馆",
          "附近南来顺饭庄：地道北京美食"
        ]
      },
      {
        name: "恭王府",
        time: "上午 2-3小时",
        ticket: "成人40元，学生20元",
        description: "清代规模最大的一座王府，曾是和珅的府邸，也是《红楼梦》中大观园的原型，有'一座恭王府，半部清代史'之称。",
        details: [
          "【建筑规模】占地6万平方米，有30多处各式建筑群",
          "【三绝一宝】西洋门（唯一保存完整的清代西洋建筑）、大戏楼（全封闭木质结构，音响绝佳）、后罩楼（99间半）、福字碑（康熙御笔'天下第一福'）",
          "【主要景点】银安殿、嘉乐堂、多福轩、锡晋斋、葆光室、蝠池、方塘水榭",
          "【历史价值】见证了清朝从鼎盛到衰亡的历史"
        ],
        tips: [
          "必须提前在'恭王府博物馆'微信公众号预约，提前10天20:00放票",
          "周一闭馆，请避开周一",
          "建议路线：宫门→银安殿→葆光室→锡晋斋→后罩楼→西洋门→独乐峰→蝠池→福字碑→方塘水榭→出口",
          "福字碑排队较长，建议错峰",
          "可租借电子讲解器（5元/次）",
          "附近可一起游览什刹海"
        ],
        photos: [
          { desc: "恭王府大门", url: "/gongwang-main.jpg" },
          { desc: "银安殿", url: "/gongwang-yindian.jpg" },
          { desc: "恭王府花园", url: commonsPhotoUrl("北京恭王府花园.jpg") }
        ],
        transport: "地铁6号线北海北站B口出，步行约8分钟",
        food: [
          "同合居（什刹海店）：正宗鲁菜",
          "南门涮肉（后海店）：老北京火锅",
          "清真鸦儿李记小馆：爆肚、羊杂汤"
        ]
      },
      {
        name: "胡同漫步路线",
        time: "下午至晚上 3-4小时",
        ticket: "免费",
        description: "从炒豆胡同出发，穿越老北京胡同，感受最地道的京味生活，最后到达什刹海冰场体验冬日乐趣。",
        details: [
          "【炒豆胡同】老北京传统胡同，有僧王府等历史建筑",
          "【菊儿胡同】改造后的新四合院，传统与现代结合",
          "【黄瓦财神庙】供奉财神的小庙，香火旺盛",
          "【北锣鼓巷】比南锣鼓巷更安静，更有老北京味道",
          "【钟鼓楼】北京中轴线的北端点，元明清三代的报时中心",
          "【糖房咖啡】什刹海网红咖啡馆，可上房顶看风景",
          "【自由地】什刹海文创空间",
          "【什刹海冰场】北京最著名的天然冰场，冬季滑冰圣地",
          "【荷花市场吉市】什刹海夜市，有各种小吃和文创"
        ],
        tips: [
          "建议从炒豆胡同开始，一路向北漫步",
          "穿舒适的鞋子，胡同石板路不太好走",
          "糖房咖啡可上房顶拍照，俯瞰什刹海",
          "什刹海冰场冬季开放，需提前查开放时间",
          "傍晚时分什刹海最美，可拍夕阳",
          "荷花市场夜市晚上很热闹"
        ],
        photos: [
          { desc: "钟鼓楼", url: "/zhonggulou.jpg" },
          { desc: "什刹海冰场", url: "/shichahai-bing.jpg" },
          { desc: "南锣鼓巷", url: commonsPhotoUrl("南锣鼓巷.jpg") }
        ],
        transport: "地铁6号线/8号线南锣鼓巷站，或地铁8号线什刹海站",
        food: [
          "姚记炒肝：地道北京小吃",
          "文宇奶酪：双皮奶",
          "南门涮肉：老北京火锅",
          "什刹海夜市各种小吃"
        ]
      }
    ]
  },
  {
    day: 3,
    title: "大年初一",
    theme: "津门经典·万国风情",
    city: "天津",
    spots: [
      {
        name: "西北角早餐（可选）",
        optional: true,
        time: "早上 1小时",
        ticket: "人均10-30元（按实际消费）",
        description: "天津超高人气的早点打卡地之一，锅巴菜、煎饼馃子、面茶等一站吃齐，烟火气拉满。",
        details: [
          "【区域特点】老城厢烟火气集中地，早点密度高、选择多",
          "【必吃清单】锅巴菜（嘎巴菜）、煎饼馃子、面茶、老豆腐、炸糕等",
          "【节奏建议】建议只挑2-3样“主打”即可，别吃撑影响后续步行",
          "【排队预期】热门店铺可能排队，尽量早到",
          "【替代方案】如当天赶时间，可直接在小白楼/五大道附近解决早餐"
        ],
        tips: [
          "建议7:00-9:00到达，越晚越挤",
          "现金/移动支付都准备更稳妥（部分小店只收一种）",
          "带纸巾/湿巾更方便",
          "冬天早上更冷，注意保暖再出门"
        ],
        photos: [
          { desc: "锅巴菜（嘎巴菜）", url: commonsPhotoUrl("Gaba cai.JPG") },
          { desc: "煎饼馃子", url: commonsPhotoUrl("煎饼馃子制作过程5.jpg") },
          { desc: "面茶", url: commonsPhotoUrl("面茶.jpg") }
        ],
        transport: "地铁1号线西北角站，出站步行即可觅食",
        food: [
          "大福来（锅巴菜）：经典必吃",
          "煎饼馃子摊：看排队选择",
          "面茶/老豆腐：街边早点铺很多"
        ]
      },
      {
        name: "五大道文化旅游区",
        time: "上午 3-4小时",
        ticket: "免费（马车80元/人，铛铛车50元/人）",
        description: "汇聚2000多栋欧式建筑，被誉为'万国建筑博览会'，是天津最具代表性的历史文化街区。",
        details: [
          "【民园广场】五大道地标，英式古典风格，被誉为'天津的罗马斗兽场'，中央草坪是拍照圣地，地下有进口商品超市可逛",
          "【庆王府】门票24元，中西合璧的清代王府建筑，原为太监总管小德张的私宅，内部装饰华丽",
          "【疙瘩楼】意大利风格洋楼，外表布满瓷片，与瓷房子风格相似，外观拍照即可",
          "【先农大院】文艺打卡地，潮流文化聚集地，有咖啡馆和文创店，适合休息",
          "【睦南公园】春天海棠花绝美，是五大道的绿色明珠，适合散步"
        ],
        tips: [
          "建议乘坐观光马车游览（约40分钟），达达马蹄声很有氛围，配有专业讲解",
          "也可选择铛铛车（50元全天无限次乘坐），方便随时上下",
          "步行游览最推荐，可进入建筑内部参观，深度体验",
          "最佳拍照时间：上午9-11点，光线柔和，人少",
          "民园广场地下有进口商品超市，可顺便逛逛"
        ],
        photos: [
          { desc: "民园广场-五大道地标", url: "/minyuan.webp" },
          { desc: "五大道马车游览", url: "/wudadao-3.jpg" },
          { desc: "庆王府建筑", url: "/wudadao-2.jpg" }
        ],
        transport: "地铁1号线小白楼站，步行5分钟即到五大道核心区",
        food: [
          "桂园餐厅（成都道）：八珍豆腐、老爆三，人均80-120元",
          "益民餐厅（哈尔滨路）：二十多年的老字号，人均60-80元",
          "陈记锅巴菜（五大道附近）：早餐可吃锅巴菜、豆腐脑，人均10-15元"
        ]
      },
      {
        name: "天津外国语大学（马场道校区）",
        time: "中午 1小时",
        ticket: "免费（校园开放）",
        description: "电视剧《金粉世家》取景地，百年历史的法式建筑群，钟楼是标志性建筑，也是天津十景建筑之一。",
        details: [
          "【钟楼】建于1924-1926年，建筑面积4900余平方米，是16世纪文艺复兴时期的造型，红色砖墙穿越百年历史",
          "【建筑风格】高而凸起的屋顶属于法国蒙沙式结构穹顶，立面采用中心对称的古典三段式构图",
          "【影视剧取景】《金粉世家》《太平轮》《催眠大师》《末代皇后》等多部影视剧曾在此取景",
          "【历史背景】原为天津工商学院，抗战时期成为天津沦陷区的高校孤岛，拥有'煌煌北国望学府，巍巍工商独称尊'的美誉",
          "【北疆博物院】校园内的北疆博物院是中国最早的博物馆之一，有丰富的动植物标本和古生物化石"
        ],
        tips: [
          "从西北4门进入，钟楼就在校门右前方，十分显眼",
          "钟楼是拍照圣地，红色砖墙配蓝天非常出片",
          "校园内可参观北疆博物院，需提前预约",
          "《金粉世家》粉丝必打卡，可寻找剧中同款机位",
          "校园内安静，请保持安静，不要打扰学生学习"
        ],
        photos: [
          { desc: "天外钟楼全景", url: "/tianwai-1.jpg" },
          { desc: "钟楼建筑", url: "/tianwai-2.jpg" },
          { desc: "校园建筑", url: "/tianwai-3.jpg" }
        ],
        transport: "地铁1号线小白楼站，步行约10分钟；或地铁1号线营口道站",
        food: [
          "马村食堂：对外开放，量大份足，品类齐全",
          "附近五大道餐厅众多"
        ]
      },
      {
        name: "西开教堂",
        time: "下午 1小时",
        ticket: "免费",
        description: "天津最大的罗马式天主教堂，始建于1916年，是天津教区的主教座堂，具有百年历史。",
        details: [
          "【建筑特色】典型的罗曼式建筑风格，红黄色花砖外墙，双塔尖顶高达45米，是天津地标",
          "【彩色玻璃】教堂内部有精美的彩色玻璃窗，阳光照射时五彩斑斓，非常壮观",
          "【管风琴】教堂内有一架百年管风琴，每周日做礼拜时会奏响，声音浑厚悠远",
          "【历史价值】天津教区的主教座堂，具有重要的宗教和历史意义",
          "【历史故事】1916年落成时曾挤下1500人，抗日战争期间曾作为难民收容所"
        ],
        tips: [
          "下午14:00-15:00阳光照射彩色玻璃时最适合拍照，光影效果绝美",
          "请保持安静，不要穿短裙/短裤进入，尊重宗教场所",
          "周日有弥撒活动，可体验宗教氛围，管风琴演奏很震撼",
          "教堂对面是滨江道商圈，可顺便逛街吃饭",
          "最佳拍照机位：教堂外马路对面（西宁道与滨江道交叉口），可拍三座绿穹顶全景"
        ],
        photos: [
          { desc: "西开教堂内部彩色玻璃", url: "/xikai-real.jpg" },
          { desc: "西开教堂外观", url: "/xikai-outside.jpg" },
          { desc: "教堂穹顶", url: "/xikai-1.jpg" }
        ],
        transport: "地铁1号线/3号线营口道站，或地铁3号线西康路站",
        food: [
          "滨江道商圈：各种商场、餐厅，选择丰富",
          "耳朵眼炸糕（和平路店）：红豆馅炸糕，外酥里糯，人均5元",
          "桂发祥麻花（西宁道店）：酥脆香甜，人均10-30元"
        ]
      },
      {
        name: "瓷房子",
        time: "下午 1小时",
        ticket: "成人50元，学生30元",
        description: "中国唯一古瓷博物馆，用7亿多片古瓷器装饰的法式洋楼，被称为'中国古瓷艺术殿堂'。",
        details: [
          "【建筑历史】原为法式老洋楼，2002年开始用古瓷器进行装饰改造，历时8年完成",
          "【瓷器数量】使用了7亿多片古瓷片、13000多件古瓷器、300多尊石雕",
          "【装饰特色】外墙、阳台、屋顶都镶嵌着各种古瓷器，包括唐三彩、宋元青花、明清粉彩",
          "【镇馆之宝】有珍贵的汝窑、官窑、哥窑等宋代五大名窑瓷器",
          "【巨龙造型】外墙有一条巨龙盘旋形成China图案，非常震撼"
        ],
        tips: [
          "外观拍照即可，内部可不进（性价比一般，内部空间较小）",
          "最佳拍照机位在马路对面，可拍全景，巨龙造型很出片",
          "附近停车困难，建议乘坐公共交通",
          "可购买瓷器文创产品作为伴手礼",
          "建议游览时间30-40分钟，拍照打卡为主"
        ],
        photos: [
          { desc: "瓷房子外观", url: "/cifangzi-1.jpg" },
          { desc: "瓷器装饰细节", url: "/cifangzi-2.jpg" },
          { desc: "瓷房子（街景视角）", url: commonsPhotoUrl("天津的瓷房子.jpg") }
        ],
        transport: "地铁3号线和平路站D口出，步行450米",
        food: [
          "附近滨江道商圈餐厅众多",
          "狗不理包子（滨江道店）：体验老字号，人均80-100元"
        ]
      },
      {
        name: "张园",
        time: "下午 1-1.5小时",
        ticket: "门票/展演以现场为准",
        description: "天津老城核心区的历史风貌建筑群，建筑本体很出片，常有沉浸式展演与互动体验，适合作为“城市人文加餐”。",
        details: [
          "【建筑看点】老天津租界风貌的小洋楼与庭院空间，适合慢逛拍照",
          "【体验亮点】常见有沉浸式演绎展/互动项目（以当日场次与开放情况为准）",
          "【拍照建议】建议挑1-2个主楼+庭院机位即可，别在同一处耗太久",
          "【节奏定位】与瓷房子、张学良故居距离近，适合顺路插入"
        ],
        tips: [
          "优先把“有时间/有演出”的玩法放在张园，避免错过场次",
          "春节人流大，建议错峰进入、室内展区先逛",
          "如果当天行程偏赶，可在“张园/意风区”二选一",
          "以现场导览与指示牌为准，避免走回头路"
        ],
        photos: [
          { desc: "张园（外观）", url: commonsPhotoUrl("天津张园2022.5 (1).jpg") },
          { desc: "张园（建筑细节/庭院）", url: commonsPhotoUrl("天津张园2022.5 (3).jpg") },
          { desc: "张园（历史影像）", url: commonsPhotoUrl("Zhang Garden, Tianjin, 1920s.png") }
        ],
        transport: "地铁1号线鞍山道站/营口道站步行可达，或从滨江道商圈步行前往",
        food: [
          "滨江道商圈：餐厅选择丰富",
          "张园周边：咖啡馆/小吃店较多（以现场为准）"
        ]
      },
      {
        name: "张学良故居",
        time: "下午 1.5小时",
        ticket: "成人75元，学生/儿童55元",
        description: "少帅府，三层法式洋楼，是张学良与赵四小姐在天津的居住地，见证了他们的爱情故事。",
        details: [
          "【建筑规模】三层法式洋楼，巴洛克风格为主，占地面积1003平方米，建筑面积1418平方米",
          "【历史背景】1921年始建，1924-1931年间张学良在此居住，是与赵四小姐爱情开始的地方",
          "【内部陈设】复原了当年的客厅、卧室、书房等，保留了大量历史文物和私人物品",
          "【特色表演】包含免费讲解、相声表演、快板表演，可体验天津传统文化",
          "【冷知识】一楼钢琴是赵四小姐喜爱之物，琴键都是象牙制作；二楼地板是原版原漆"
        ],
        tips: [
          "节假日延长至21:00闭馆，晚上也可参观",
          "建议听讲解，讲解员像说相声一样生动有趣，了解张学良与赵四小姐的爱情故事",
          "可租借民国服装拍照，体验穿越感（门口租服装较贵，可砍价）",
          "故居各处都有解谜游戏线索，喜欢动脑的可以参与",
          "附近有张爱玲旧居（赤峰道83号），可顺便打卡"
        ],
        photos: [
          { desc: "张学良故居外观", url: "/zxl-1.jpg" },
          { desc: "故居内部客厅", url: "/zxl-2.jpg" },
          { desc: "张学良旧居（外景）", url: commonsPhotoUrl("张学良旧宅.jpg") }
        ],
        transport: "地铁3号线和平路站D口出，步行450米",
        food: [
          "四小姐咖啡厅：喝'张学良咖啡'，体验民国风情",
          "附近滨江道商圈餐厅众多"
        ]
      },
      {
        name: "街边小相声馆（可选）",
        time: "下午/晚上 1.5-2小时",
        ticket: "约30-60元",
        description: "来天津必听相声！街边小茶馆相声是最地道的津味体验，听一段相声，感受'哏儿都'的市井烟火气。",
        details: [
          "【街边小茶馆】天津街头巷尾有很多小型相声茶馆，价格亲民，氛围轻松",
          "【演出形式】多为本地相声演员表演，传统段子结合天津方言特色",
          "【演出内容】相声、快板、评书等曲艺表演，互动性强",
          "【演出时长】约1.5-2小时，春节期间可能有加场",
          "【特色体验】边喝茶边听相声，感受老天津人的休闲方式"
        ],
        tips: [
          "五大道、古文化街附近有很多街边小茶馆，可现场购票",
          "票价约30-60元，比大茶馆便宜很多",
          "不需要提前预约，随到随听",
          "茶馆内可点茶水、瓜子、小吃，人均消费不高",
          "如时间紧张，张学良故居内也有免费相声表演可供体验",
          "建议选择人多的茶馆，氛围更好"
        ],
        photos: [
          { desc: "街边小茶馆", url: "/yifeng-real.jpg" },
          { desc: "相声演出现场", url: "/yifeng-1.jpg" },
          { desc: "茶馆氛围", url: "/yifeng-2.jpg" }
        ],
        transport: "五大道、古文化街附近均有小茶馆，步行可达",
        food: [
          "茶馆内可点茶水、瓜子、小吃",
          "附近有各种天津特色小吃"
        ]
      },
      {
        name: "解放桥+世纪钟+津湾广场",
        time: "傍晚 2小时",
        ticket: "免费",
        description: "天津地标建筑群，海河畔的欧式建筑群夜景绝美，是天津的城市名片，傍晚至夜晚最佳。",
        details: [
          "【解放桥】建于1927年，天津版'外白渡桥'，钢铁结构，欧式风格，逢重大节日可开启",
          "【世纪钟】2000年为迎接新世纪而建，日月同辉设计，十二星座表盘，每天18:00钟声响起",
          "【津湾广场】海河畔欧式建筑群，汇集了众多餐厅、酒吧、咖啡馆，夜景绝美",
          "【海河游船】可乘船游览海河夜景（约50分钟），从水上欣赏两岸风光"
        ],
        tips: [
          "傍晚17:00-19:00最佳，可看日落+夜景",
          "解放桥逢重大节日可开启，非常壮观（可关注官方公告）",
          "天津站广场拍对岸津湾广场夜景最美",
          "海河边长椅拍河景倒影很有感觉",
          "桥下海河两岸晚上有街头表演，像演唱会一样热闹"
        ],
        photos: [
          { desc: "解放桥夜景", url: "/jiefangqiao-real.jpg" },
          { desc: "世纪钟", url: "/shijizhong.jpg" },
          { desc: "津湾广场", url: "/jinwan.jpg" }
        ],
        transport: "地铁3号线天津站站，或地铁2号线建国道站",
        food: [
          "津湾广场周边餐厅众多",
          "海河游船码头附近有小吃摊"
        ]
      },
      {
        name: "意大利风情街",
        time: "晚上 1.5小时",
        ticket: "免费",
        description: "保存完整的百年意大利建筑群，是亚洲唯一保存良好的意大利风貌建筑群，夜晚灯光璀璨。",
        details: [
          "【马可波罗广场】意风区的中心广场，有马可波罗铜像，是拍照打卡点",
          "【但丁广场】有意大利诗人但丁的雕像，周围建筑很有欧洲风情",
          "【历史建筑】汇集了200多栋意大利风格的洋楼，包括领事馆、兵营、教堂等",
          "【特色餐厅】有众多西餐厅、酒吧、咖啡馆，是天津夜生活的热门地点",
          "【夜景特色】夜晚灯光璀璨，浪漫至极，仿佛置身意大利小镇"
        ],
        tips: [
          "推荐在起士林西餐厅用餐，百年老字号，人均150-200元",
          "夜晚灯光璀璨，浪漫至极，适合情侣拍照",
          "可乘坐马车游览意风区，体验欧洲风情",
          "春节期间有意大利风情表演",
          "冬日晚间人流量较少，可以尽情打卡拍照"
        ],
        photos: [
          { desc: "意式风情区（街景）", url: commonsPhotoUrl("天津意式风情区街景.jpg") },
          { desc: "意式风情区（夜景氛围）", url: commonsPhotoUrl("Tianjin, China - Italian town in the evening 21248.JPG") },
          { desc: "意式风情区（欧式建筑群）", url: commonsPhotoUrl("Tianjin, China - Italian town 21274.JPG") }
        ],
        transport: "地铁2号线建国道站B口，步行560米",
        food: [
          "起士林西餐厅：百年老字号，德式西餐，人均150-200元",
          "马克西姆法餐厅：法式浪漫，人均200-300元",
          "塞纳河法国风味酒吧餐厅：氛围很好"
        ]
      },
      {
        name: "天津之眼",
        time: "晚上 1-2小时",
        ticket: "白天80元，晚上100元",
        description: "世界上唯一建在桥上的摩天轮，直径110米，是天津的地标性建筑，俯瞰海河夜景最佳。",
        details: [
          "【建筑特色】建在永乐桥上的摩天轮，直径110米，最高点120米，是世界上唯一建在桥上的摩天轮",
          "【轿厢配置】48个透明轿厢，每个可容纳8人，旋转一周约30分钟",
          "【夜景体验】可俯瞰海河夜景，视野极佳，天津市区尽收眼底",
          "【浪漫传说】据说在最高点接吻的情侣会永远在一起"
        ],
        tips: [
          "春节期间人流大，必须提前网上预约（微信公众号/美团）",
          "傍晚18:00-19:00前往最佳，可看日落+夜景",
          "如排队超过1小时，可在金刚桥拍全景，效果也很好",
          "轿厢内空间有限，不要携带大件行李",
          "周二至周日开放，周一白天检修"
        ],
        photos: [
          { desc: "天津之眼夜景", url: "/tianjin-eye-1.jpg" },
          { desc: "天津之眼全景", url: "/tianjin-eye.jpg" },
          { desc: "天津之眼（航拍视角）", url: commonsPhotoUrl("天津之眼航拍 DJI 0040.jpg") }
        ],
        transport: "地铁3号线金狮桥站，步行约15分钟",
        food: [
          "老永胜包子（天津之眼附近）：比狗不理更地道，本地人推荐",
          "金刚桥附近有小吃摊"
        ]
      }
    ]
  },
  {
    day: 4,
    title: "大年初二",
    theme: "博物馆藏·古镇年味",
    city: "天津",
    spots: [
      {
        name: "天津博物馆",
        time: "上午 2-3小时",
        ticket: "免费（需预约）",
        description: "天津最大的综合性博物馆，馆藏精品丰富，有'一鼎一壶一瓶'三大镇馆之宝，是了解天津历史文化的必去之地。",
        details: [
          "【镇馆之宝一】西周太保鼎：首批禁止出国(境)展览文物，国内唯一一件'梁山七器'，通高50.7厘米，重26公斤",
          "【镇馆之宝二】乾隆款珐琅彩芍药雉鸡玉壶春瓶：传世孤品，诗书画合璧的彩瓷艺术珍品，高16.3厘米",
          "【镇馆之宝三】范宽《雪景寒林图》：北宋山水画巅峰之作，现存于大陆的唯一范宽作品",
          "【其他珍品】战国楚王鼎、隋白釉双龙柄联腹传瓶、王羲之《寒切帖》唐摹本等",
          "【展览推荐】二楼《耀世奇珍》馆藏精品展必看，汇集所有镇馆之宝"
        ],
        tips: [
          "需提前在'天津博物馆'微信公众号预约",
          "建议直奔二楼《耀世奇珍》展厅，所有镇馆之宝都在这",
          "参观时间建议2-3小时，仔细看需要更长时间",
          "馆内有免费讲解服务，建议提前预约",
          "周一闭馆，请避开周一前往",
          "博物馆顶层有观景台，可眺望天津城市风光"
        ],
        photos: [
          { desc: "天津博物馆外观", url: "/tianbo-1.jpg" },
          { desc: "博物馆建筑", url: "/tianbo-2.jpg" },
          { desc: "太保鼎-镇馆之宝", url: "/taibao.jpg" }
        ],
        transport: "地铁5号线/6号线文化中心站K口出，步行约10分钟",
        food: [
          "博物馆周边有餐厅",
          "文化中心商圈餐饮丰富"
        ]
      },
      {
        name: "杨柳青古镇",
        time: "下午至晚上（建议14:00-21:00）",
        ticket: "古镇免费（石家大院约30元）",
        description: "千年古镇，杨柳青年画发源地，春节期间举办第28届杨柳青灯展，年味十足，是天津年味儿的天花板。",
        details: [
          "【古镇历史】始建于宋代，距今已有千年历史，是天津四大古镇之一，素有'北国江南''沽上扬州'的美誉",
          "【杨柳青年画】中国四大木版年画之一，以'胖娃娃'形象闻名，起于宋代、盛于清代，已被列入首批国家级非物质文化遗产",
          "【运河文化】京杭大运河的重要节点，孕育了独特的运河文化，昔日漕运码头繁华",
          "【鼎盛时期】镇上曾出现'家家会点染，户户善丹青'的兴旺景象",
          "【灯展特色】2025年第28届杨柳青灯展全免费开放，超过200组灯，17:30亮灯"
        ],
        tips: [
          "春节期间游客众多，建议下午14:00后到达",
          "自驾注意停车难，古镇附近几条路全部管控，需骑车或步行",
          "可购买杨柳青年画作为伴手礼，体验非遗文化",
          "古镇内有多家非遗体验店，可亲手制作年画、风筝",
          "民俗表演：舞龙舞狮、踩高跷、扭秧歌等",
          "灯展17:30亮灯，建议晚上欣赏"
        ],
        photos: [
          { desc: "杨柳青古镇灯会", url: "/yangliuqing-real.jpg" },
          { desc: "古镇街道", url: "/yangliuqing-1.jpg" },
          { desc: "灯会夜景", url: "/yangliuqing-2.jpg" }
        ],
        transport: "地铁2号线曹庄站A口，转603路公交车到政府站下车；或地铁3号线吴家窑站A1口，转175路到石家大院站",
        food: [
          "古镇小吃街：煎饼果子、熟梨糕、煎焖子、画糖画、茶汤、糖葫芦",
          "杨柳青老饭馆：本地菜，人均60-80元",
          "古镇农家乐：农家菜，人均50-70元"
        ]
      },
      {
        name: "石家大院",
        time: "下午 2小时",
        ticket: "约30元（学生半价）",
        description: "天津八大家之一石元仕的宅邸，清代民居建筑的典型代表，有'华北第一宅、天津第一家'美誉。",
        details: [
          "【建筑规模】占地6000多平方米，建筑面积2000多平方米，包含18个院落",
          "【院落布局】四进四合院，四合连套、院中有院、轴线明确、气派宏大",
          "【戏楼】北方最大的民宅戏楼，可容纳200人看戏，春节期间可能有戏曲演出",
          "【砖木石雕】独具特色，展示了清代建筑的精湛工艺",
          "【历史价值】展示了清代天津八大家的生活方式和建筑艺术"
        ],
        tips: [
          "戏楼、花园、佛堂等保存完好，值得细细观赏",
          "可了解杨柳青年画历史，石家是年画世家",
          "建议请讲解员，了解更多历史故事",
          "春节期间可能有传统戏曲表演",
          "开放时间：09:00-17:00（春节期间可能延长）"
        ],
        photos: [
          { desc: "石家大院", url: "/shijiadayuan-1.jpg" },
          { desc: "石府戏楼", url: "/shijiadayuan-2.jpg" },
          { desc: "石家大院（院落/门楼）", url: commonsPhotoUrl("Shiyuan tianjin doorways.jpg") }
        ],
        transport: "古镇内，步行可达",
        food: [
          "石家大院附近有小吃摊",
          "古镇小吃街各种美食"
        ]
      }
    ]
  },
  {
    day: 5,
    title: "大年初三",
    theme: "学府文化·灯会盛宴",
    city: "天津",
    spots: [
      {
        name: "天津大学",
        time: "上午 2小时",
        ticket: "免费",
        description: "中国近代第一所大学，始建于1895年，前身为北洋大学堂，校园环境优美，历史底蕴深厚。",
        details: [
          "【北洋广场】天津大学标志性广场，北洋大学堂旧址所在地，是校园的核心区域",
          "【四大湖泊】青年湖、敬业湖、友谊湖、爱晚湖，风景优美，适合散步",
          "【第九教学楼】北洋大学堂旧址，历史建筑，见证了中国近代教育的发展",
          "【冯骥才文学艺术研究院】建筑独特，值得一看",
          "【天大图书馆】现代建筑，外观宏伟，是校园地标之一"
        ],
        tips: [
          "地铁3号线天塔站，步行10分钟到东门",
          "校园内可骑行共享单车，方便游览",
          "建议从东门进入，依次参观北洋广场、图书馆、湖泊",
          "校园内有咖啡馆可休息",
          "与南开大学仅一墙之隔，建议一起参观"
        ],
        photos: [
          { desc: "北洋广场", url: "/tianda-1.jpg" },
          { desc: "天大校园湖泊", url: "/tianda-2.jpg" },
          { desc: "天津大学（校门/地标）", url: commonsPhotoUrl("天津大学校门.jpg") }
        ],
        transport: "地铁3号线天塔站，步行10分钟",
        food: [
          "校园内有食堂（部分可用现金）",
          "校园周边餐馆众多"
        ]
      },
      {
        name: "南开大学",
        time: "下午 2小时",
        ticket: "免费",
        description: "与天津大学一墙之隔，是中国著名的综合性大学，校园环境优美，文化底蕴深厚。",
        details: [
          "【马蹄湖】夏季荷花盛开极美，冬季有候鸟，是校园最美的地方",
          "【思源堂】校内最古老建筑，罗马风格，建于1923年，历史悠久",
          "【张伯苓塑像】南开创办人，教育家，校园地标之一",
          "【'我是爱南开的'题词墙】网红打卡点，游客必拍",
          "【周恩来总理像】南开杰出校友，校园内有多处纪念",
          "【南开校钟】历史见证，具有重要的纪念意义"
        ],
        tips: [
          "与天津大学一墙之隔，建议一起参观（天大→南开）",
          "西南村有众多隐藏小吃，中午可在那用餐",
          "马蹄湖是拍照圣地，夏天荷花最美",
          "思源堂是校内最古老建筑，值得一看",
          "校园内可骑行共享单车"
        ],
        photos: [
          { desc: "马蹄湖", url: "/nankai-1.jpg" },
          { desc: "思源堂", url: "/nankai-2.jpg" },
          { desc: "南开大学（东门）", url: commonsPhotoUrl("天津南开大学东门.jpg") }
        ],
        transport: "地铁3号线周邓纪念馆站",
        food: [
          "西南村小吃街：老豆腐、锅巴菜、煎饼果子、炸串，人均20-40元",
          "八里台附近餐馆：人均50-80元"
        ]
      },
      {
        name: "周恩来邓颖超纪念馆（可选）",
        optional: true,
        time: "中午/下午 1-1.5小时",
        ticket: "免费（可能需预约，以官方为准）",
        description: "室内为主的纪念馆，适合在寒冷或体力下降时作为“机动补位点”，系统了解周恩来与邓颖超的生平与历史足迹。",
        details: [
          "【参观价值】主题展览+史料文物，内容信息密度高，适合亲子/长辈",
          "【场景适配】天气太冷、走不动、想要室内休息时非常合适",
          "【行程插入】可放在“天大→周邓→南开”或“天大→南开→周邓”之间",
          "【参观时长】建议60-90分钟，重点看主展区即可"
        ],
        tips: [
          "如遇预约/限流，以官方渠道与现场提示为准",
          "优先室内展区，节省体力",
          "拍照请遵守馆内规定（部分展区可能禁拍）",
          "与水上公园、天塔等也可顺路组合"
        ],
        photos: [
          { desc: "周邓纪念馆（建筑外观）", url: commonsPhotoUrl("Zhou Enlai Deng Yingchao Memorial Hall Tianjin.jpg") },
          { desc: "周邓纪念馆（馆区景观）", url: commonsPhotoUrl("周邓纪念馆09427.jpg") },
          { desc: "周恩来与邓颖超雕塑", url: commonsPhotoUrl("Statue of Zhou Enlai and Deng Yingchao.jpg") }
        ],
        transport: "地铁3号线周邓纪念馆站，步行可达",
        food: [
          "南开西南村小吃街：离得近，适合顺路补给",
          "天塔/八里台附近：餐馆选择多"
        ]
      },
      {
        name: "水西公园津彩大灯会",
        time: "下午至晚上 4-5小时",
        ticket: "成人约39.9元，优待票29.9元",
        description: "京津冀独家山海主题灯会，8大主题分区，32个绝美灯组，8000余盏彩灯，是天津最大的灯会。",
        details: [
          "【规模超大】占地20万平方米，25万㎡光影空间，场地之阔宛如灯火海洋",
          "【灯组绚丽】8大主题分区，32个绝美灯组，8000余盏彩灯",
          "【非遗工艺】自贡非遗匠人手作，创世女神高达十余米",
          "【沉浸体验】紧扣《山海经》主题，穿越上古时代",
          "【精彩演艺】舞龙醒狮、仙尊赐福、火凤凌空、财神驾到",
          "【游乐设施】海盗船、彩虹滑梯、户外攀岩、大摆锤",
          "【年货市集】琳琅满目，应有尽有"
        ],
        tips: [
          "14:00-22:00开放，春节期间有免费接驳车",
          "建议14:00到达，先逛白天景色，17:30亮灯后欣赏夜景",
          "无人机表演19:30、20:30（具体以当日公告为准）",
          "划重点：周一无表演，避开周一前往",
          "南门入口处有游客服务中心，提供免费热姜茶、白开水",
          "园内有灯会专用电动代步车可租赁（20元/小时）",
          "元宵节期间新增踩高跷、舞狮互动、青白蛇快闪、财神不倒翁"
        ],
        photos: [
          { desc: "水西公园灯会", url: "/shuixi-real.png" },
          { desc: "创世女神灯组", url: "/shuixi-1.jpg" },
          { desc: "金龙彩灯", url: "/shuixi-2.jpg" }
        ],
        transport: "地铁6号线一中心医院站D口，转公交640路/869路到水西公园南门；或地铁11号线水上公园西路站D口，转公交845路到侯台花园站；春节期间有免费接驳车",
        food: [
          "园内有小吃街和年货市集",
          "各种特色小吃摊位"
        ]
      }
    ]
  }
];

const beijingFoodRecommendations = [
  { name: "北京烤鸭", place: "四季民福/全聚德", price: "200-300元/只", tag: "北京名片", desc: "外皮酥脆，肉质鲜嫩，配薄饼、葱、黄瓜、甜面酱" },
  { name: "涮羊肉", place: "南门涮肉/满恒记", price: "100-150元/人", tag: "冬日必备", desc: "铜锅炭火，清汤锅底，鲜嫩羊肉蘸麻酱" },
  { name: "炸酱面", place: "海碗居/方砖厂", price: "20-30元", tag: "老北京味", desc: "手擀面配炸酱、黄瓜丝、豆芽、萝卜丝" },
  { name: "豆汁焦圈", place: "尹三豆汁", price: "5-10元", tag: "挑战味蕾", desc: "老北京特色早餐，酸爽独特" },
  { name: "卤煮火烧", place: "门框胡同卤煮", price: "30-40元", tag: "地道小吃", desc: "猪肠、猪肺、火烧，老北京人最爱" },
  { name: "炒肝", place: "姚记炒肝", price: "10-15元", tag: "早餐首选", desc: "猪肝、猪肠勾芡，蒜香浓郁" },
  { name: "驴打滚", place: "护国寺小吃", price: "10-15元", tag: "传统甜点", desc: "糯米卷红豆沙，外裹黄豆面" },
  { name: "豌豆黄", place: "护国寺小吃", price: "10-15元", tag: "宫廷点心", desc: "豌豆制成，口感细腻，清甜爽口" }
];

const tianjinFoodRecommendations = [
  { name: "锅巴菜（嘎巴菜）", place: "大福来（西北角）", price: "4-5元", tag: "早餐必吃", desc: "绿豆煎饼切条+卤汁+麻酱，天津人的早餐标配" },
  { name: "煎饼果子", place: "二嫂子/南楼煎饼", price: "7-10元", tag: "天津名片", desc: "绿豆面+鸡蛋+馃箅儿，天津人的骄傲" },
  { name: "耳朵眼炸糕", place: "丁字沽路摊点", price: "3-5元", tag: "传统小吃", desc: "外酥里糯，豆沙馅香甜，天津三绝之一" },
  { name: "面茶", place: "西北角早点铺", price: "5-8元", tag: "特色早餐", desc: "糜子面糊+双层芝麻酱，转着喝才正宗" },
  { name: "狗不理包子", place: "狗不理总店", price: "50-80元/笼", tag: "老字号", desc: "传统老字号，三鲜包最经典，天津三绝之一" },
  { name: "八珍豆腐", place: "桂园餐厅", price: "40-60元", tag: "津菜代表", desc: "海鲜+嫩豆腐，天津特色菜，鲜美可口" },
  { name: "桂发祥十八街麻花", place: "古文化街", price: "10-30元", tag: "伴手礼", desc: "酥脆香甜，多种口味，天津三绝之一" },
  { name: "熟梨糕", place: "街头摊位", price: "5-10元", tag: "传统零食", desc: "蒸米糕+果酱，童年味道" }
];

const transportInfo = [
  { line: "北京地铁1号线", spots: "天安门广场、故宫、军事博物馆", time: "05:00-23:00" },
  { line: "北京地铁4号线", spots: "大观园（陶然亭站）、西单", time: "05:00-23:00" },
  { line: "北京地铁6号线", spots: "恭王府（北海北站）、南锣鼓巷、什刹海", time: "05:00-23:00" },
  { line: "北京地铁8号线", spots: "什刹海、南锣鼓巷", time: "05:00-23:00" },
  { line: "天津地铁1号线", spots: "五大道（小白楼）、西北角、西开教堂、天津外国语大学", time: "06:00-22:30" },
  { line: "天津地铁2号线", spots: "天津站、意式风情区、建国道、杨柳青古镇（曹庄站换乘）", time: "06:00-22:30" },
  { line: "天津地铁3号线", spots: "天津站、天津之眼、周邓纪念馆（天大/南开）、瓷房子、张学良故居", time: "06:00-22:30" },
  { line: "天津地铁5号线/6号线", spots: "天津博物馆（文化中心站）、水西公园（一中心医院站换乘）", time: "06:00-22:30" }
];

const emergencyContacts = [
  { name: "北京地铁服务热线", phone: "010-68345678" },
  { name: "天津地铁服务热线", phone: "022-85568890" },
  { name: "旅游投诉", phone: "12301" },
  { name: "市民服务热线", phone: "12345" },
  { name: "急救", phone: "120" },
  { name: "报警", phone: "110" }
];

// Image Gallery Component
function ImageGallery({ photos }: { photos: { desc: string; url: string }[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  useEffect(() => {
    setHasError(false);
  }, [currentIndex]);

  const currentPhoto = photos[currentIndex];
  const currentSrc = resolvePhotoUrl(currentPhoto.url);

  return (
    <div className="relative">
      <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
        {hasError ? (
          <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">
            图片加载失败（可稍后重试）
          </div>
        ) : (
          <img 
            src={currentSrc} 
            alt={currentPhoto.desc}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            onError={() => setHasError(true)}
          />
        )}
      </div>
      <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
        {currentPhoto.desc}
      </div>
      {photos.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-2 right-1/2 translate-x-1/2 flex gap-1">
            {photos.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full ${idx === currentIndex ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'day1' | 'day2' | 'day3' | 'day4' | 'day5' | 'food' | 'tips'>('overview');

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-red-50">
      {/* Hero Section */}
      <header className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-red-400 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="text-center">
            <Badge className="bg-yellow-500 text-red-900 mb-4 text-lg px-4 py-1">
              <Calendar className="w-4 h-4 mr-2 inline" />
              2026年春节假期
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-float">
              🏮 北京天津五日游攻略
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl opacity-90 mb-6">
              腊月二十六至二十七·北京 | 大年初一至初三·天津
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Badge variant="outline" className="border-white text-white">
                <Thermometer className="w-4 h-4 mr-1" /> -5℃~5℃
              </Badge>
              <Badge variant="outline" className="border-white text-white">
                <MapPin className="w-4 h-4 mr-1" /> 北京+天津
              </Badge>
              <Badge variant="outline" className="border-white text-white">
                <Heart className="w-4 h-4 mr-1" /> 家人同行
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-md overflow-x-auto">
        <div className="flex justify-start sm:justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 min-w-max">
          {[
            { id: 'overview', label: '总览', icon: MapPin },
            { id: 'day1', label: '北京D1', icon: Calendar },
            { id: 'day2', label: '北京D2', icon: Calendar },
            { id: 'day3', label: '天津D1', icon: Calendar },
            { id: 'day4', label: '天津D2', icon: Calendar },
            { id: 'day5', label: '天津D3', icon: Calendar },
            { id: 'food', label: '美食', icon: Utensils },
            { id: 'tips', label: '贴士', icon: Info }
          ].map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab(tab.id as any)}
              className={`${activeTab === tab.id ? 'bg-red-600 hover:bg-red-700' : ''} text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 whitespace-nowrap flex-shrink-0`}
            >
              <tab.icon className="w-4 h-4 mr-1" />
              {tab.label}
            </Button>
          ))}
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        {/* Overview Section */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Quick Summary */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-2xl text-gradient">📋 行程总览</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
                  {dayPlans.map((plan) => {
                    const optionalCount = plan.spots.filter((s) => s.optional).length;
                    const mainCount = plan.spots.length - optionalCount;
                    return (
                      <div 
                        key={plan.day} 
                        className={`p-3 sm:p-4 rounded-lg border cursor-pointer hover:shadow-lg transition-shadow ${
                          plan.city === '北京' 
                            ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100' 
                            : 'bg-gradient-to-br from-red-50 to-amber-50 border-red-100'
                        }`}
                        onClick={() => setActiveTab(`day${plan.day}` as any)}
                      >
                        <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                          <Badge className={`${plan.city === '北京' ? 'bg-blue-600' : 'bg-red-600'} text-xs`}>
                            {plan.city}
                          </Badge>
                        </div>
                        <h3 className="font-bold text-xs sm:text-sm mb-1">{plan.title}</h3>
                        <p className="text-[10px] sm:text-xs text-gray-600">{plan.theme}</p>
                        <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
                          {mainCount}个景点{optionalCount > 0 ? `（含${optionalCount}个备选）` : ''}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Route Map */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-2xl text-gradient">
                  <Navigation className="inline w-6 h-6 mr-2" />
                  五日路线总览
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
                    <Badge className="bg-blue-600 mb-2">北京·腊月二十六（2月13日）</Badge>
                    <p className="text-sm">天安门广场 → 毛主席纪念堂 → 人民大会堂 → 国家博物馆 → 军事博物馆 → 故宫博物院</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
                    <Badge className="bg-teal-600 mb-2">北京·腊月二十七（2月14日）</Badge>
                    <p className="text-sm">北京大观园（红楼梦）→ 恭王府 → 胡同漫步（炒豆胡同→菊儿胡同→黄瓦财神庙→北锣鼓巷→钟鼓楼→糖房→自由地→什刹海冰场→荷花市场吉市）</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-red-50 to-amber-50 rounded-lg">
                    <Badge className="bg-red-600 mb-2">天津·大年初一</Badge>
                    <p className="text-sm">
                      主线：五大道 → 天津外国语大学（金粉世家取景地）→ 西开教堂 → 瓷房子 → 张园 → 张学良故居 → 解放桥/世纪钟/津湾广场 → 意大利风情街 → 天津之眼
                      <br/>
                      备选：西北角早餐、街边小相声馆
                    </p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
                    <Badge className="bg-amber-600 mb-2">天津·大年初二</Badge>
                    <p className="text-sm">天津博物馆（镇馆之宝）→ 杨柳青古镇 → 石家大院</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg">
                    <Badge className="bg-orange-600 mb-2">天津·大年初三</Badge>
                    <p className="text-sm">
                      主线：天津大学 → 南开大学 → 水西公园津彩大灯会
                      <br/>
                      备选：周恩来邓颖超纪念馆
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Family Message */}
            <Card className="card-shadow bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
              <CardContent className="p-6 text-center">
                <Heart className="w-8 h-8 text-pink-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-pink-700 mb-4">❤️ 写给亲爱的家人们</h2>
                
                <div className="space-y-4 text-left">
                  <div className="bg-white/70 p-4 rounded-lg">
                    <p className="text-pink-700 italic">
                      北京的春节，是天安门的庄严，是故宫的红墙，是什刹海的冰场。<br/>
                      但最美的风景，是家人围坐笑语融融的团圆暖意，是遥念未能相聚的姨妈与迢迢"山水"的绵长牵挂。
                    </p>
                  </div>
                  
                  <div className="bg-white/70 p-4 rounded-lg">
                    <p className="text-pink-700 italic">
                      天津的春节，是五大道的灯笼，是杨柳青的年画，是水西公园的灯火。<br/>
                      但最美的风景，是围炉笑谈津门旧事的灯火可亲，是遥寄坚守岗位的老舅与悠悠海河的深切惦念。
                    </p>
                  </div>
                  
                  <div className="text-center mt-4">
                    <p className="text-pink-800 font-medium">
                      慢一点，暖一点，团圆就是年。<br/>
                      祝大家：新春安康，笑口常开，爱意绵长 ❤️
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-4 rounded-lg mt-4 border border-amber-200">
                    <p className="text-amber-800 italic text-center">
                      谨向悉心规划行程、倾力护航全程的小姨与小姨夫致以深深谢意——<br/>
                      这份藏在攻略细节里的牵挂，亦是春节团圆图景中温暖而明亮的一笔。
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Day Plans */}
        {(activeTab === 'day1' || activeTab === 'day2' || activeTab === 'day3' || activeTab === 'day4' || activeTab === 'day5') && (
          <div className="space-y-6">
            {dayPlans
              .filter((plan) => activeTab === `day${plan.day}`)
              .map((plan) => (
                <div key={plan.day} className="space-y-6">
                  <div className="text-center py-4 sm:py-6">
                    <Badge className={`text-sm sm:text-lg px-3 sm:px-4 py-1 mb-2 ${plan.city === '北京' ? 'bg-blue-600' : 'bg-red-600'}`}>
                      {plan.title} · {plan.city}
                    </Badge>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">{plan.theme}</h2>
                  </div>

                  {/* Spots */}
                  <div className="space-y-6">
                    {plan.spots.map((spot, idx) => (
                      <Card key={idx} className="bg-white border-amber-200 overflow-hidden card-shadow">
                        <CardContent className="p-0">
                          {/* Image Gallery */}
                          <div className="p-4 pb-0">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs text-gray-500 flex items-center">
                                <Camera className="w-3 h-3 mr-1" />
                                {spot.optional ? '备选景点 · ' : ''}本景点有{spot.photos.length}张图片供参考，可左右滑动查看
                              </span>
                            </div>
                            <ImageGallery photos={spot.photos} />
                          </div>

                          <div className="p-3 sm:p-4">
                            {/* Header */}
                            <div className="flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
                              <div className={`text-white w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold shrink-0 text-base sm:text-lg ${plan.city === '北京' ? 'bg-blue-600' : 'bg-red-600'}`}>
                                {idx + 1}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h3 className="font-bold text-lg sm:text-xl">{spot.name}</h3>
                                  {spot.optional && (
                                    <Badge className="bg-amber-600 text-[10px] sm:text-xs">备选</Badge>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-1.5 sm:mt-2">
                                  <Badge variant="outline" className="text-[10px] sm:text-xs">
                                    <Clock className="w-3 h-3 mr-1" />
                                    {spot.time}
                                  </Badge>
                                  <Badge variant="outline" className="text-[10px] sm:text-xs">
                                    <Ticket className="w-3 h-3 mr-1" />
                                    {spot.ticket}
                                  </Badge>
                                </div>
                              </div>
                            </div>

                            {/* Description */}
                            <p className="text-gray-700 mb-3 sm:mb-4 text-sm sm:text-base">{spot.description}</p>

                            {/* Details */}
                            <div className="bg-amber-50 p-3 sm:p-4 rounded-lg mb-3 sm:mb-4">
                              <h4 className="font-semibold text-xs sm:text-sm mb-2 sm:mb-3 text-amber-800 flex items-center">
                                <Info className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                                详细介绍
                              </h4>
                              <ul className="space-y-1.5 sm:space-y-2">
                                {spot.details.map((detail, dIdx) => (
                                  <li key={dIdx} className="text-xs sm:text-sm text-gray-700">{detail}</li>
                                ))}
                              </ul>
                            </div>

                            {/* Tips */}
                            <div className="bg-green-50 p-3 sm:p-4 rounded-lg mb-3 sm:mb-4">
                              <h4 className="font-semibold text-xs sm:text-sm mb-2 sm:mb-3 text-green-800 flex items-center">
                                <Star className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                                实用贴士
                              </h4>
                              <ul className="space-y-1.5 sm:space-y-2">
                                {spot.tips.map((tip, tIdx) => (
                                  <li key={tIdx} className="text-xs sm:text-sm text-green-700 flex items-start gap-1.5 sm:gap-2">
                                    <span className="text-green-500 mt-0.5">•</span>
                                    <span>{tip}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Transport */}
                            <div className="bg-blue-50 p-2.5 sm:p-3 rounded-lg mb-3 sm:mb-4">
                              <h4 className="font-semibold text-xs sm:text-sm mb-1 text-blue-800 flex items-center">
                                <Train className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                                交通指南
                              </h4>
                              <p className="text-xs sm:text-sm text-blue-700">{spot.transport}</p>
                            </div>

                            {/* Food */}
                            <div className="bg-orange-50 p-2.5 sm:p-3 rounded-lg">
                              <h4 className="font-semibold text-xs sm:text-sm mb-1.5 sm:mb-2 text-orange-800 flex items-center">
                                <Utensils className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                                周边美食
                              </h4>
                              <ul className="space-y-1">
                                {spot.food.map((f, fIdx) => (
                                  <li key={fIdx} className="text-xs sm:text-sm text-orange-700">{f}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Food Section */}
        {activeTab === 'food' && (
          <div className="space-y-6">
            <Card className="overflow-hidden card-shadow">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4 text-gradient">🍜 北京美食</h2>
                <div className="section-divider mb-6"></div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {beijingFoodRecommendations.map((food, idx) => (
                    <Card key={idx} className="bg-gradient-to-br from-blue-50 to-cyan-50">
                      <CardContent className="p-3 sm:p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1 min-w-0 pr-2">
                            <h3 className="font-bold text-base sm:text-lg">{food.name}</h3>
                            <p className="text-[10px] sm:text-xs text-gray-500">{food.desc}</p>
                          </div>
                          <Badge className="bg-blue-600 text-[10px] sm:text-xs shrink-0">{food.tag}</Badge>
                        </div>
                        <div className="flex justify-between items-center text-xs sm:text-sm">
                          <span className="text-gray-600 truncate mr-2">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
                            {food.place}
                          </span>
                          <span className="font-bold text-blue-600 shrink-0">{food.price}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Separator className="my-4 sm:my-6" />

                <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gradient">🍜 天津美食</h2>
                <div className="section-divider mb-4 sm:mb-6"></div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {tianjinFoodRecommendations.map((food, idx) => (
                    <Card key={idx} className="bg-gradient-to-br from-amber-50 to-red-50">
                      <CardContent className="p-3 sm:p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1 min-w-0 pr-2">
                            <h3 className="font-bold text-base sm:text-lg">{food.name}</h3>
                            <p className="text-[10px] sm:text-xs text-gray-500">{food.desc}</p>
                          </div>
                          <Badge className="bg-red-600 text-[10px] sm:text-xs shrink-0">{food.tag}</Badge>
                        </div>
                        <div className="flex justify-between items-center text-xs sm:text-sm">
                          <span className="text-gray-600 truncate mr-2">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1" />
                            {food.place}
                          </span>
                          <span className="font-bold text-red-600 shrink-0">{food.price}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tips Section */}
        {activeTab === 'tips' && (
          <div className="space-y-6">
            {/* Transport */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-xl">
                  <Train className="inline w-6 h-6 mr-2" />
                  交通指南
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transportInfo.map((t, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge className={t.line.includes('北京') ? 'bg-blue-600' : 'bg-red-600'}>{t.line}</Badge>
                        <span className="text-sm">{t.spots}</span>
                      </div>
                      <span className="text-xs text-gray-500">{t.time}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-amber-50 rounded-lg">
                  <p className="text-sm text-amber-700">
                    <Info className="w-4 h-4 inline mr-1" />
                    支付方式：北京/天津地铁APP、支付宝/微信乘车码、现金购票
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Important Tips */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">
                  <AlertCircle className="inline w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                  实用贴士
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="p-3 sm:p-4 bg-red-50 rounded-lg border border-red-200">
                    <h4 className="font-bold text-red-700 mb-2 text-sm sm:text-base">🎫 重要预约</h4>
                    <ul className="text-xs sm:text-sm space-y-1 text-red-600">
                      <li>• 天安门广场：'天安门广场预约参观'小程序，提前1-7天</li>
                      <li>• 毛主席纪念堂：'毛主席纪念堂'公众号，提前1-6天，12:30放票</li>
                      <li>• 人民大会堂：'人民大会堂参观预约'小程序，提前1-3天，17:00放票</li>
                      <li>• 国家博物馆：'国家博物馆'公众号，提前7天，17:00放票</li>
                      <li>• 故宫博物院：'故宫博物院'公众号，提前7天，20:00放票</li>
                      <li>• 恭王府：'恭王府博物馆'公众号，提前10天，20:00放票</li>
                      <li>• 军事博物馆：'中国人民革命军事博物馆'公众号，提前6天</li>
                      <li>• 天津博物馆：'天津博物馆'微信公众号预约</li>
                      <li>• 天津之眼：微信公众号/美团预约</li>
                    </ul>
                  </div>

                  <div className="p-3 sm:p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <h4 className="font-bold text-amber-700 mb-2 text-sm sm:text-base">🧳 行李准备</h4>
                    <ul className="text-xs sm:text-sm space-y-1 text-amber-600">
                      <li>• 保暖衣物：羽绒服、围巾、手套（春节期间-5℃~5℃）</li>
                      <li>• 舒适鞋子：步行较多，建议运动鞋</li>
                      <li>• 充电宝、身份证、少量现金</li>
                      <li>• 暖宝宝：晚上看灯会必备</li>
                      <li>• 润唇膏、润肤霜：北方天气干燥</li>
                    </ul>
                  </div>

                  <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-bold text-blue-700 mb-2 text-sm sm:text-base">⚠️ 注意事项</h4>
                    <ul className="text-xs sm:text-sm space-y-1 text-blue-600">
                      <li>• 北京景点大多周一闭馆，请提前查询</li>
                      <li>• 天安门区域安检严格，禁止携带易燃易爆物品</li>
                      <li>• 毛主席纪念堂、人民大会堂需存包</li>
                      <li>• 故宫建议从东华门进，避开天安门安检排队</li>
                      <li>• 北京饭菜份量比南方大，点菜注意适量</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">
                  <Phone className="inline w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                  紧急联系
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                  {emergencyContacts.map((contact, idx) => (
                    <div key={idx} className="p-2 sm:p-3 bg-gray-50 rounded text-center">
                      <p className="text-xs sm:text-sm text-gray-500">{contact.name}</p>
                      <p className="font-bold text-sm sm:text-lg text-red-600">{contact.phone}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 sm:py-8 mt-8 sm:mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg sm:text-2xl mb-2">🎉 祝您在北京天津度过一个欢乐祥和的春节！</p>
          <p className="text-gray-400 text-xs sm:text-sm">
            京城古韵 + 津门风情，一次旅行，双重体验！
          </p>
          <Separator className="my-3 sm:my-4 bg-gray-700" />
          <p className="text-[10px] sm:text-xs text-gray-500">
            攻略整理时间：2025年2月4日 | 信息来源：小红书、抖音、携程、马蜂窝、北京本地宝、天津本地宝等
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
