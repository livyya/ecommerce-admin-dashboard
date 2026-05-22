import React, { useState } from "react";
import { 
  Coins, 
  ShoppingBag, 
  Truck, 
  Percent, 
  ArrowUpRight, 
  Activity, 
  CreditCard, 
  AlertTriangle,
  PackageCheck
} from "lucide-react";
import Card from "../components/Card";
import { mockDailyRevenue, mockActivityLogs, mockOrdersData } from "../utils/mockData";
import "./DashboardPage.css";

const DashboardPage = ({ orders, onViewOrder }) => {
  const [hoveredData, setHoveredData] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // 計算動態指標
  const todayRevenue = 75000;
  const todayOrders = orders.filter(o => o.date.includes("2026-05-22")).length;
  const pendingShipments = orders.filter(o => o.shipmentStatus === "pending").length;
  
  // 依據訂單狀態計算各項數值
  const completedOrdersCount = orders.filter(o => o.shipmentStatus === "completed").length;
  const totalRevenueSum = orders
    .filter(o => o.paymentStatus === "completed")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  // SVG 主圖表大小
  const chartWidth = 720;
  const chartHeight = 220;
  const chartPadding = { top: 20, right: 30, bottom: 30, left: 50 };

  const dates = mockDailyRevenue.map(d => d.date);
  const revenues = mockDailyRevenue.map(d => d.revenue);
  
  const minRev = Math.min(...revenues) * 0.8; // 留點底線
  const maxRev = Math.max(...revenues) * 1.1; // 留點高度
  const revRange = maxRev - minRev;

  // 計算折線與區域座標點
  const points = mockDailyRevenue.map((d, index) => {
    const x = chartPadding.left + (index / (mockDailyRevenue.length - 1)) * (chartWidth - chartPadding.left - chartPadding.right);
    const y = chartHeight - chartPadding.bottom - ((d.revenue - minRev) / revRange) * (chartHeight - chartPadding.top - chartPadding.bottom);
    return { x, y, data: d };
  });

  const linePath = points.length > 0 
    ? `M ${points.map(p => `${p.x},${p.y}`).join(" L ")}` 
    : "";

  const areaPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x},${chartHeight - chartPadding.bottom} L ${points[0].x},${chartHeight - chartPadding.bottom} Z`
    : "";

  // 處理滑鼠移入折線點
  const handleMouseMove = (e, point) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoveredData(point.data);
    setTooltipPos({ x: point.x, y: point.y - 10 });
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("zh-TW", { style: "currency", currency: "TWD", maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="dashboard-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="glow-text">控制台總覽</h1>
          <p className="subtitle">歡迎回來！以下是星域電商今日截至目前的營運數據分析。</p>
        </div>
        <div className="time-badge">
          <Activity size={14} className="pulse-icon" /> 系統同步中: 2026-05-22 10:42
        </div>
      </div>

      {/* 指標卡片區 */}
      <div className="stats-grid">
        <Card 
          title="今日營業額" 
          value={formatCurrency(todayRevenue)} 
          icon={Coins} 
          trend={{ value: "+12.5%", isPositive: true }} 
          color="primary"
          sparklineData={revenues.slice(-7)}
        />
        <Card 
          title="今日訂單數" 
          value={`${todayOrders} 筆`} 
          icon={ShoppingBag} 
          trend={{ value: "+8.3%", isPositive: true }} 
          color="info"
          sparklineData={mockDailyRevenue.map(d => d.orders).slice(-7)}
        />
        <Card 
          title="待出貨訂單" 
          value={`${pendingShipments} 筆`} 
          icon={Truck} 
          trend={{ value: "-15.4%", isPositive: false }} 
          color="warning"
          sparklineData={[5, 4, 3, 2, 4, 3, pendingShipments]}
        />
        <Card 
          title="全店轉換率" 
          value="3.04%" 
          icon={Percent} 
          trend={{ value: "+4.2%", isPositive: true }} 
          color="success"
          sparklineData={[2.8, 2.9, 3.1, 2.7, 3.0, 3.2, 3.04]}
        />
      </div>

      {/* 中間大圖表與活動紀錄區 */}
      <div className="dashboard-main-grid">
        
        {/* 營收走勢圖 */}
        <div className="chart-card glass-panel">
          <div className="chart-header">
            <h3>近兩週營業額趨勢 (14天)</h3>
            <span className="chart-period">5/9 - 5/22</span>
          </div>
          
          <div className="chart-container" style={{ position: "relative" }}>
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="revenue-svg">
              {/* 定義漸層 */}
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* 網格線 (Y 軸) */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                const y = chartPadding.top + ratio * (chartHeight - chartPadding.top - chartPadding.bottom);
                const val = maxRev - ratio * revRange;
                return (
                  <g key={i}>
                    <line 
                      x1={chartPadding.left} 
                      y1={y} 
                      x2={chartWidth - chartPadding.right} 
                      y2={y} 
                      stroke="rgba(255, 255, 255, 0.04)" 
                      strokeDasharray="4"
                    />
                    <text 
                      x={chartPadding.left - 10} 
                      y={y + 4} 
                      textAnchor="end" 
                      fill="var(--text-secondary)" 
                      fontSize="10"
                    >
                      {Math.round(val / 1000)}k
                    </text>
                  </g>
                );
              })}

              {/* X 軸標籤 */}
              {mockDailyRevenue.map((d, index) => {
                if (index % 2 !== 0) return null; // 隔天顯示
                const x = chartPadding.left + (index / (mockDailyRevenue.length - 1)) * (chartWidth - chartPadding.left - chartPadding.right);
                return (
                  <text 
                    key={index} 
                    x={x} 
                    y={chartHeight - 10} 
                    textAnchor="middle" 
                    fill="var(--text-secondary)" 
                    fontSize="10"
                  >
                    {d.date}
                  </text>
                );
              })}

              {/* 漸層填滿區域 */}
              <path d={areaPath} fill="url(#areaGradient)" />

              {/* 走勢折線 */}
              <path 
                d={linePath} 
                fill="none" 
                stroke="var(--primary)" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                style={{ filter: "drop-shadow(0 4px 10px rgba(99, 102, 241, 0.3))" }}
              />

              {/* 互動觸發圓點與感應線 */}
              {points.map((p, index) => (
                <g key={index}>
                  {hoveredData && hoveredData.date === p.data.date && (
                    <line
                      x1={p.x}
                      y1={chartPadding.top}
                      x2={p.x}
                      y2={chartHeight - chartPadding.bottom}
                      stroke="rgba(99, 102, 241, 0.3)"
                      strokeWidth="1.5"
                      strokeDasharray="3"
                    />
                  )}
                  
                  {/* 滑鼠移入感應區 */}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    fill={hoveredData && hoveredData.date === p.data.date ? "#fff" : "var(--primary)"}
                    stroke="var(--primary)"
                    strokeWidth="2"
                    style={{ cursor: "pointer", transition: "all 0.1s ease" }}
                    onMouseEnter={(e) => handleMouseMove(e, p)}
                    onMouseLeave={() => setHoveredData(null)}
                  />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="15"
                    fill="transparent"
                    style={{ cursor: "pointer" }}
                    onMouseEnter={(e) => handleMouseMove(e, p)}
                    onMouseLeave={() => setHoveredData(null)}
                  />
                </g>
              ))}
            </svg>

            {/* 圖表 Tooltip */}
            {hoveredData && (
              <div 
                className="chart-tooltip glass-panel"
                style={{ 
                  left: `${tooltipPos.x}px`, 
                  top: `${tooltipPos.y}px`,
                  transform: "translate(-50%, -100%)",
                  position: "absolute"
                }}
              >
                <div className="tooltip-date">{hoveredData.date}</div>
                <div className="tooltip-value">
                  營業額：<span className="value">{formatCurrency(hoveredData.revenue)}</span>
                </div>
                <div className="tooltip-orders">
                  訂單數：{hoveredData.orders} 筆
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 活動紀錄卡片 */}
        <div className="activity-card glass-panel">
          <div className="activity-header">
            <h3>系統動態日誌</h3>
            <span className="dot-active" />
          </div>
          <div className="activity-list">
            {mockActivityLogs.map((log) => {
              const getIcon = (type) => {
                switch(type) {
                  case "order": return { icon: ShoppingBag, cls: "act-order" };
                  case "payment": return { icon: CreditCard, cls: "act-pay" };
                  case "shipment": return { icon: PackageCheck, cls: "act-ship" };
                  default: return { icon: AlertTriangle, cls: "act-sys" };
                }
              };
              const { icon: LogIcon, cls } = getIcon(log.type);
              
              return (
                <div key={log.id} className="activity-item">
                  <div className={`activity-icon ${cls}`}>
                    <LogIcon size={16} />
                  </div>
                  <div className="activity-details">
                    <p className="activity-msg">{log.message}</p>
                    <span className="activity-time">{log.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 底部最新訂單一覽 */}
      <div className="latest-orders-section glass-panel">
        <div className="section-header">
          <h3>今日最新訂單</h3>
          <button className="view-all-btn glow-btn" onClick={() => onViewOrder()}>
            查看所有訂單 <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="custom-table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>訂單編號</th>
                <th>顧客姓名</th>
                <th>訂購日期</th>
                <th>金額</th>
                <th>付款狀態</th>
                <th>出貨狀態</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.date}</td>
                  <td className="order-amount">{formatCurrency(order.totalAmount)}</td>
                  <td>
                    <span className={`status-badge ${order.paymentStatus}`}>
                      {order.paymentStatus === "completed" ? "已付款" : order.paymentStatus === "failed" ? "失敗" : "待付款"}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${order.shipmentStatus}`}>
                      {order.shipmentStatus === "completed" ? "已送達" : 
                       order.shipmentStatus === "shipping" ? "出貨中" : 
                       order.shipmentStatus === "cancelled" ? "已取消" : "待出貨"}
                    </span>
                  </td>
                  <td>
                    <button className="details-btn" onClick={() => onViewOrder(order)}>詳情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
