import React, { useState } from "react";
import { TrendingUp, Coins, ShoppingBag, Download, ArrowUpRight, BarChart3, AlertCircle } from "lucide-react";
import { mockMonthlyRevenue, mockHotProducts } from "../utils/mockData";
import "./RevenuePage.css";

const RevenuePage = ({ orders }) => {
  const [hoveredBar, setHoveredBar] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState("");

  // 計算實際訂單數據
  const completedOrders = orders.filter(o => o.paymentStatus === "completed");
  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const averageOrderValue = completedOrders.length > 0 ? totalRevenue / completedOrders.length : 0;
  
  const totalItemsSold = completedOrders.reduce((sum, o) => {
    return sum + o.items.reduce((itemSum, item) => itemSum + item.quantity, 0);
  }, 0);

  // SVG 柱狀圖設定
  const chartWidth = 720;
  const chartHeight = 220;
  const chartPadding = { top: 20, right: 30, bottom: 30, left: 60 };

  const revenues = mockMonthlyRevenue.map(d => d.revenue);
  const maxRevenue = Math.max(...revenues) * 1.1; // 留高 10%
  const chartInnerWidth = chartWidth - chartPadding.left - chartPadding.right;
  const chartInnerHeight = chartHeight - chartPadding.top - chartPadding.bottom;
  const barWidth = 32;

  // 計算柱子座標
  const bars = mockMonthlyRevenue.map((d, index) => {
    const x = chartPadding.left + (index / mockMonthlyRevenue.length) * chartInnerWidth + (chartInnerWidth / mockMonthlyRevenue.length - barWidth) / 2;
    const barHeight = (d.revenue / maxRevenue) * chartInnerHeight;
    const y = chartHeight - chartPadding.bottom - barHeight;
    return { x, y, width: barWidth, height: barHeight, data: d };
  });

  const handleBarMouseMove = (e, bar) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoveredBar(bar.data);
    setTooltipPos({ x: bar.x + barWidth / 2, y: bar.y - 10 });
  };

  const handleExport = () => {
    setIsExporting(true);
    setExportStatus("正在生成報表...");
    
    setTimeout(() => {
      setExportStatus("✓ 財務報表已匯出成功！(CSV 格式)");
      setTimeout(() => {
        setIsExporting(false);
        setExportStatus("");
      }, 3000);
    }, 1500);
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("zh-TW", { style: "currency", currency: "TWD", maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="revenue-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="glow-text">營收統計</h1>
          <p className="subtitle">統計本季度累積交易數據，並針對熱銷商品及各月份收支進行深度分析。</p>
        </div>
        <button 
          className="glow-btn export-btn" 
          onClick={handleExport}
          disabled={isExporting}
        >
          <Download size={16} /> 匯出財報
        </button>
      </div>

      {isExporting && (
        <div className="export-notification glass-panel fade-in">
          <AlertCircle size={16} className="info-icon" /> {exportStatus}
        </div>
      )}

      {/* 營收統計指標 */}
      <div className="revenue-stats-grid">
        <div className="rev-stat-card glass-panel">
          <Coins className="icon-col text-primary" size={24} />
          <div className="text-col">
            <span className="label">總累積銷售額</span>
            <h3 className="value glow-text">{formatCurrency(totalRevenue)}</h3>
          </div>
        </div>
        <div className="rev-stat-card glass-panel">
          <TrendingUp className="icon-col text-success" size={24} />
          <div className="text-col">
            <span className="label">平均訂單單價</span>
            <h3 className="value glow-text">{formatCurrency(averageOrderValue)}</h3>
          </div>
        </div>
        <div className="rev-stat-card glass-panel">
          <ShoppingBag className="icon-col text-info" size={24} />
          <div className="text-col">
            <span className="label">已出貨商品件數</span>
            <h3 className="value glow-text">{totalItemsSold} 件</h3>
          </div>
        </div>
      </div>

      {/* 主版面 */}
      <div className="revenue-main-grid">
        {/* 月度營收直條圖 */}
        <div className="chart-card-large glass-panel">
          <div className="chart-header">
            <h3><BarChart3 size={18} className="chart-icon-title" /> 季度營收走勢分析 (年度比較)</h3>
            <span className="chart-unit">單位：新台幣</span>
          </div>

          <div className="chart-container" style={{ position: "relative" }}>
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="revenue-bar-svg">
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--info)" stopOpacity="1" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="barHoverGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--success)" stopOpacity="1" />
                  <stop offset="100%" stopColor="var(--info)" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Y 軸網格線 */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                const y = chartPadding.top + ratio * chartInnerHeight;
                const val = maxRevenue - ratio * maxRevenue;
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
                      x={chartPadding.left - 12} 
                      y={y + 4} 
                      textAnchor="end" 
                      fill="var(--text-secondary)" 
                      fontSize="10"
                    >
                      {formatCurrency(val).replace("NT$", "")}
                    </text>
                  </g>
                );
              })}

              {/* 繪製柱狀圖條 */}
              {bars.map((bar, index) => {
                const isHovered = hoveredBar && hoveredBar.name === bar.data.name;
                return (
                  <rect
                    key={index}
                    x={bar.x}
                    y={bar.y}
                    width={bar.width}
                    height={bar.height}
                    fill={isHovered ? "url(#barHoverGradient)" : "url(#barGradient)"}
                    rx="4"
                    style={{ cursor: "pointer", transition: "all 0.2s ease" }}
                    onMouseEnter={(e) => handleBarMouseMove(e, bar)}
                    onMouseLeave={() => setHoveredBar(null)}
                  />
                );
              })}

              {/* X 軸月份 */}
              {mockMonthlyRevenue.map((d, index) => {
                const x = chartPadding.left + (index / mockMonthlyRevenue.length) * chartInnerWidth + (chartInnerWidth / mockMonthlyRevenue.length) / 2;
                return (
                  <text 
                    key={index} 
                    x={x} 
                    y={chartHeight - 10} 
                    textAnchor="middle" 
                    fill="var(--text-secondary)" 
                    fontSize="10"
                  >
                    {d.name}
                  </text>
                );
              })}
            </svg>

            {/* 圖表 Tooltip */}
            {hoveredBar && (
              <div 
                className="chart-tooltip glass-panel"
                style={{ 
                  left: `${tooltipPos.x}px`, 
                  top: `${tooltipPos.y}px`,
                  transform: "translate(-50%, -100%)",
                  position: "absolute"
                }}
              >
                <div className="tooltip-date">{hoveredBar.name} 銷售摘要</div>
                <div className="tooltip-value">
                  月營收：<span className="value text-success">{formatCurrency(hoveredBar.revenue)}</span>
                </div>
                <div className="tooltip-orders">
                  出貨單：{hoveredBar.orders} 筆
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 熱銷排行商品 */}
        <div className="hot-products-card glass-panel">
          <div className="card-header">
            <h3>熱銷商品排行榜 (量能排名)</h3>
          </div>
          <div className="products-list-wrapper">
            {mockHotProducts.map((p, idx) => {
              // 取得相對百分比
              const maxSales = mockHotProducts[0].salesCount;
              const percent = ((p.salesCount / maxSales) * 100).toFixed(0);
              return (
                <div key={p.id} className="hot-product-item">
                  <div className="product-rank-name">
                    <span className={`rank-badge rank-${idx + 1}`}>{idx + 1}</span>
                    <div className="product-meta">
                      <span className="product-title-txt">{p.name}</span>
                      <span className="product-category-txt">{p.category} | 剩餘庫存：{p.stock}</span>
                    </div>
                  </div>
                  <div className="product-sales-progress">
                    <div className="progress-info">
                      <span className="sales-qty">銷量 {p.salesCount} 件</span>
                      <span className="sales-rev">{formatCurrency(p.revenue)}</span>
                    </div>
                    <div className="progress-bar-bg-mini">
                      <div 
                        className="progress-bar-fill-mini" 
                        style={{ 
                          width: `${percent}%`, 
                          background: `linear-gradient(90deg, var(--primary), var(--info))`
                        }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenuePage;
