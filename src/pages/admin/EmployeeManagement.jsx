import React, { useState, useEffect } from 'react';
import axios from '../../services/axios';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'employee',
    salary: '',
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('/api/users');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const roles = ['Manager', 'Sales Associate', 'Cashier', 'Stock Manager', 'Accountant', 'Security'];

  const colors = {
    primary: '#4CAF50',
    white: '#FFFFFF',
    text: '#333333',
    textLight: '#666666',
    border: '#E0E0E0',
    success: '#4CAF50',
    danger: '#F44336',
    warning: '#FF9800',
    info: '#2196F3',
    successBg: '#E8F5E9',
    dangerBg: '#FFEBEE',
    warningBg: '#FFF3E0',
    infoBg: '#E3F2FD',
  };

  const getStyles = () => ({
    container: {
      padding: '20px',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      flexWrap: 'wrap',
      gap: '15px',
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: colors.text,
    },
    cardsContainer: {
      display: 'flex',
      gap: '20px',
      marginBottom: '30px',
      flexWrap: 'wrap',
    },
    card: {
      flex: '1',
      minWidth: '200px',
      padding: '20px',
      borderRadius: '12px',
      backgroundColor: colors.white,
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      textAlign: 'center',
    },
    cardValue: {
      fontSize: '36px',
      fontWeight: 'bold',
      marginBottom: '5px',
    },
    cardLabel: {
      fontSize: '14px',
      color: colors.textLight,
    },
    presentCard: {
      borderLeft: `4px solid ${colors.success}`,
    },
    absentCard: {
      borderLeft: `4px solid ${colors.danger}`,
    },
    filters: {
      display: 'flex',
      gap: '15px',
      marginBottom: '20px',
      flexWrap: 'wrap',
    },
    searchInput: {
      padding: '10px 15px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      fontSize: '14px',
      width: '250px',
      outline: 'none',
    },
    addBtn: {
      backgroundColor: colors.success,
      color: colors.white,
      border: 'none',
      padding: '10px 20px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: colors.white,
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    },
    th: {
      backgroundColor: '#F5F5F5',
      padding: '15px',
      textAlign: 'left',
      fontWeight: '600',
      color: colors.textLight,
      fontSize: '14px',
      borderBottom: `2px solid ${colors.border}`,
    },
    td: {
      padding: '15px',
      borderBottom: `1px solid ${colors.border}`,
      fontSize: '14px',
      color: colors.text,
    },
    statusBadge: (status) => {
      const statusConfig = {
        present: { bg: colors.successBg, color: colors.success },
        absent: { bg: colors.dangerBg, color: colors.danger },
        late: { bg: colors.warningBg, color: colors.warning },
      };
      const config = statusConfig[status] || statusConfig.present;
      return {
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        backgroundColor: config.bg,
        color: config.color,
        textTransform: 'capitalize',
      };
    },
    actionBtn: {
      padding: '6px 12px',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '12px',
      marginRight: '5px',
      transition: 'all 0.2s ease',
    },
    editBtn: {
      backgroundColor: colors.infoBg,
      color: colors.info,
    },
    deleteBtn: {
      backgroundColor: colors.dangerBg,
      color: colors.danger,
    },
    // Modal styles
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    },
    modal: {
      backgroundColor: colors.white,
      borderRadius: '16px',
      padding: '24px',
      width: '90%',
      maxWidth: '500px',
      maxHeight: '90vh',
      overflowY: 'auto',
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
    },
    modalTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: colors.text,
    },
    closeBtn: {
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      color: colors.textLight,
    },
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: colors.text,
      marginBottom: '8px',
    },
    input: {
      width: '100%',
      padding: '10px 15px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    modalActions: {
      display: 'flex',
      gap: '12px',
      justifyContent: 'flex-end',
      marginTop: '24px',
    },
    cancelBtn: {
      padding: '10px 20px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      backgroundColor: colors.white,
      color: colors.text,
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
    },
    submitBtn: {
      padding: '10px 20px',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: colors.success,
      color: colors.white,
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
    },
    deleteText: {
      fontSize: '16px',
      color: colors.text,
      marginBottom: '20px',
      textAlign: 'center',
    },
    confirmDeleteBtn: {
      padding: '10px 20px',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: colors.danger,
      color: colors.white,
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
    },
  });

  const filteredEmployees = employees.filter(emp => {
    const name = (emp?.name || '').toLowerCase();
    const email = (emp?.email || '').toLowerCase();
    const term = searchTerm.toLowerCase();
    return name.includes(term) || email.includes(term);
  });


  const presentToday = employees.filter(e => e.status === 'present').length;
  const absentToday = employees.filter(e => e.status === 'absent').length;

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      // Register use in auth system (includes password)
      const response = await axios.post('/api/auth/register', {
        ...formData,
        role: 'employee' // Force role to employee for this page
      });

      alert('Employee account created successfully! They can now log in.');
      fetchEmployees();
      setShowAddModal(false);
      setFormData({ name: '', email: '', password: '', phone: '', role: 'employee', salary: '' });
    } catch (error) {
      alert('Error creating employee: ' + (error.response?.data?.msg || 'Server error'));
    }
  };

  const handleEditEmployee = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/users/${selectedEmployee._id}`, formData);
      alert('Employee updated successfully');
      fetchEmployees();
      setShowEditModal(false);
      setSelectedEmployee(null);
      setFormData({ name: '', email: '', password: '', phone: '', role: 'employee', salary: '' });
    } catch (error) {
      alert('Error updating employee: ' + (error.response?.data?.msg || 'Server error'));
    }
  };

  const handleDeleteEmployee = async () => {
    try {
      await axios.delete(`/api/users/${selectedEmployee._id}`);
      fetchEmployees();
      setShowDeleteModal(false);
      setSelectedEmployee(null);
    } catch (error) {
      alert('Error deleting employee: ' + (error.response?.data?.msg || 'Server error'));
    }
  };

  const openEditModal = (employee) => {
    setSelectedEmployee(employee);
    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone || '',
      role: employee.role,
      salary: employee.salary ? employee.salary.toString() : '',
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (employee) => {
    setSelectedEmployee(employee);
    setShowDeleteModal(true);
  };

  const styles = getStyles();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Employee Management</h1>
      </div>

      <div style={styles.cardsContainer}>
        <div style={{ ...styles.card, ...styles.presentCard }}>
          <div style={{ ...styles.cardValue, color: colors.success }}>{presentToday}</div>
          <div style={styles.cardLabel}>Present Today</div>
        </div>
        <div style={{ ...styles.card, ...styles.absentCard }}>
          <div style={{ ...styles.cardValue, color: colors.danger }}>{absentToday}</div>
          <div style={styles.cardLabel}>Absent Today</div>
        </div>
      </div>

      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search employees..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button style={styles.addBtn} onClick={() => setShowAddModal(true)}>+ Add Employee</button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Employee Name</th>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>Check In</th>
            <th style={styles.th}>Check Out</th>
            <th style={styles.th}>Working Hours</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.map(emp => (
            <tr key={emp.id}>
              <td style={styles.td}>
                <div><strong>{emp.name}</strong></div>
                <div style={{ fontSize: '12px', color: colors.textLight }}>{emp.email}</div>
              </td>
              <td style={styles.td}>{emp.role}</td>
              <td style={styles.td}>{emp.checkIn}</td>
              <td style={styles.td}>{emp.checkOut}</td>
              <td style={styles.td}>{emp.workingHours}h</td>
              <td style={styles.td}>
                <span style={styles.statusBadge(emp.status)}>
                  {emp.status.charAt(0).toUpperCase() + emp.status.slice(1)}
                </span>
              </td>
              <td style={styles.td}>
                <button
                  style={{ ...styles.actionBtn, ...styles.editBtn }}
                  onClick={() => openEditModal(emp)}
                >
                  Edit
                </button>
                <button
                  style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                  onClick={() => openDeleteModal(emp)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredEmployees.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: colors.textLight }}>
          No employees found
        </div>
      )}

      {/* Add Employee Modal */}
      {showAddModal && (
        <div style={styles.modalOverlay} onClick={() => setShowAddModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Add New Employee</h2>
              <button style={styles.closeBtn} onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddEmployee}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  style={styles.input}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  placeholder="Set initial password"
                  style={styles.input}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Phone</label>
                <input
                  type="tel"
                  style={styles.input}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Role</label>
                <select
                  style={styles.input}
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  required
                >
                  <option value="">Select Role</option>
                  {roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Salary (₹)</label>
                <input
                  type="number"
                  style={styles.input}
                  value={formData.salary}
                  onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                  required
                  min="0"
                />
              </div>
              <div style={styles.modalActions}>
                <button type="button" style={styles.cancelBtn} onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  Add Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Employee Modal */}
      {showEditModal && (
        <div style={styles.modalOverlay} onClick={() => setShowEditModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Edit Employee</h2>
              <button style={styles.closeBtn} onClick={() => setShowEditModal(false)}>×</button>
            </div>
            <form onSubmit={handleEditEmployee}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  style={styles.input}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Phone</label>
                <input
                  type="tel"
                  style={styles.input}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Role</label>
                <select
                  style={styles.input}
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  required
                >
                  <option value="">Select Role</option>
                  {roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Salary (₹)</label>
                <input
                  type="number"
                  style={styles.input}
                  value={formData.salary}
                  onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                  required
                  min="0"
                />
              </div>
              <div style={styles.modalActions}>
                <button type="button" style={styles.cancelBtn} onClick={() => setShowEditModal(false)}>
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div style={styles.modalOverlay} onClick={() => setShowDeleteModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Delete Employee</h2>
              <button style={styles.closeBtn} onClick={() => setShowDeleteModal(false)}>×</button>
            </div>
            <p style={styles.deleteText}>
              Are you sure you want to delete <strong>{selectedEmployee?.name}</strong>? This action cannot be undone.
            </p>
            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowDeleteModal(false)}>
                Cancel
              </button>
              <button style={styles.confirmDeleteBtn} onClick={handleDeleteEmployee}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagement;
