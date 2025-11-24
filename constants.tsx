import React from 'react';
import { 
  Plane, 
  Train, 
  MapPin, 
  Camera, 
  Utensils, 
  Coffee, 
  BedDouble, 
  Sun,
  CloudRain,
  Cloud,
  Car
} from 'lucide-react';
import { ItineraryData } from './types';

export const ITINERARY_DATA: ItineraryData = {
  day1: {
    date: "2026年2月7日 (六)",
    location: "香港 -> 東京 (淺草)",
    weather: { temp: "8°C", condition: "Cloudy", icon: <Cloud className="w-8 h-8 text-gray-200" /> },
    events: [
      {
        id: "d1-1",
        time: "09:05",
        title: "啟程：HKG 飛往 NRT",
        location: "香港國際機場 / 成田機場",
        type: "transport",
        icon: <Plane />,
        image: "https://images.unsplash.com/photo-1542296332-2e44a996aa0d?auto=format&fit=crop&w=800&q=80",
        description: "航班 UO624 (預計)，抵達時間 14:15。",
        details: {
          bookingRef: "REF-123456",
          passengers: "Kei, Carmen, Angus, Shukming",
          note: "記得提前 2 小時到達機場。抵達後購買 N'EX 或 Skyliner 車票。"
        }
      },
      {
        id: "d1-2",
        time: "15:30",
        title: "前往東京市區",
        location: "成田機場 -> 東京站/上野",
        type: "transport",
        icon: <Train />,
        description: "搭乘 Skyliner 或 Narita Express。",
        details: {
          ticket: "建議購買地鐵周遊券 (Tokyo Subway Ticket)",
          link: "https://tokyo.letsgojp.com/archives/521497/"
        }
      },
      {
        id: "d1-3",
        time: "17:00",
        title: "飯店 Check-in (東京)",
        location: "淺草區飯店 (待定)",
        type: "hotel",
        icon: <BedDouble />,
        image: "https://images.unsplash.com/photo-1565031491310-e71284a3923d?auto=format&fit=crop&w=800&q=80",
        description: "放置行李，稍作休息。",
        details: {
          bookingId: "AGODA-888222",
          price: "1983 HKD (D1 住宿)",
          address: "東京都台東區淺草..."
        }
      },
      {
        id: "d1-4",
        time: "18:30",
        title: "淺草寺 & 仲見世通",
        location: "Senso-ji, Asakusa",
        type: "sight",
        icon: <Camera />,
        image: "https://images.unsplash.com/photo-1528360983277-13d9b152c6d1?auto=format&fit=crop&w=800&q=80",
        description: "夜遊淺草寺，拍攝雷門燈籠。",
        details: {
          note: "仲見世通商店約 18:00 陸續關門，主要欣賞夜景。",
          photoSpot: "雷門、五重塔打燈"
        }
      },
      {
        id: "d1-5",
        time: "19:30",
        title: "晚餐：Yoroiya 拉麵",
        location: "Asakusa Yoroiya Ramen",
        type: "food",
        icon: <Utensils />,
        description: "淺草名代拉麵 与ろゐ屋 (雙黃蛋拉麵)。",
        details: {
          menu: "柚子鹽拉麵、餃子",
          backup: "淺草炸豬肉餅 (浅草メンチ)"
        }
      }
    ]
  },
  day2: {
    date: "2026年2月8日 (日)",
    location: "東京 -> 箱根",
    weather: { temp: "5°C", condition: "Sunny", icon: <Sun className="w-8 h-8 text-yellow-300" /> },
    events: [
      {
        id: "d2-1",
        time: "09:00",
        title: "租車 / 前往箱根",
        location: "東京市區租車點",
        type: "transport",
        icon: <Car />,
        image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800&q=80",
        description: "自駕前往箱根 (約 1.5 - 2 小時)。",
        details: {
          company: "Tabirai / Toyota Rent a Car",
          requirements: "國際車牌、護照、信用卡",
          insurance: "已加購 NOC 營業損失賠償",
          note: "確認 ETC 卡片是否已插入。"
        }
      },
      {
        id: "d2-2",
        time: "11:30",
        title: "午餐：箱根特色料理",
        location: "Hakone Yumoto",
        type: "food",
        icon: <Utensils />,
        description: "箱根湯本周邊美食 / 鰻魚飯。",
        details: {
          option1: "知客茶家 (豆腐料理)",
          option2: "初花蕎麥麵"
        }
      },
      {
        id: "d2-3",
        time: "13:30",
        title: "箱根神社 & 水上鳥居",
        location: "Hakone Shrine",
        type: "sight",
        icon: <Camera />,
        image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=800&q=80",
        description: "熱門打卡點，需排隊拍攝水上鳥居。",
        details: {
          tips: "建議先去鳥居排隊，再去參拜神社。"
        }
      },
      {
        id: "d2-4",
        time: "15:30",
        title: "箱根海賊船",
        location: "Motohakone-ko",
        type: "sight",
        icon: <MapPin />,
        image: "https://images.unsplash.com/photo-1624672228637-1a95d4e6273d?auto=format&fit=crop&w=800&q=80",
        description: "乘船遊蘆之湖，欣賞富士山遠景。",
        details: {
          price: "包含在箱根周遊券內 (如有)",
          route: "元箱根港 -> 桃源台港"
        }
      },
      {
        id: "d2-5",
        time: "18:00",
        title: "入住溫泉旅館",
        location: "Hakone Onsen Hotel",
        type: "hotel",
        icon: <BedDouble />,
        description: "一泊二食，享受溫泉。",
        details: {
          price: "1087 HKD (D2 住宿)",
          dinner: "懷石料理 / 自助餐",
          feature: "私人湯屋預約確認"
        }
      }
    ]
  },
  day3: {
    date: "2026年2月9日 (一)",
    location: "箱根深度遊",
    weather: { temp: "4°C", condition: "Partly Cloudy", icon: <Cloud className="w-8 h-8 text-white" /> },
    events: [
      {
        id: "d3-1",
        time: "09:30",
        title: "大湧谷 (Owakudani)",
        location: "Owakudani",
        type: "sight",
        icon: <MapPin />,
        image: "https://images.unsplash.com/photo-1566828820680-162f364b3d80?auto=format&fit=crop&w=800&q=80",
        description: "搭乘空中纜車，參觀地熱奇景。",
        details: {
          mustEat: "黑玉子 (黑雞蛋) - 據說吃一顆延壽7年",
          transport: "箱根空中纜車"
        }
      },
      {
        id: "d3-2",
        time: "12:00",
        title: "雕刻森林美術館",
        location: "The Hakone Open-Air Museum",
        type: "sight",
        icon: <Camera />,
        description: "日本第一座戶外美術館，畢卡索館。",
        details: {
          ticket: "約 1600-2000 JPY",
          feature: "彩色玻璃塔 (呼喚幸福的交響樂雕塑)"
        }
      },
      {
        id: "d3-3",
        time: "15:00",
        title: "玻璃之森美術館",
        location: "Hakone Glass no Mori",
        type: "sight",
        icon: <Camera />,
        description: "像童話世界一樣的威尼斯玻璃藝術。",
        details: {
          cafe: "可以在庭園聽義大利民謠演奏"
        }
      },
      {
        id: "d3-4",
        time: "18:30",
        title: "晚餐 & 休息",
        location: "Hakone Area",
        type: "food",
        icon: <Utensils />,
        description: "箱根當地餐廳或旅館晚餐。",
        details: {
          note: "箱根晚上餐廳較少，建議提早安排或在旅館用餐。"
        }
      }
    ]
  },
  day4: {
    date: "2026年2月10日 (二)",
    location: "箱根 -> 東京",
    weather: { temp: "9°C", condition: "Sunny", icon: <Sun className="w-8 h-8 text-yellow-400" /> },
    events: [
      {
        id: "d4-1",
        time: "10:00",
        title: "返回東京 / 還車",
        location: "Tokyo",
        type: "transport",
        icon: <Car />,
        description: "開車返回東京市區，辦理還車手續。",
        details: {
          dropOff: "注意加滿油 (Full Tank Return)",
          location: "新宿或東京車站附近營業所"
        }
      },
      {
        id: "d4-2",
        time: "13:00",
        title: "午餐：漢堡排 / 燒肉",
        location: "Shibuya/Harajuku",
        type: "food",
        icon: <Utensils />,
        description: "挽肉と米 (需極早預約) 或其他漢堡排。",
        details: {
          booking: "挽肉と米: 週五早上 9:00 開搶下週座位",
          alternative: "極味耶 (Kiwamiya)"
        }
      },
      {
        id: "d4-3",
        time: "15:30",
        title: "Shibuya Sky 展望台",
        location: "Shibuya Scramble Square",
        type: "sight",
        icon: <Camera />,
        image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80",
        description: "東京最熱門高空景觀，必看日落。",
        details: {
          ticket: "必須提前 2 週官網預約！",
          time: "建議預約 16:00-16:30 場次看夕陽",
          note: "The Roof 套票有沙發座"
        }
      },
      {
        id: "d4-4",
        time: "19:00",
        title: "晚餐 & 購物",
        location: "Omotesando / Shinjuku",
        type: "food",
        icon: <Coffee />,
        description: "表參道散步，享用晚餐。",
        details: {
          shopping: "Human Made, Supreme, 藥妝店",
          dinner: "燒肉 (Yakiniku Like / 敘敘苑)"
        }
      },
      {
        id: "d4-5",
        time: "21:00",
        title: "入住東京飯店",
        location: "Tokyo Hotel",
        type: "hotel",
        icon: <BedDouble />,
        description: "最後一晚整理戰利品。",
        details: {
          price: "1808.03 HKD (D4 住宿)",
          packing: "確認液體放入託運"
        }
      }
    ]
  },
  day5: {
    date: "2026年2月11日 (三)",
    location: "東京 -> 機場",
    weather: { temp: "10°C", condition: "Cloudy", icon: <CloudRain className="w-8 h-8 text-blue-300" /> },
    events: [
      {
        id: "d5-1",
        time: "09:00",
        title: "豐洲市場 / 千客萬來",
        location: "Toyosu Market",
        type: "sight",
        icon: <Utensils />,
        image: "https://images.unsplash.com/photo-1552604660-a8c4dde15b2d?auto=format&fit=crop&w=800&q=80",
        description: "參觀新市場，享受壽司早午餐。",
        details: {
          spot: "千客萬來 (Senkyaku Banlai) - 8樓免費足湯",
          food: "壽司大 (需極早排隊) 或 大和壽司"
        }
      },
      {
        id: "d5-2",
        time: "12:00",
        title: "前往機場",
        location: "Tokyo -> NRT Airport",
        type: "transport",
        icon: <Train />,
        description: "搭乘利木津巴士或鐵路前往成田。",
        details: {
          flight: "確認航班時間",
          terminal: "成田 T1 / T2"
        }
      },
      {
        id: "d5-3",
        time: "14:15",
        title: "Bye Bye Tokyo",
        location: "Narita Airport",
        type: "transport",
        icon: <Plane />,
        description: "逛免稅店，搭機返港。",
        details: {
          shopping: "Tokyo Banana, ROYCE, 白色戀人"
        }
      }
    ]
  }
};