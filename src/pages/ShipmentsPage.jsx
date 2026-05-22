import React, { useState } from "react";
import { Truck, ShieldCheck, Clock, CheckCircle2, Play, PackageCheck, Send, Compass } from "lucide-react";
import "./ShipmentsPage.css";

const ShipmentsPage = ({ orders, onUpdateShipment }) => {
  const [carrierFilter, setCarrierFilter] = useState("all");

  // 計算出貨統計
  const pendingOrders = orders.filter(o => o.shipmentStatus === "pending" && o.paymentStatus === "completed");
  const shippingOrders = orders.filter(o => o.shipmentStatus === "shipping");
  const completedOrders = orders.filter(o => o.shipmentStatus === "completed");
  const totalShipmentsCount = pendingOrders.length + shippingOrders.length + completedOrders.length;

  // 各物流渠道的配送數量
  const carrierCounts = orders.reduce((acc, order) => {
    if (order.shipmentStatus !== "cancelled") {
      acc[order.carrier] = (acc[order.carrier] || 0) + 1;
    }
    return acc;
  }, {});

  const carrierList = [
    { name: "黑貓宅急便", key: "黑貓宅急便", color: "var(--primary)" },
    { name: "7-11超商取貨", key: "7-11超商取貨", color: "var(--success)" },
    { name: "全家超商取貨", key: "全家超商取貨", color: "var(--info)" },
    { name: "郵局快捷", key: "郵局快捷", color: "var(--warning)" }
  ];

  // 篩選與過濾
  const filteredOrders = orders.filter(order => {
    // 排除未付款且未出貨的（只顯示已付款準備出貨、已出貨、已送達的訂單）
    const isShipmentRelevant = (order.paymentStatus === "completed" && order.shipmentStatus === "pending") ||
                                order.shipmentStatus === "shipping" ||
                                order.shipmentStatus === "completed";
    
    if (!isShipmentRelevant) return false;
    if (carrierFilter === "all") return true;
    return order.carrier === carrierFilter;
  });

  // 一鍵模擬出貨動作 (待出貨 -> 出貨中)
  const handleShip = (orderId, carrier) => {
    const carrierName = carrier || "黑貓宅急便";
    const trackingCode = "TC-" + Math.floor(1000000000 + Math.random() * 9000000000);
    onUpdateShipment(orderId, "shipping", carrierName, trackingCode);
  };

  // 一鍵模擬完成送達動作 (出貨中 -> 已送達)
  const handleComplete = (orderId) => {
    // 保留原本的物流與追蹤碼，僅更新狀態為已送達
    const order = orders.find(o => o.id === orderId);
    onUpdateShipment(orderId, "completed", order.carrier, order.trackingNumber);
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("zh-TW", { style: "currency", currency: "TWD", maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="shipments-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="glow-text">出貨管理</h1>
          <p className="subtitle">監控各物流管道的包裹狀態、追蹤配送進度及執行一鍵快速出貨。</p>
        </div>
      </div>

      {/* 頂部出貨統計指標 */}
      <div className="shipment-stats-grid">
        <div className="ship-stat-card glass-panel border-warning">
          <Clock className="stat-icon text-warning" size={24} />
          <div className="stat-info">
            <span className="stat-label">等待裝箱出貨</span>
            <h3 className="stat-value">{pendingOrders.length} 件</h3>
          </div>
        </div>
        <div className="ship-stat-card glass-panel border-info">
          <Compass className="stat-icon text-info" size={24} />
          <div className="stat-info">
            <span className="stat-label">物流配送中</span>
            <h3 className="stat-value">{shippingOrders.length} 件</h3>
          </div>
        </div>
        <div className="ship-stat-card glass-panel border-success">
          <CheckCircle2 className="stat-icon text-success" size={24} />
          <div className="stat-info">
            <span className="stat-label">成功送達客戶</span>
            <h3 className="stat-value">{completedOrders.length} 件</h3>
          </div>
        </div>
      </div>

      {/* 出貨看板 (物流佔比 + 配送控制台) */}
      <div className="shipments-main-grid">
        {/* 物流方式統計 */}
        <div className="carrier-chart-card glass-panel">
          <h3>物流管道分析</h3>
          <div className="carrier-list">
            {carrierList.map(c => {
              const count = carrierCounts[c.key] || 0;
              const percent = totalShipmentsCount > 0 ? ((count / totalShipmentsCount) * 100).toFixed(0) : 0;
              return (
                <div key={c.key} className="carrier-progress-item">
                  <div className="carrier-info-row">
                    <span className="carrier-name">{c.name}</span>
                    <span className="carrier-count">{count} 筆 ({percent}%)</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill" 
                      style={{ 
                        width: `${percent}%`, 
                        backgroundColor: c.color,
                        boxShadow: `0 0 8px ${c.color}`
                      }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 篩選與包裹列表 */}
        <div className="shipments-list-card glass-panel">
          <div className="card-header">
            <h3>出貨追蹤控制台</h3>
            <div className="filter-select-wrapper">
              <span className="filter-label">物流管道：</span>
              <select 
                value={carrierFilter} 
                onChange={(e) => setCarrierFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">顯示全部管道</option>
                <option value="黑貓宅急便">黑貓宅急便</option>
                <option value="7-11超商取貨">7-11 超商取貨</option>
                <option value="全家超商取貨">全家 超商取貨</option>
                <option value="郵局快捷">郵局快捷</option>
              </select>
            </div>
          </div>

          <div className="custom-table-container">
            {filteredOrders.length === 0 ? (
              <div className="empty-table">目前沒有符合該物流管道的包裹。</div>
            ) : (
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>訂單編號</th>
                    <th>收件人</th>
                    <th>物流管道</th>
                    <th>配送單號</th>
                    <th>狀態</th>
                    <th style={{ textAlign: "center" }}>出貨管理動作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <tr key={order.id}>
                      <td className="order-id">{order.id}</td>
                      <td>{order.customerName}</td>
                      <td>{order.carrier}</td>
                      <td className="tracking-number">
                        {order.trackingNumber ? order.trackingNumber : <span className="unassigned">未配發</span>}
                      </td>
                      <td>
                        <span className={`status-badge ${order.shipmentStatus}`}>
                          {order.shipmentStatus === "completed" ? "已送達" : 
                           order.shipmentStatus === "shipping" ? "出貨中" : "待出貨"}
                        </span>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        {order.shipmentStatus === "pending" ? (
                          <div className="shipment-action-btns">
                            <button 
                              className="action-btn-mini ship-now-btn"
                              onClick={() => handleShip(order.id, order.carrier)}
                              title="模擬包裝出貨"
                            >
                              <Send size={12} /> 一鍵出貨
                            </button>
                          </div>
                        ) : order.shipmentStatus === "shipping" ? (
                          <button 
                            className="action-btn-mini complete-now-btn"
                            onClick={() => handleComplete(order.id)}
                            title="模擬物流送達"
                          >
                            <PackageCheck size={12} /> 標記送達
                          </button>
                        ) : (
                          <span className="completed-text">✓ 完成配送</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentsPage;
