import React, { useState } from "react";

function ManageTeachers() {

  const [teachers, setTeachers] = useState([
    { id: 1, name: "Dr. Surya Kiran", email: "surya@studatrix.com", subject: "Data Structures" },
    { id: 2, name: "Prof. Ankita Tiwari", email: "ankita@studatrix.com", subject: "Mathematics for AI" }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddOrUpdate = () => {

    if (editingId) {
      setTeachers(
        teachers.map((t) =>
          t.id === editingId ? { ...t, ...formData } : t
        )
      );
    } else {
      const newTeacher = {
        id: Date.now(),
        ...formData
      };
      setTeachers([...teachers, newTeacher]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData({ name: "", email: "", subject: "" });
  };

  const handleEdit = (teacher) => {
    setEditingId(teacher.id);
    setFormData(teacher);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setTeachers(teachers.filter((t) => t.id !== id));
  };

  return (
    <div className="manage-page">

      <div className="page-header">
        <h1>Manage Teachers</h1>
        <button
          className="primary-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Teacher
        </button>
      </div>

      <div className="table-card glass">

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher.id}>
                <td>{teacher.name}</td>
                <td>{teacher.email}</td>
                <td>{teacher.subject}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(teacher)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(teacher.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* MODAL */}
      {showForm && (
        <div className="modal">

          <div className="modal-content glass">

            <h2>{editingId ? "Edit Teacher" : "Add Teacher"}</h2>

            <input
              name="name"
              placeholder="Teacher Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />

            <div className="modal-buttons">
              <button
                className="primary-btn"
                onClick={handleAddOrUpdate}
              >
                Save
              </button>
              <button
                className="cancel-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>

          </div>

        </div>
      )}

      <style>{`

      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 25px;
      }

      h1 {
        color: #1e3a8a;
      }

      .primary-btn {
        padding: 10px 18px;
        border: none;
        border-radius: 8px;
        background: linear-gradient(135deg,#2563eb,#06b6d4);
        color: white;
        cursor: pointer;
      }

      .table-card {
        padding: 20px;
        border-radius: 18px;
        backdrop-filter: blur(10px);
        background: rgba(255,255,255,0.75);
        box-shadow: 0 10px 25px rgba(0,0,0,0.05);
      }

      table {
        width: 100%;
        border-collapse: collapse;
      }

      th {
        text-align: left;
        padding: 12px;
        color: #64748b;
        font-weight: 500;
      }

      td {
        padding: 12px;
        border-top: 1px solid #e5e7eb;
      }

      tr:hover {
        background: rgba(37,99,235,0.05);
      }

      .edit-btn {
        margin-right: 8px;
        padding: 6px 12px;
        border: none;
        border-radius: 6px;
        background: #06b6d4;
        color: white;
        cursor: pointer;
      }

      .delete-btn {
        padding: 6px 12px;
        border: none;
        border-radius: 6px;
        background: #ef4444;
        color: white;
        cursor: pointer;
      }

      .modal {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.4);
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .modal-content {
        padding: 30px;
        border-radius: 18px;
        background: rgba(255,255,255,0.9);
        backdrop-filter: blur(10px);
        width: 350px;
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      input {
        padding: 10px;
        border-radius: 8px;
        border: 1px solid #e5e7eb;
      }

      .modal-buttons {
        display: flex;
        justify-content: space-between;
        margin-top: 10px;
      }

      .cancel-btn {
        padding: 10px 18px;
        border-radius: 8px;
        border: none;
        background: #e5e7eb;
        cursor: pointer;
      }

      `}</style>

    </div>
  );
}

export default ManageTeachers;