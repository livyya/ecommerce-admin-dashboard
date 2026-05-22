import React, { useState } from "react";
import { Search, Bell, Shield, LogOut, Menu } from "lucide-react";
import { mockActivityLogs } from "../utils/mockData";
import "./Navbar.css";

const Navbar = ({ onSearch, searchVal, isMobile, onMenuToggle }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(mockActivityLogs);

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <header className={`navbar glass-panel ${isMobile ? "mobile" : ""}`}>
      {/* Mobile menu button */}
      {isMobile && (
        <button 
          className="mobile-menu-btn" 
          onClick={onMenuToggle}
          title="開啟選單"
        >
          <Menu size={22} />
        </button>
      )}

      {/* 搜尋欄區塊 */}
      <div className="navbar-search">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder={isMobile ? "搜尋..." : "搜尋訂單、顧客姓名、手機或付款方式..."}
          value={searchVal}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      {/* 右側控制區 */}
      <div className="navbar-actions">
        {/* 通知中心 */}
        <div className="notification-wrapper">
          <button 
            className="action-btn" 
            onClick={() => setShowNotifications(!showNotifications)}
            title="通知中心"
          >
            <Bell size={20} />
            {notifications.length > 0 && <span className="notification-badge" />}
          </button>
          
          {showNotifications && (
            <div className="notification-dropdown glass-panel fade-in">
              <div className="dropdown-header">
                <h3>系統動態通知</h3>
                {notifications.length > 0 && (
                  <button onClick={clearNotifications} className="clear-btn">清除全部</button>
                )}
              </div>
              <div className="dropdown-body">
                {notifications.length === 0 ? (
                  <div className="empty-notifications">目前沒有新通知</div>
                ) : (
                  notifications.map((log) => (
                    <div key={log.id} className="notification-item">
                      <div className="item-content">{log.message}</div>
                      <div className="item-time">{log.time}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* 管理員頭像資訊 */}
        <div className="user-profile">
          <div className="avatar-wrapper">
            <div className="avatar-glow" />
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
              alt="Admin Avatar" 
              className="user-avatar" 
            />
          </div>
          <div className="user-info">
            <span className="user-name">星域管理員</span>
            <span className="user-role">
              <Shield size={10} className="role-icon" /> 系統管理員
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
