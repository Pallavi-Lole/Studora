
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [search, setSearch] = useState('')
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)

const [editFormData, setEditFormData] = useState({
  id: '',
  name: '',
  email: '',
  course: '',
  year: '',
  status: 'Active',
})
  const [formData, setFormData] = useState({
  name: '',
  email: '',
  course: '',
  year: '',
})
  // Fetch students from MySQL through backend API
  useEffect(() => {
    fetch('http://localhost:5000/api/students')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch students')
        }
        return response.json()
      })
      .then(data => setStudents(data))
      .catch(error => console.error('Error fetching students:', error))
      .finally(() => setLoading(false))
  }, [])

  const navigation = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Students', icon: '♙' },
    { name: 'Courses', icon: '▤' },
    { name: 'Reports', icon: '▥' },
  ]

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  // Add student to database
  async function addStudent(event) {
  event.preventDefault()

  try {
    const response = await fetch('http://localhost:5000/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        status: 'Active',
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || 'Failed to add student')
    }

    const updatedResponse = await fetch('http://localhost:5000/api/students')
    setStudents(await updatedResponse.json())

    setFormData({
      name: '',
      email: '',
      course: '',
      year: '',
    })

    setShowForm(false)
    setActivePage('Students')
    alert('Student added successfully!')
  } catch (error) {
    alert(error.message)
  }
}

  function editStudent(student) {
  setEditFormData({
    id: student.id,
    name: student.name,
    email: student.email,
    course: student.course,
    year: student.year,
    status: student.status,
  })

  setShowEditForm(true)
}

async function updateStudent(event) {
  event.preventDefault()

  try {
    const response = await fetch(
      `http://localhost:5000/api/students/${editFormData.id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editFormData),
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || 'Failed to update student')
    }

    const updatedResponse = await fetch('http://localhost:5000/api/students')
    setStudents(await updatedResponse.json())

    setShowEditForm(false)

    alert('Student updated successfully!')
  } catch (error) {
    alert(error.message)
  }
}

async function deleteStudent(id) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this student?'
  )

  if (!confirmDelete) return

  try {
    const response = await fetch(
      `http://localhost:5000/api/students/${id}`,
      {
        method: 'DELETE',
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete student')
    }

    const updatedResponse = await fetch('http://localhost:5000/api/students')
    setStudents(await updatedResponse.json())

    alert('Student deleted successfully!')
  } catch (error) {
    alert(error.message)
  }
}

  if (loading) {
    return <div className="loading-screen">Loading Studora...</div>
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>studora</span>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          {navigation.map(item => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">?</div>
            <strong>Need help?</strong>
            <p>We're here to help you.</p>
            <button onClick={() => alert('Support feature coming soon!')}>
              Get support →
            </button>
          </div>

          <div className="profile">
            <div className="avatar">PL</div>
            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
            <span className="profile-dots">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Pages / {activePage}</span>
            <h2>{activePage}</h2>
          </div>

          <div className="topbar-right">
            <span className="date-label">Academic Dashboard</span>
            <button className="notification" aria-label="Notifications">♧</button>
            <div className="avatar top-avatar">AD</div>
          </div>
        </header>

        {/* Add Student Modal */}
        {showForm && (
          <div className="modal-overlay">
            <div className="student-modal">
              <h2>Add New Student</h2>
              <p>Enter student details below.</p>
              <form onSubmit={addStudent}>
                <input
                  type="text"
                  placeholder="Student Name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  required
                  minLength={2}
                  maxLength={60}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  required
                  maxLength={100}
                  pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                />
                <input
                  type="text"
                  placeholder="Course Name"
                  value={formData.course}
                  onChange={e => setFormData({ ...formData, course: e.target.value })}
                  required
                  minLength={2}
                  maxLength={80}
                />
                <input
                  type="text"
                  placeholder="Academic Year"
                  value={formData.year}
                  onChange={e => setFormData({ ...formData, year: e.target.value })}
                  required
                  maxLength={30}
                />

                <select
  value={editFormData.status}
  onChange={e =>
    setEditFormData({
      ...editFormData,
      status: e.target.value,
    })
  }
  className="status-select"
>
  <option value="Active">Active</option>
  <option value="Pending">Pending</option>
</select>

                <div className="modal-actions">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setFormData({ name: '', email: '', course: '', year: '' })
                    }}
                  >
                    Cancel
                  </button>
                  <button type="submit">Add Student</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Student Modal */}
        {showEditForm && (
          <div className="modal-overlay">
            <div className="student-modal">
              <h2>Edit Student</h2>
              <p>Update student details below.</p>
              <form onSubmit={updateStudent}>
                <input
                  type="text"
                  placeholder="Student Name"
                  value={editFormData.name}
                  onChange={e => setEditFormData({ ...editFormData, name: e.target.value })}
                  required
                  minLength={2}
                  maxLength={60}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={editFormData.email}
                  onChange={e => setEditFormData({ ...editFormData, email: e.target.value })}
                  required
                  maxLength={100}
                  pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                />
                <input
                  type="text"
                  placeholder="Course Name"
                  value={editFormData.course}
                  onChange={e => setEditFormData({ ...editFormData, course: e.target.value })}
                  required
                  minLength={2}
                  maxLength={80}
                />
                <input
                  type="text"
                  placeholder="Academic Year"
                  value={editFormData.year}
                  onChange={e => setEditFormData({ ...editFormData, year: e.target.value })}
                  required
                  maxLength={30}
                />
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowEditForm(false)}>
                    Cancel
                  </button>
                  <button type="submit">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activePage === 'Dashboard' && (
          <>
            <section className="welcome-section">
              <div>
                <p className="eyebrow">OVERVIEW</p>
                <h1>Welcome back, Admin! <span>✦</span></h1>
                <p>Here's what's happening with your institution today.</p>
              </div>

              <button className="primary-button" onClick={() => setShowForm(true)}>
                ＋ Add Student
              </button>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Students</span>
                  <span className="stat-icon blue">♙</span>
                </div>
                <h2>{students.length.toLocaleString()}</h2>
                <p>Registered students</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Active Students</span>
                  <span className="stat-icon green">✓</span>
                </div>
                <h2>{students.filter(s => s.status === 'Active').length}</h2>
                <p>Currently enrolled</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Courses</span>
                  <span className="stat-icon purple">▤</span>
                </div>
                <h2>{new Set(students.map(s => s.course)).size}</h2>
                <p>Courses represented</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Pending</span>
                  <span className="stat-icon orange">◷</span>
                </div>
                <h2>{students.filter(s => s.status === 'Pending').length}</h2>
                <p>Awaiting confirmation</p>
              </div>
            </section>

            <section className="content-card">
              <div className="card-heading">
                <div>
                  <h3>Recent Students</h3>
                  <p>A quick look at your student records.</p>
                </div>
                <button
                  className="text-button"
                  onClick={() => setActivePage('Students')}
                >
                  View all →
                </button>
              </div>

              <StudentTable
                students={filteredStudents.slice(0, 4)}
                onEdit={editStudent}
                onDelete={deleteStudent}
              />
            </section>
          </>
        )}

        {activePage === 'Students' && (
          <section className="content-card students-page">

            <div className="card-heading">
              <div>
                <h3>All Students</h3>
                <p>Manage and view student records.</p>
              </div>

              <button className="primary-button" onClick={() => setShowForm(true)}>
                ＋ Add Student
              </button>
            </div>

            <input
              className="search-input"
              placeholder="⌕  Search by name, email or course..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <StudentTable
  students={filteredStudents}
  onEdit={editStudent}
  onDelete={deleteStudent}
/>
          </section>
        )}

        {activePage === 'Courses' && (
          <section className="content-card">
            <h3>Courses</h3>
            <p className="muted">
              Courses currently represented in student records.
            </p>

            <div className="course-list">
              {[...new Set(students.map(s => s.course))].map(course => (
                <div className="course-item" key={course}>
                  ▤ <strong>{course}</strong>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === 'Reports' && (
          <section className="content-card">
            <h3>Reports Overview</h3>
            <p className="muted">
              A quick summary of current student records.
            </p>

            <div className="report-number">{students.length}</div>
            <p>Total registered student records</p>

            <div className="report-number">
              {students.filter(s => s.status === 'Active').length}
            </div>
            <p>Active students</p>
          </section>
        )}

        <footer>© 2026 Studora. Student management made simple.</footer>
      </main>
    </div>
  )
}

function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>STUDENT</th>
            <th>COURSE</th>
            <th>YEAR</th>
            <th>STATUS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td>
                <div className="student-cell">
                  <div className={`student-avatar avatar-${index % 4}`}>
                    {student.name
                      .split(' ')
                      .map(n => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>

                  <div>
                    <strong>{student.name}</strong>
                    <small>{student.email}</small>
                  </div>
                </div>
              </td>

              <td>{student.course}</td>
              <td>{student.year}</td>

              <td>
                <span className={`status ${student.status.toLowerCase()}`}>
                  {student.status}
                </span>
              </td>

              <td>
                <div className="action-buttons">
    <button
      className="action-button"
      onClick={() => onEdit(student)}
    >
      Edit
    </button>

    <button
      className="delete-button"
      onClick={() => onDelete(student.id)}
    >
      Delete
    </button>
                </div>
              </td>
            </tr>
          ))}

          {students.length === 0 && (
            <tr>
              <td colSpan="5" className="empty-state">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default App
