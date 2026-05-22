// 星域電商後台管理系統 - 模擬數據庫 (Traditional Chinese)

// 1. 熱銷商品排行
export const mockHotProducts = [
  { id: "P001", name: "Nebula Pro 仿生降噪耳機", salesCount: 542, revenue: 2162580, stock: 45, category: "消費電子", price: 3990 },
  { id: "P002", name: "星際特調 低溫冷萃咖啡豆 (250g)", salesCount: 428, revenue: 256800, stock: 120, category: "食品飲料", price: 600 },
  { id: "P003", name: "量子航行 磁吸無線快充行動電源", salesCount: 389, revenue: 696310, stock: 15, category: "手機配件", price: 1790 },
  { id: "P004", name: "人體工學 氣壓釋壓護脊電腦椅", salesCount: 215, revenue: 1913500, stock: 8, category: "居家生活", price: 8900 },
  { id: "P005", name: "極光漸層 雙層不鏽鋼保溫杯", salesCount: 198, revenue: 178200, stock: 85, category: "廚房美學", price: 900 }
];

// 2. 營收歷史數據 (過去12個月)
export const mockMonthlyRevenue = [
  { name: "6月", revenue: 850000, orders: 420 },
  { name: "7月", revenue: 980000, orders: 490 },
  { name: "8月", revenue: 1120000, orders: 550 },
  { name: "9月", revenue: 1050000, orders: 510 },
  { name: "10月", revenue: 1250000, orders: 600 },
  { name: "11月", revenue: 1980000, orders: 980 }, // 雙11檔期
  { name: "12月", revenue: 1650000, orders: 810 }, // 聖誕檔期
  { name: "1月", revenue: 1420000, orders: 700 },
  { name: "2月", revenue: 1300000, orders: 640 }, // 過年檔期
  { name: "3月", revenue: 1550000, orders: 760 },
  { name: "4月", revenue: 1720000, orders: 850 },
  { name: "5月", revenue: 1890000, orders: 930 } // 當前月份
];

// 3. 每日營收數據 (過去14天，用於首頁趨勢圖)
export const mockDailyRevenue = [
  { date: "05/09", revenue: 48000, orders: 24, visits: 820 },
  { date: "05/10", revenue: 52000, orders: 28, visits: 900 },
  { date: "05/11", revenue: 45000, orders: 22, visits: 780 },
  { date: "05/12", revenue: 61000, orders: 31, visits: 1050 },
  { date: "05/13", revenue: 58000, orders: 29, visits: 980 },
  { date: "05/14", revenue: 64000, orders: 33, visits: 1100 },
  { date: "05/15", revenue: 72000, orders: 38, visits: 1300 },
  { date: "05/16", revenue: 81000, orders: 42, visits: 1420 }, // 週六
  { date: "05/17", revenue: 78000, orders: 40, visits: 1380 }, // 週日
  { date: "05/18", revenue: 53000, orders: 26, visits: 890 },
  { date: "05/19", revenue: 59000, orders: 30, visits: 950 },
  { date: "05/20", revenue: 62000, orders: 32, visits: 1020 },
  { date: "05/21", revenue: 69000, orders: 35, visits: 1150 },
  { date: "05/22", revenue: 75000, orders: 38, visits: 1250 }  // 今天
];

// 4. 訂單原始模擬數據
export const mockOrdersData = [
  {
    id: "ORD-20260522001",
    customerName: "陳冠宇",
    phone: "0912-345-678",
    email: "kuanyu.chen@gmail.com",
    date: "2026-05-22 09:45",
    totalAmount: 11970,
    paymentStatus: "completed", // completed (已付款), pending (待付款), failed (付款失敗)
    paymentMethod: "信用卡",     // 信用卡, LINE Pay, Apple Pay, ATM轉帳
    shipmentStatus: "pending",   // pending (待出貨), shipping (出貨中), completed (已送達), cancelled (已取消)
    carrier: "黑貓宅急便",
    trackingNumber: "",
    shippingAddress: "台北市信義區忠孝東路五段 8 號 12 樓",
    items: [
      { id: "P001", name: "Nebula Pro 仿生降噪耳機", price: 3990, quantity: 3, spec: "太空灰" }
    ]
  },
  {
    id: "ORD-20260522002",
    customerName: "林佳蓉",
    phone: "0988-123-456",
    email: "jarong.lin@yahoo.com.tw",
    date: "2026-05-22 08:30",
    totalAmount: 2390,
    paymentStatus: "completed",
    paymentMethod: "LINE Pay",
    shipmentStatus: "shipping",
    carrier: "全家超商取貨",
    trackingNumber: "FM-384920485",
    shippingAddress: "新北市板橋區文化路二段 182 號 (全家板橋大興店)",
    items: [
      { id: "P003", name: "量子航行 磁吸無線快充行動電源", price: 1790, quantity: 1, spec: "極光綠" },
      { id: "P002", name: "星際特調 低溫冷萃咖啡豆 (250g)", price: 600, quantity: 1, spec: "深焙" }
    ]
  },
  {
    id: "ORD-20260521003",
    customerName: "王木榮",
    phone: "0933-777-888",
    email: "murong.w@gmail.com",
    date: "2026-05-21 21:15",
    totalAmount: 8900,
    paymentStatus: "completed",
    paymentMethod: "ATM轉帳",
    shipmentStatus: "pending",
    carrier: "黑貓宅急便",
    trackingNumber: "",
    shippingAddress: "台中市西屯區台灣大道三段 99 號",
    items: [
      { id: "P004", name: "人體工學 氣壓釋壓護脊電腦椅", price: 8900, quantity: 1, spec: "經典黑" }
    ]
  },
  {
    id: "ORD-20260521004",
    customerName: "張美琪",
    phone: "0921-999-111",
    email: "maggie.chang@outlook.com",
    date: "2026-05-21 16:40",
    totalAmount: 1800,
    paymentStatus: "pending",
    paymentMethod: "信用卡",
    shipmentStatus: "pending",
    carrier: "7-11超商取貨",
    trackingNumber: "",
    shippingAddress: "桃園市中壢區中大路 300 號 (7-11中大店)",
    items: [
      { id: "P002", name: "星際特調 低溫冷萃咖啡豆 (250g)", price: 600, quantity: 3, spec: "中焙" }
    ]
  },
  {
    id: "ORD-20260521005",
    customerName: "戴國華",
    phone: "0955-443-221",
    email: "guohua.dai@gmail.com",
    date: "2026-05-21 14:10",
    totalAmount: 4890,
    paymentStatus: "completed",
    paymentMethod: "Apple Pay",
    shipmentStatus: "completed",
    carrier: "郵局快捷",
    trackingNumber: "POST-8849201948",
    shippingAddress: "高雄市苓雅區四維三路 2 號",
    items: [
      { id: "P001", name: "Nebula Pro 仿生降噪耳機", price: 3990, quantity: 1, spec: "白金銀" },
      { id: "P005", name: "極光漸層 雙層不鏽鋼保溫杯", price: 900, quantity: 1, spec: "極光紫" }
    ]
  },
  {
    id: "ORD-20260520006",
    customerName: "徐若瑄",
    phone: "0910-555-666",
    email: "vivian.hsu@gmail.com",
    date: "2026-05-20 19:20",
    totalAmount: 900,
    paymentStatus: "completed",
    paymentMethod: "LINE Pay",
    shipmentStatus: "completed",
    carrier: "7-11超商取貨",
    trackingNumber: "711-294029401",
    shippingAddress: "台北市大安區忠孝東路四段 45 號 (7-11大安店)",
    items: [
      { id: "P005", name: "極光漸層 雙層不鏽鋼保溫杯", price: 900, quantity: 1, spec: "冰海藍" }
    ]
  },
  {
    id: "ORD-20260520007",
    customerName: "劉德華",
    phone: "0918-888-888",
    email: "andy.lau@focus.com.hk",
    date: "2026-05-20 11:05",
    totalAmount: 17800,
    paymentStatus: "completed",
    paymentMethod: "信用卡",
    shipmentStatus: "completed",
    carrier: "黑貓宅急便",
    trackingNumber: "TC-9284029482",
    shippingAddress: "台北市松山區敦化北路 100 號",
    items: [
      { id: "P004", name: "人體工學 氣壓釋壓護脊電腦椅", price: 8900, quantity: 2, spec: "銀白框" }
    ]
  },
  {
    id: "ORD-20260520008",
    customerName: "蔡依林",
    phone: "0972-101-101",
    email: "jolin.tsai@eternal.com.tw",
    date: "2026-05-20 09:30",
    totalAmount: 7570,
    paymentStatus: "completed",
    paymentMethod: "Apple Pay",
    shipmentStatus: "completed",
    carrier: "全家超商取貨",
    trackingNumber: "FM-839402948",
    shippingAddress: "台北市中山區南京東路三段 210 號 (全家南京店)",
    items: [
      { id: "P001", name: "Nebula Pro 仿生降噪耳機", price: 3990, quantity: 1, spec: "玫瑰金" },
      { id: "P003", name: "量子航行 磁吸無線快充行動電源", price: 1790, quantity: 2, spec: "消光黑" }
    ]
  },
  {
    id: "ORD-20260519009",
    customerName: "周杰倫",
    phone: "0936-666-999",
    email: "jay.chou@alfamusic.com.tw",
    date: "2026-05-19 23:50",
    totalAmount: 3990,
    paymentStatus: "completed",
    paymentMethod: "信用卡",
    shipmentStatus: "completed",
    carrier: "郵局快捷",
    trackingNumber: "POST-7748204918",
    shippingAddress: "台北市大安區和平東路二段 134 號",
    items: [
      { id: "P001", name: "Nebula Pro 仿生降噪耳機", price: 3990, quantity: 1, spec: "太空灰" }
    ]
  },
  {
    id: "ORD-20260519010",
    customerName: "賴雅婷",
    phone: "0905-112-233",
    email: "yating.lai@gmail.com",
    date: "2026-05-19 14:15",
    totalAmount: 1200,
    paymentStatus: "completed",
    paymentMethod: "LINE Pay",
    shipmentStatus: "completed",
    carrier: "7-11超商取貨",
    trackingNumber: "711-839402849",
    shippingAddress: "新竹市東區光復路二段 101 號 (7-11竹科店)",
    items: [
      { id: "P002", name: "星際特調 低溫冷萃咖啡豆 (250g)", price: 600, quantity: 2, spec: "中焙" }
    ]
  },
  {
    id: "ORD-20260518011",
    customerName: "曾子豪",
    phone: "0928-334-455",
    email: "zihao.zeng@gmail.com",
    date: "2026-05-18 10:20",
    totalAmount: 3580,
    paymentStatus: "completed",
    paymentMethod: "ATM轉帳",
    shipmentStatus: "completed",
    carrier: "全家超商取貨",
    trackingNumber: "FM-772948203",
    shippingAddress: "高雄市左營區博愛二路 777 號 (全家博愛店)",
    items: [
      { id: "P003", name: "量子航行 磁吸無線快充行動電源", price: 1790, quantity: 2, spec: "消光黑" }
    ]
  },
  {
    id: "ORD-20260518012",
    customerName: "黃耀明",
    phone: "0917-222-333",
    email: "yaoming.huang@gmail.com",
    date: "2026-05-18 09:05",
    totalAmount: 8900,
    paymentStatus: "failed",
    paymentMethod: "信用卡",
    shipmentStatus: "cancelled",
    carrier: "黑貓宅急便",
    trackingNumber: "",
    shippingAddress: "台南市中西區西門路一段 658 號",
    items: [
      { id: "P004", name: "人體工學 氣壓釋壓護脊電腦椅", price: 8900, quantity: 1, spec: "經典黑" }
    ]
  },
  {
    id: "ORD-20260517013",
    customerName: "楊丞琳",
    phone: "0922-333-444",
    email: "rainie.yang@gmail.com",
    date: "2026-05-17 18:30",
    totalAmount: 1800,
    paymentStatus: "completed",
    paymentMethod: "信用卡",
    shipmentStatus: "completed",
    carrier: "7-11超商取貨",
    trackingNumber: "711-283940194",
    shippingAddress: "台北市信義區松壽路 11 號 (7-11信義店)",
    items: [
      { id: "P005", name: "極光漸層 雙層不鏽鋼保溫杯", price: 900, quantity: 2, spec: "極光紫" }
    ]
  },
  {
    id: "ORD-20260517014",
    customerName: "古天樂",
    phone: "0911-222-111",
    email: "louis.koo@onecool.com",
    date: "2026-05-17 13:12",
    totalAmount: 3990,
    paymentStatus: "completed",
    paymentMethod: "Apple Pay",
    shipmentStatus: "completed",
    carrier: "黑貓宅急便",
    trackingNumber: "TC-8839201948",
    shippingAddress: "台北市南港區三重路 19 號",
    items: [
      { id: "P001", name: "Nebula Pro 仿生降噪耳機", price: 3990, quantity: 1, spec: "太空灰" }
    ]
  },
  {
    id: "ORD-20260516015",
    customerName: "郭富城",
    phone: "0987-654-321",
    email: "aaron.kwok@aaronmusic.com",
    date: "2026-05-16 20:45",
    totalAmount: 10690,
    paymentStatus: "completed",
    paymentMethod: "信用卡",
    shipmentStatus: "completed",
    carrier: "郵局快捷",
    trackingNumber: "POST-992019284",
    shippingAddress: "新北市板橋區中山路一段 161 號",
    items: [
      { id: "P004", name: "人體工學 氣壓釋壓護脊電腦椅", price: 8900, quantity: 1, spec: "經典黑" },
      { id: "P003", name: "量子航行 磁吸無線快充行動電源", price: 1790, quantity: 1, spec: "消光黑" }
    ]
  }
];

// 5. 首頁動態通知
export const mockActivityLogs = [
  { id: "act-001", type: "order", message: "新訂單！陳冠宇 購買了「Nebula Pro 仿生降噪耳機」", time: "15 分鐘前" },
  { id: "act-002", type: "payment", message: "付款成功！林佳蓉 使用 LINE Pay 完成付款 NT$2,390", time: "1 小時前" },
  { id: "act-003", type: "system", message: "庫存吃緊警示！「人體工學 氣壓釋壓護脊電腦椅」目前僅剩 8 件", time: "3 小時前" },
  { id: "act-004", type: "shipment", message: "出貨通知！戴國華 的訂單 (ORD-20260521005) 已交寄郵局快捷", time: "5 小時前" },
  { id: "act-005", type: "order", message: "新訂單！王木榮 購買了「人體工學 氣壓釋壓護脊電腦椅」", time: "12 小時前" }
];
