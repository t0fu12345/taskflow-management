import { useState } from "react";

export default function Register({ onNavigateToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Vui lòng điền đầy đủ thông tin đăng ký.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không trùng khớp.");
      return;
    }
    setError("");
    alert("Đăng ký tài khoản thành công!");
    if (onNavigateToLogin) {
      onNavigateToLogin();
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-box">
        <div className="auth-head">
          <p className="section-label">Đăng ký</p>
          <h2 className="editorial-title" style={{ fontSize: "28px", marginBottom: "8px" }}>Tạo tài khoản mới</h2>
          <p className="editorial-subtitle" style={{ fontSize: "14px", marginBottom: "0" }}>
            Tạo tài khoản để bắt đầu quản lý công việc trong giao diện dễ nhìn và hiện đại.
          </p>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleRegister}>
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

          <div className="form-field">
            <label className="form-label">Xác nhận mật khẩu</label>
            <input
              className="form-input"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Nhập lại mật khẩu"
            />
          </div>

          <button className="btn btn-primary btn-full" type="submit">Đăng ký</button>
        </form>

        <div className="auth-footer">
          <span>Đã có tài khoản?</span>
          <button
            type="button"
            className="editorial-link"
            onClick={onNavigateToLogin}
            style={{ background: "none", border: "none", padding: 0, marginLeft: "6px" }}
          >
            Đăng nhập ngay
          </button>
        </div>
      </div>
    </div>
  );
}
