import React, { useState, useEffect } from "react";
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [orders, setOrders] = useState(mockOrdersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setSidebarOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close sidebar when navigating on mobile
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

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
      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div 
          className="mobile-overlay" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* 側邊欄 */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        isMobile={isMobile}
        isOpen={sidebarOpen}
      />

      {/* 右側主要內容框架 */}
      <div className={`app-content ${sidebarCollapsed ? "sidebar-collapsed" : ""} ${isMobile ? "mobile" : ""}`}>
        <Navbar 
          onSearch={handleGlobalSearch} 
          searchVal={searchQuery}
          isMobile={isMobile}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="main-container">
          {renderActivePage()}
        </main>
      </div>
    </>
  );
}

export default App;
