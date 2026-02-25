import React, { useState } from "react";

function ManageStudents() {

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul Kumar", email: "rahul@gmail.com", course: "CSE" },
    { id: 2, name: "Ananya Sharma", email: "ananya@gmail.com", course: "ECE" }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddOrUpdate = () => {

    if (editingId) {
      setStudents(
        students.map((s) =>
          s.id === editingId ? { ...s, ...formData } : s
        )
      );
    } else {
      const newStudent = {
        id: Date.now(),
        ...formData
      };
      setStudents([...students, newStudent]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData({ name: "", email: "", course: "" });
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setFormData(student);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="manage-page">

      <div className="page-header">
        <h1>Manage Students</h1>
        <button
          className="primary-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Student
        </button>
      </div>

      <div className="table-card glass">

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* MODAL FORM */}
      {showForm && (
        <div className="modal">

          <div className="modal-content glass">

            <h2>{editingId ? "Edit Student" : "Add Student"}</h2>

            <input
              name="name"
              placeholder="Student Name"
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
              name="course"
              placeholder="Course"
              value={formData.course}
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

export default ManageStudents;