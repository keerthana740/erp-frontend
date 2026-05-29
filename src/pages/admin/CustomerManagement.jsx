import React, { useState } from 'react';

const CustomerManagement = () => {
  const [customers, setCustomers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', totalOrders: 15, totalSpent: 25000, status: 'active', address: '123 Main St, Mumbai', joinDate: '2023-06-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+91 9876543211', totalOrders: 8, totalSpent: 12000, status: 'active', address: '456 Oak Ave, Delhi', joinDate: '2023-08-20' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+91 9876543212', totalOrders: 3, totalSpent: 3500, status: 'inactive', address: '789 Pine Rd, Bangalore', joinDate: '2023-10-05' },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', phone: '+91 9876543213', totalOrders: 22, totalSpent: 45000, status: 'active', address: '321 Elm St, Chennai', joinDate: '2023-04-12' },
    { id: 5, name: 'Tom Brown', email: 'tom@example.com', phone: '+91 9876543214', totalOrders: 12, totalSpent: 18000, status: 'active', address: '654 Maple Ln, Hyderabad', joinDate: '2023-07-28' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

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
    select: {
      padding: '10px 15px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      minWidth: '150px',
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
    statusBadge: (status) => ({
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
      backgroundColor: status === 'active' ? '#E8F5E9' : '#FFEBEE',
      color: status === 'active' ? colors.success : colors.danger,
      textTransform: 'capitalize',
    }),
    actionBtn: {
      padding: '6px 12px',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '12px',
      marginRight: '5px',
      transition: 'all 0.2s ease',
    },
    viewBtn: {
      backgroundColor: '#E3F2FD',
      color: colors.info,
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
    detailRow: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: `1px solid ${colors.border}`,
    },
    detailLabel: {
      fontWeight: '600',
      color: colors.textLight,
      fontSize: '14px',
    },
    detailValue: {
      color: colors.text,
      fontSize: '14px',
      textAlign: 'right',
    },
    customerHeader: {
      padding: '20px',
      backgroundColor: '#F5F5F5',
      borderRadius: '12px',
      marginBottom: '20px',
    },
    customerName: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: colors.text,
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '15px',
      marginTop: '20px',
    },
    statCard: {
      padding: '15px',
      backgroundColor: '#F9F9F9',
      borderRadius: '8px',
      textAlign: 'center',
    },
    statValue: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: colors.primary,
    },
    statLabel: {
      fontSize: '12px',
      color: colors.textLight,
      marginTop: '4px',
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
  });

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === '' || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openDetailsModal = (customer) => {
    setSelectedCustomer(customer);
    setShowDetailsModal(true);
  };

  const styles = getStyles();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Customer Management</h1>
      </div>

      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search customers..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          style={styles.select}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Phone</th>
            <th style={styles.th}>Total Orders</th>
            <th style={styles.th}>Total Spent</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCustomers.map(customer => (
            <tr key={customer.id}>
              <td style={styles.td}><strong>{customer.name}</strong></td>
              <td style={styles.td}>{customer.email}</td>
              <td style={styles.td}>{customer.phone}</td>
              <td style={styles.td}>{customer.totalOrders}</td>
              <td style={styles.td}><strong>₹{customer.totalSpent.toLocaleString()}</strong></td>
              <td style={styles.td}>
                <span style={styles.statusBadge(customer.status)}>
                  {customer.status}
                </span>
              </td>
              <td style={styles.td}>
                <button
                  style={{ ...styles.actionBtn, ...styles.viewBtn }}
                  onClick={() => openDetailsModal(customer)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredCustomers.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: colors.textLight }}>
          No customers found
        </div>
      )}

      {/* Customer Details Modal */}
      {showDetailsModal && selectedCustomer && (
        <div style={styles.modalOverlay} onClick={() => setShowDetailsModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Customer Details</h2>
              <button style={styles.closeBtn} onClick={() => setShowDetailsModal(false)}>×</button>
            </div>

            <div style={styles.customerHeader}>
              <div>
                <div style={styles.customerName}>{selectedCustomer.name}</div>
                <span style={styles.statusBadge(selectedCustomer.status)}>
                  {selectedCustomer.status}
                </span>
              </div>
            </div>

            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Email</span>
              <span style={styles.detailValue}>{selectedCustomer.email}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Phone</span>
              <span style={styles.detailValue}>{selectedCustomer.phone}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Address</span>
              <span style={styles.detailValue}>{selectedCustomer.address}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Member Since</span>
              <span style={styles.detailValue}>{selectedCustomer.joinDate}</span>
            </div>

            <div style={styles.statsGrid}>
              <div style={styles.statCard}>
                <div style={styles.statValue}>{selectedCustomer.totalOrders}</div>
                <div style={styles.statLabel}>Total Orders</div>
              </div>
              <div style={styles.statCard}>
                <div style={{ ...styles.statValue, color: colors.success }}>₹{selectedCustomer.totalSpent.toLocaleString()}</div>
                <div style={styles.statLabel}>Total Spent</div>
              </div>
            </div>

            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowDetailsModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManagement;
