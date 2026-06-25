import { useState } from "react";
import Login from "./pages/Login";       
import Register from "./pages/Register"; 
import Tasks from "./pages/Tasks";
import "./App.css";

export default function App() {
  // Dùng state để quản lý xem đang ở trang nào ('login' or 'register' or 'tasks')
  const [currentPage, setCurrentPage] = useState("login");
  // Quản lý trạng thái đăng nhập
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
          onClick={() => {
            if (isLoggedIn) {
              setCurrentPage("tasks");
            } else {
              alert("Vui lòng đăng nhập trước khi truy cập trang Quản lý công việc.");
              setCurrentPage("login");
            }
          }}
        >
          Quản lý công việc
        </button>
        {isLoggedIn && (
          <button
            className="nav-tab logout-btn"
            style={{ marginLeft: "auto", color: "#ff4d4f" }}
            onClick={() => {
              setIsLoggedIn(false);
              setCurrentPage("login");
            }}
          >
            Đăng xuất
          </button>
        )}
      </nav>

      {/* HIỂN THỊ COMPONENT TƯƠNG ỨNG DỰA VÀO STATE */}
      <div className="content-wrapper">
        {currentPage === "login" ? (
          <Login 
            onNavigateToRegister={() => setCurrentPage("register")} 
            onLoginSuccess={() => {
              setIsLoggedIn(true);
              setCurrentPage("tasks");
            }}
          />
        ) : currentPage === "register" ? (
          <Register onNavigateToLogin={() => setCurrentPage("login")} />
        ) : isLoggedIn ? (
          <Tasks />
        ) : (
          <Login 
            onNavigateToRegister={() => setCurrentPage("register")} 
            onLoginSuccess={() => {
              setIsLoggedIn(true);
              setCurrentPage("tasks");
            }}
          />
        )}
      </div>

    </div>
  );
}