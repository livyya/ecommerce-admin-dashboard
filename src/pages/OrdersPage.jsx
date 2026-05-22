import React, { useState, useEffect } from "react";
import { 
  Search, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard, 
  Truck, 
  Package,
  SlidersHorizontal,
  ChevronDown
} from "lucide-react";
import Modal from "../components/Modal";
import "./OrdersPage.css";

const OrdersPage = ({ orders, onUpdateShipment, searchQuery, selectedOrder, setSelectedOrder }) => {
  const [activeStatusTab, setActiveStatusTab] = useState("all");
  const [localSearch, setLocalSearch] = useState("");
  const [sortBy, setSortBy] = useState("date-desc"); // date-desc, date-asc, amount-desc, amount-asc
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // 當外部搜尋條件更新時，同步至本地搜尋
  useEffect(() => {
    if (searchQuery !== undefined) {
      setLocalSearch(searchQuery);
    }
  }, [searchQuery]);

  // 開啟詳情 Modal 的方法
  const handleOpenDetails = (order) => {
    setSelectedOrder(order);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetails = () => {
    setSelectedOrder(null);
    setIsDetailModalOpen(false);
  };

  // 當首頁點擊訂單跳轉並帶有選定訂單時
  useEffect(() => {
    if (selectedOrder && !isDetailModalOpen) {
      setIsDetailModalOpen(true);
    }
  }, [selectedOrder]);

  // 狀態分類過濾邏輯
  const filterByStatus = (order) => {
    if (activeStatusTab === "all") return true;
    if (activeStatusTab === "pending_payment") return order.paymentStatus === "pending";
    if (activeStatusTab === "pending_ship") return order.shipmentStatus === "pending" && order.paymentStatus === "completed";
    if (activeStatusTab === "shipping") return order.shipmentStatus === "shipping";
    if (activeStatusTab === "completed") return order.shipmentStatus === "completed";
    if (activeStatusTab === "cancelled") return order.shipmentStatus === "cancelled";
    return true;
  };

  // 關鍵字搜尋過濾邏輯
  const filterBySearch = (order) => {
    const query = localSearch.trim().toLowerCase();
    if (!query) return true;
    return (
      order.id.toLowerCase().includes(query) ||
      order.customerName.toLowerCase().includes(query) ||
      order.phone.includes(query) ||
      order.paymentMethod.toLowerCase().includes(query)
    );
  };

  // 排序邏輯
  const sortOrders = (a, b) => {
    if (sortBy === "date-desc") return new Date(b.date) - new Date(a.date);
    if (sortBy === "date-asc") return new Date(a.date) - new Date(b.date);
    if (sortBy === "amount-desc") return b.totalAmount - a.totalAmount;
    if (sortBy === "amount-asc") return a.totalAmount - b.totalAmount;
    return 0;
  };

  const filteredOrders = orders
    .filter(filterByStatus)
    .filter(filterBySearch)
    .sort(sortOrders);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat("zh-TW", { style: "currency", currency: "TWD", maximumFractionDigits: 0 }).format(val);
  };

  // 一鍵模擬出貨按鈕
  const triggerShipment = (orderId) => {
    onUpdateShipment(orderId, "shipping", "黑貓宅急便", "TC-" + Math.floor(1000000000 + Math.random() * 9000000000));
    // 關閉 Modal 並更新 state
    setIsDetailModalOpen(false);
  };

  return (
    <div className="orders-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="glow-text">訂單管理</h1>
          <p className="subtitle">管理平台內的所有商品訂單、付款狀態及出貨流向。</p>
        </div>
      </div>

      {/* 控制列：搜尋與排序 */}
      <div className="controls-panel glass-panel">
        <div className="local-search-wrapper">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="搜尋訂單號、顧客姓名或電話..." 
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
        </div>

        <div className="sort-wrapper">
          <SlidersHorizontal size={16} className="sort-icon" />
          <span className="sort-label">排序依據：</span>
          <div className="select-container">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date-desc">日期：最新優先</option>
              <option value="date-asc">日期：最舊優先</option>
              <option value="amount-desc">金額：由高到低</option>
              <option value="amount-asc">金額：由低到高</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>
        </div>
      </div>

      {/* 狀態過濾標籤頁 */}
      <div className="tabs-container">
        {[
          { id: "all", name: "全部訂單", count: orders.length },
          { id: "pending_payment", name: "待付款", count: orders.filter(o => o.paymentStatus === "pending").length },
          { id: "pending_ship", name: "待出貨 (已付)", count: orders.filter(o => o.shipmentStatus === "pending" && o.paymentStatus === "completed").length },
          { id: "shipping", name: "出貨中", count: orders.filter(o => o.shipmentStatus === "shipping").length },
          { id: "completed", name: "已完成", count: orders.filter(o => o.shipmentStatus === "completed").length },
          { id: "cancelled", name: "已取消", count: orders.filter(o => o.shipmentStatus === "cancelled").length }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveStatusTab(tab.id)}
            className={`tab-btn ${activeStatusTab === tab.id ? "active" : ""}`}
          >
            {tab.name}
            <span className="tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* 訂單列表 */}
      <div className="orders-table-wrapper glass-panel">
        {filteredOrders.length === 0 ? (
          <div className="empty-table">找不到符合條件的訂單數據。</div>
        ) : (
          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>訂單編號</th>
                  <th>顧客名稱</th>
                  <th>下單時間</th>
                  <th>訂單金額</th>
                  <th>付款方式</th>
                  <th>付款狀態</th>
                  <th>出貨狀態</th>
                  <th style={{ textAlign: "center" }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td className="customer-cell">
                      <div className="customer-avatar-mini">
                        {order.customerName.charAt(0)}
                      </div>
                      {order.customerName}
                    </td>
                    <td>{order.date}</td>
                    <td className="order-amount">{formatCurrency(order.totalAmount)}</td>
                    <td>{order.paymentMethod}</td>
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
                    <td style={{ textAlign: "center" }}>
                      <button className="details-btn" onClick={() => handleOpenDetails(order)}>
                        詳情
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 訂單詳情彈窗 */}
      <Modal 
        isOpen={isDetailModalOpen} 
        onClose={handleCloseDetails} 
        title={`訂單詳情 - ${selectedOrder?.id}`}
      >
        {selectedOrder && (
          <div className="order-details-modal-content">
            {/* 兩欄式顧客與狀態資訊 */}
            <div className="modal-info-grid">
              {/* 顧客資訊卡片 */}
              <div className="info-section glass-panel">
                <h4 className="info-title"><User size={16} className="info-icon" /> 顧客資訊</h4>
                <div className="info-item">
                  <span className="label">姓名：</span>
                  <span className="value">{selectedOrder.customerName}</span>
                </div>
                <div className="info-item">
                  <span className="label"><Phone size={12} /> 電話：</span>
                  <span className="value">{selectedOrder.phone}</span>
                </div>
                <div className="info-item">
                  <span className="label"><Mail size={12} /> 信箱：</span>
                  <span className="value">{selectedOrder.email}</span>
                </div>
                <div className="info-item">
                  <span className="label"><MapPin size={12} /> 地址：</span>
                  <span className="value address">{selectedOrder.shippingAddress}</span>
                </div>
              </div>

              {/* 交易與付款狀態卡片 */}
              <div className="info-section glass-panel">
                <h4 className="info-title"><CreditCard size={16} className="info-icon" /> 交易詳情</h4>
                <div className="info-item">
                  <span className="label">下單時間：</span>
                  <span className="value">{selectedOrder.date}</span>
                </div>
                <div className="info-item">
                  <span className="label">付款管道：</span>
                  <span className="value">{selectedOrder.paymentMethod}</span>
                </div>
                <div className="info-item">
                  <span className="label">付款狀態：</span>
                  <span className={`status-badge ${selectedOrder.paymentStatus}`}>
                    {selectedOrder.paymentStatus === "completed" ? "已付款" : selectedOrder.paymentStatus === "failed" ? "交易失敗" : "等待付款"}
                  </span>
                </div>
                <div className="info-item">
                  <span className="label">物流狀態：</span>
                  <span className={`status-badge ${selectedOrder.shipmentStatus}`}>
                    {selectedOrder.shipmentStatus === "completed" ? "已送達" : 
                     selectedOrder.shipmentStatus === "shipping" ? "物流配送中" : 
                     selectedOrder.shipmentStatus === "cancelled" ? "已取消" : "等待出貨"}
                  </span>
                </div>
              </div>
            </div>

            {/* 商品清單 */}
            <div className="info-section products-section glass-panel">
              <h4 className="info-title"><Package size={16} className="info-icon" /> 購買商品清單</h4>
              <div className="modal-products-list">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="product-item">
                    <div className="product-info-col">
                      <span className="product-name">{item.name}</span>
                      <span className="product-spec">規格：{item.spec}</span>
                    </div>
                    <div className="product-price-col">
                      <span className="unit-price">{formatCurrency(item.price)} × {item.quantity}</span>
                      <span className="subtotal">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="order-summary-row">
                <span className="summary-label">總計金額</span>
                <span className="summary-total glow-text">{formatCurrency(selectedOrder.totalAmount)}</span>
              </div>
            </div>

            {/* 物流與寄件管理 (動態操作區) */}
            <div className="info-section shipment-action-section glass-panel">
              <h4 className="info-title"><Truck size={16} className="info-icon" /> 物流管理</h4>
              {selectedOrder.shipmentStatus === "pending" && selectedOrder.paymentStatus === "completed" ? (
                <div className="shipment-action-box">
                  <p className="action-desc">此訂單已完成付款，請確認庫存後執行包裝出貨。</p>
                  <button 
                    className="glow-btn ship-btn"
                    onClick={() => triggerShipment(selectedOrder.id)}
                  >
                    <Truck size={16} /> 執行模擬出貨 (配發黑貓寄件單號)
                  </button>
                </div>
              ) : selectedOrder.shipmentStatus === "shipping" ? (
                <div className="shipment-info-box">
                  <div className="shipment-meta">
                    <span className="meta-label">物流業者：</span>
                    <span className="meta-val">{selectedOrder.carrier}</span>
                  </div>
                  <div className="shipment-meta">
                    <span className="meta-label">配送單號：</span>
                    <span className="meta-val tracking">{selectedOrder.trackingNumber}</span>
                  </div>
                  <p className="shipment-status-desc info">商品正在配送中，預計下單後 2-3 個工作天送達。</p>
                </div>
              ) : selectedOrder.shipmentStatus === "completed" ? (
                <div className="shipment-info-box">
                  <div className="shipment-meta">
                    <span className="meta-label">配送方式：</span>
                    <span className="meta-val">{selectedOrder.carrier}</span>
                  </div>
                  <div className="shipment-meta">
                    <span className="meta-label">追蹤單號：</span>
                    <span className="meta-val tracking">{selectedOrder.trackingNumber}</span>
                  </div>
                  <p className="shipment-status-desc success">✓ 商品已順利送達顧客指定地址，訂單完成。</p>
                </div>
              ) : selectedOrder.shipmentStatus === "cancelled" ? (
                <p className="shipment-status-desc danger">✖ 訂單已取消，已阻斷出貨流程。</p>
              ) : (
                <p className="shipment-status-desc warning">⚠ 等待顧客完成款項交付中，暫無配送資訊。</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrdersPage;
