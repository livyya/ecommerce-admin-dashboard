import React from "react";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Truck, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Settings,
  X
} from "lucide-react";
import "./Sidebar.css";

const Sidebar = ({ activeTab, setActiveTab, collapsed, setCollapsed, isMobile, isOpen }) => {
  const menuItems = [
    { id: "dashboard", name: "數據總覽", icon: LayoutDashboard },
    { id: "orders", name: "訂單管理", icon: ShoppingBag },
    { id: "shipments", name: "出貨追蹤", icon: Truck },
    { id: "revenue", name: "營收統計", icon: TrendingUp },
  ];

  const sidebarClasses = [
    "sidebar",
    "glass-panel",
    collapsed && !isMobile ? "collapsed" : "",
    isMobile ? "mobile" : "",
    isMobile && isOpen ? "open" : ""
  ].filter(Boolean).join(" ");

  return (
    <aside className={sidebarClasses}>
      {/* 品牌商標 */}
      <div className="sidebar-brand">
        <div className="brand-logo">
          <Sparkles className="logo-icon glow-text" size={24} />
        </div>
        {(!collapsed || isMobile) && (
          <span className="brand-name glow-text">NEBULA <span className="brand-sub">星域電商</span></span>
        )}
        {isMobile && (
          <button 
            className="mobile-close-btn" 
            onClick={() => setCollapsed(true)}
            title="關閉選單"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* 選單列表 */}
      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`menu-item ${isActive ? "active" : ""}`}
              title={item.name}
            >
              <Icon className="menu-icon" size={20} />
              {(!collapsed || isMobile) && <span className="menu-text">{item.name}</span>}
              {isActive && (!collapsed || isMobile) && <div className="active-indicator" />}
            </button>
          );
        })}
      </nav>

      {/* 底部設定與折疊按鈕 */}
      <div className="sidebar-footer">
        {(!collapsed || isMobile) && (
          <button className="menu-item footer-settings" title="系統設定">
            <Settings className="menu-icon" size={20} />
            <span className="menu-text">系統設定</span>
          </button>
        )}
        {!isMobile && (
          <button 
            className="collapse-btn" 
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "展開選單" : "收摺選單"}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
