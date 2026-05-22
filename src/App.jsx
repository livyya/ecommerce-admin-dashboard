import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import OrdersPage from "./pages/OrdersPage";
import ShipmentsPage from "./pages/ShipmentsPage";
import RevenuePage from "./pages/RevenuePage";
import { mockOrdersData } from "./utils/mockData";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [orders, setOrders] = useState(mockOrdersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // 全域狀態管理：更新出貨資訊與狀態
  const handleUpdateShipment = (orderId, nextStatus, carrier, trackingNumber) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (order.id === orderId) {
          // 當執行出貨或標記送達時，若狀態改變，視需求自動更新對應的付款狀態（例如：已出貨通常代表已收款）
          const updatedOrder = {
            ...order,
            shipmentStatus: nextStatus,
            carrier: carrier || order.carrier,
            trackingNumber: trackingNumber || order.trackingNumber,
          };
          
          if (nextStatus === "shipping" || nextStatus === "completed") {
            updatedOrder.paymentStatus = "completed";
          }
          return updatedOrder;
        }
        return order;
      })
    );
  };

  // 頂部導覽列全域搜尋時，若在其他分頁，自動導向訂單管理分頁並搜尋
  const handleGlobalSearch = (val) => {
    setSearchQuery(val);
    if (activeTab !== "orders") {
      setActiveTab("orders");
    }
  };

  // 根據主選單狀態渲染對應的子頁面
  const renderActivePage = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardPage 
            orders={orders} 
            onViewOrder={(order) => {
              if (order) {
                setSelectedOrder(order);
              }
              setActiveTab("orders");
            }} 
          />
        );
      case "orders":
        return (
          <OrdersPage 
            orders={orders} 
            onUpdateShipment={handleUpdateShipment} 
            searchQuery={searchQuery}
            selectedOrder={selectedOrder}
            setSelectedOrder={setSelectedOrder}
          />
        );
      case "shipments":
        return (
          <ShipmentsPage 
            orders={orders} 
            onUpdateShipment={handleUpdateShipment} 
          />
        );
      case "revenue":
        return (
          <RevenuePage 
            orders={orders} 
          />
        );
      default:
        return <DashboardPage orders={orders} />;
    }
  };

  return (
    <>
      {/* 側邊欄 */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        collapsed={sidebarCollapsed}
        setCollapsed={setCollapsed} /* 注意：這裏要用 setSidebarCollapsed */
        /* Wait, Sidebar expects setCollapsed, but we defined it as setCollapsed={setSidebarCollapsed} */
        setCollapsed={setSidebarCollapsed}
      />

      {/* 右側主要內容框架 */}
      <div className={`app-content ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
        <Navbar 
          onSearch={handleGlobalSearch} 
          searchVal={searchQuery} 
        />
        <main className="main-container">
          {renderActivePage()}
        </main>
      </div>
    </>
  );
}

export default App;
