import React, { useEffect, useState } from "react";

// Simple task shape: { id: string, title: string, description: string }
const STORAGE_KEY = "taskflow_tasks_v1";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTasks(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load tasks", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error("Failed to save tasks", e);
    }
  }, [tasks]);

  function resetForm() {
    setTitle("");
    setDescription("");
    setEditingId(null);
  }

  function handleAddOrUpdate(e) {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingId) {
      // Update
      setTasks((prev) => prev.map((t) => (t.id === editingId ? { ...t, title: title.trim(), description } : t)));
    } else {
      const newTask = { id: Date.now().toString(), title: title.trim(), description };
      setTasks((prev) => [newTask, ...prev]);
    }

    resetForm();
  }

  function handleEdit(task) {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    if (!window.confirm("Xác nhận xóa công việc này?")) return;
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div>
      <h1 className="editorial-title">Quản lý công việc</h1>
      <p className="editorial-subtitle">Tổ chức và theo dõi các mục tiêu hàng ngày của bạn với giao diện tối giản.</p>

      <form onSubmit={handleAddOrUpdate} className="task-form-card">
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Tiêu đề</label>
            <input 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="Nhập tiêu đề công việc..." 
              className="form-input" 
            />
          </div>
          <div className="form-field">
            <label className="form-label">Mô tả</label>
            <input 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Mô tả chi tiết (tùy chọn)..." 
              className="form-input" 
            />
          </div>
        </div>

        <div className="btn-group">
          <button type="submit" className="btn btn-primary">
            {editingId ? "Lưu thay đổi" : "Thêm công việc"}
          </button>
          <button type="button" onClick={resetForm} className="btn btn-secondary">
            Hủy
          </button>
        </div>
      </form>

      <div>
        <div className="tasks-section-header">
          <h3 className="tasks-section-title">Danh sách công việc</h3>
          <span className="tasks-count-badge">{tasks.length}</span>
        </div>
        
        {tasks.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">✦</span>
            <div>Chưa có công việc nào được tạo. Thêm công việc mới ở trên để bắt đầu.</div>
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                <div className="task-content">
                  <h4 className="task-title">{task.title}</h4>
                  {task.description && <p className="task-desc">{task.description}</p>}
                </div>
                <div className="task-actions">
                  <button 
                    onClick={() => handleEdit(task)} 
                    className="btn btn-warning"
                    style={{ padding: "8px 14px", fontSize: "14px" }}
                  >
                    Sửa
                  </button>
                  <button 
                    onClick={() => handleDelete(task.id)} 
                    className="btn btn-danger"
                    style={{ padding: "8px 14px", fontSize: "14px" }}
                  >
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
