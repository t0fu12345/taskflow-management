import { useState } from "react";

export default function Login({ onNavigateToRegister, onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Vui lòng điền đầy đủ thông tin đăng nhập.");
      return;
    }
    setError("");
    alert("Đăng nhập thành công với tài khoản: " + username);
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-box">
        <div className="auth-head">
          <p className="section-label">Đăng nhập</p>
          <h2 className="editorial-title" style={{ fontSize: "28px", marginBottom: "8px" }}>Chào mừng trở lại</h2>
          <p className="editorial-subtitle" style={{ fontSize: "14px", marginBottom: "0" }}>
            Đăng nhập để tiếp tục quản lý công việc trong giao diện hiện đại và dễ nhìn.
          </p>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-field">
            <label className="form-label">Tên đăng nhập</label>
            <input
              className="form-input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nhập username"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Mật khẩu</label>
            <input
              className="form-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
            />
          </div>

          <button className="btn btn-primary btn-full" type="submit">Đăng nhập</button>
        </form>

        <div className="auth-footer">
          <span>Chưa có tài khoản?</span>
          <button
            type="button"
            className="editorial-link"
            onClick={onNavigateToRegister}
            style={{ background: "none", border: "none", padding: 0, marginLeft: "6px" }}
          >
            Đăng ký ngay
          </button>
        </div>
      </div>
    </div>
  );
}
