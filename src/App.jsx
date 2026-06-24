import React, { useState } from "react";
import Login from "./pages/Login";       
import Register from "./pages/Register"; 
import Tasks from "./pages/Tasks";
import "./App.css";

export default function App() {
  // Dùng state để quản lý xem đang ở trang nào ('login' or 'register' or 'tasks')
  const [currentPage, setCurrentPage] = useState("login");

  return (
    <div className="app-container">
      
      {/* KHU VỰC DIỀU HƯỚNG NHANH (MENU THANH TRÊN) */}
      <nav className="nav-bar">
        <button
          className={`nav-tab ${currentPage === "login" ? "active" : ""}`}
          onClick={() => setCurrentPage("login")}
        >
          Trang Đăng Nhập
        </button>
        <button
          className={`nav-tab ${currentPage === "register" ? "active" : ""}`}
          onClick={() => setCurrentPage("register")}
        >
          Trang Đăng Ký
        </button>
        <button
          className={`nav-tab ${currentPage === "tasks" ? "active" : ""}`}
          onClick={() => setCurrentPage("tasks")}
        >
          Quản lý công việc
        </button>
      </nav>

      {/* HIỂN THỊ COMPONENT TƯƠNG ỨNG DỰA VÀO STATE */}
      <div className="content-wrapper">
        {currentPage === "login" ? (
          <Login onNavigateToRegister={() => setCurrentPage("register")} />
        ) : currentPage === "register" ? (
          <Register onNavigateToLogin={() => setCurrentPage("login")} />
        ) : (
          <Tasks />
        )}
      </div>

    </div>
  );
}