import React from "react";
import "./Card.css";

const Card = ({ title, value, icon: Icon, trend, color = "primary", sparklineData = [] }) => {
  
  // 建立 mini SVG 折線圖路徑
  const generateSparklinePath = (data) => {
    if (!data || data.length < 2) return "";
    const width = 120;
    const height = 40;
    const padding = 2;
    
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min === 0 ? 1 : max - min;
    
    const points = data.map((val, index) => {
      const x = (index / (data.length - 1)) * (width - padding * 2) + padding;
      // y 座標反轉 (0 在上方)
      const y = height - ((val - min) / range) * (height - padding * 2) - padding;
      return `${x},${y}`;
    });
    
    return `M ${points.join(" L ")}`;
  };

  const sparklinePath = generateSparklinePath(sparklineData);

  return (
    <div className={`stat-card glass-panel border-${color}`}>
      <div className="card-top">
        <div className="card-info">
          <span className="card-title">{title}</span>
          <h2 className="card-value glow-text">{value}</h2>
        </div>
        <div className={`card-icon-wrapper bg-light-${color} text-${color}`}>
          <Icon size={20} />
        </div>
      </div>
      
      <div className="card-bottom">
        {trend && (
          <div className={`card-trend ${trend.isPositive ? "trend-up" : "trend-down"}`}>
            <span className="trend-arrow">{trend.isPositive ? "↑" : "↓"}</span>
            <span className="trend-value">{trend.value}</span>
            <span className="trend-text">較上週</span>
          </div>
        )}
        
        {/* 精緻的 Mini SVG Sparkline 折線圖 */}
        {sparklineData.length > 0 && (
          <div className="card-sparkline">
            <svg width="120" height="40" viewBox="0 0 120 40">
              <path
                d={sparklinePath}
                fill="none"
                stroke={`var(--${color})`}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: `drop-shadow(0px 2px 4px rgba(var(--${color}-rgb), 0.3))` }}
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
