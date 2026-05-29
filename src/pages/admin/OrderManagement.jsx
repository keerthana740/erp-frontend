import React, { useState } from 'react';

const OrderManagement = () => {
  const [orders, setOrders] = useState([
    { id: 'ORD-001', customer: 'John Doe', email: 'john@example.com', date: '2024-01-15', amount: 1250, paymentStatus: 'paid', status: 'delivered', items: [{ name: 'Organic Rice', qty: 2, price: 1200 }, { name: 'Green Tea', qty: 1, price: 150 }] },
    { id: 'ORD-002', customer: 'Jane Smith', email: 'jane@example.com', date: '2024-01-16', amount: 890, paymentStatus: 'paid', status: 'shipped', items: [{ name: 'Whole Wheat Bread', qty: 5, price: 80 }, { name: 'Almond Milk', qty: 2, price: 200 }] },
    { id: 'ORD-003', customer: 'Mike Johnson', email: 'mike@example.com', date: '2024-01-17', amount: 2100, paymentStatus: 'pending', status: 'pending', items: [{ name: 'Olive Oil', qty: 3, price: 450 }, { name: 'Green Tea', qty: 4, price: 150 }] },
    { id: 'ORD-004', customer: 'Sarah Williams', email: 'sarah@example.com', date: '2024-01-17', amount: 450, paymentStatus: 'paid', status: 'cancelled', items: [{ name: 'Brown Sugar', qty: 3, price: 150 }] },
    { id: 'ORD-005', customer: 'Tom Brown', email: 'tom@example.com', date: '2024-01-18', amount: 3200, paymentStatus: 'paid', status: 'delivered', items: [{ name: 'Organic Rice', qty: 2, price: 1200 }, { name: 'Almond Milk', qty: 4, price: 200 }] },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');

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
    statusBadge: (status) => {
      const statusConfig = {
        pending: { bg: '#FFF3E0', color: '#FF9800' },
        shipped: { bg: '#E3F2FD', color: '#2196F3' },
        delivered: { bg: '#E8F5E9', color: '#4CAF50' },
        cancelled: { bg: '#FFEBEE', color: '#F44336' },
      };
      const config = statusConfig[status] || statusConfig.pending;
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
    paymentBadge: (status) => {
      const statusConfig = {
        paid: { bg: '#E8F5E9', color: '#4CAF50' },
        pending: { bg: '#FFF3E0', color: '#FF9800' },
        failed: { bg: '#FFEBEE', color: '#F44336' },
        refunded: { bg: '#E3F2FD', color: '#2196F3' },
      };
      const config = statusConfig[status] || statusConfig.pending;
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
    viewBtn: {
      backgroundColor: '#E3F2FD',
      color: colors.info,
    },
    updateBtn: {
      backgroundColor: '#E8F5E9',
      color: colors.success,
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
      maxWidth: '600px',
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
    },
    itemsTable: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '15px',
    },
    itemsTh: {
      padding: '10px',
      textAlign: 'left',
      fontWeight: '600',
      color: colors.textLight,
      fontSize: '13px',
      borderBottom: `1px solid ${colors.border}`,
      backgroundColor: '#F5F5F5',
    },
    itemsTd: {
      padding: '10px',
      fontSize: '14px',
      color: colors.text,
      borderBottom: `1px solid ${colors.border}`,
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
  });

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === '' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openDetailsModal = (order) => {
    setSelectedOrder(order);
    setShowDetailsModal(true);
  };

  const openStatusModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setShowStatusModal(true);
  };

  const handleStatusUpdate = () => {
    const updatedOrders = orders.map(o => 
      o.id === selectedOrder.id ? { ...o, status: newStatus } : o
    );
    setOrders(updatedOrders);
    setShowStatusModal(false);
    setSelectedOrder(null);
    setNewStatus('');
  };

  const styles = getStyles();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Order Management</h1>
      </div>

      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search orders..."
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
          <option value="pending">Pending</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Order ID</th>
            <th style={styles.th}>Customer</th>
            <th style={styles.th}>Date</th>
            <th style={styles.th}>Amount</th>
            <th style={styles.th}>Payment Status</th>
            <th style={styles.th}>Order Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map(order => (
            <tr key={order.id}>
              <td style={styles.td}><strong>{order.id}</strong></td>
              <td style={styles.td}>
                <div>{order.customer}</div>
                <div style={{ fontSize: '12px', color: colors.textLight }}>{order.email}</div>
              </td>
              <td style={styles.td}>{order.date}</td>
              <td style={styles.td}><strong>₹{order.amount}</strong></td>
              <td style={styles.td}>
                <span style={styles.paymentBadge(order.paymentStatus)}>
                  {order.paymentStatus}
                </span>
              </td>
              <td style={styles.td}>
                <span style={styles.statusBadge(order.status)}>
                  {order.status}
                </span>
              </td>
              <td style={styles.td}>
                <button 
                  style={{...styles.actionBtn, ...styles.viewBtn}}
                  onClick={() => openDetailsModal(order)}
                >
                  View
                </button>
                <button 
                  style={{...styles.actionBtn, ...styles.updateBtn}}
                  onClick={() => openStatusModal(order)}
                >
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredOrders.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: colors.textLight }}>
          No orders found
        </div>
      )}

      {/* Order Details Modal */}
      {showDetailsModal && selectedOrder && (
        <div style={styles.modalOverlay} onClick={() => setShowDetailsModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Order Details - {selectedOrder.id}</h2>
              <button style={styles.closeBtn} onClick={() => setShowDetailsModal(false)}>×</button>
            </div>
            
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Customer Name</span>
              <span style={styles.detailValue}>{selectedOrder.customer}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Email</span>
              <span style={styles.detailValue}>{selectedOrder.email}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Order Date</span>
              <span style={styles.detailValue}>{selectedOrder.date}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Payment Status</span>
              <span style={styles.paymentBadge(selectedOrder.paymentStatus)}>{selectedOrder.paymentStatus}</span>
            </div>
            <div style={styles.detailRow}>
              <span style={styles.detailLabel}>Order Status</span>
              <span style={styles.statusBadge(selectedOrder.status)}>{selectedOrder.status}</span>
            </div>

            <h3 style={{ marginTop: '20px', marginBottom: '10px', fontSize: '16px', color: colors.text }}>Order Items</h3>
            <table style={styles.itemsTable}>
              <thead>
                <tr>
                  <th style={styles.itemsTh}>Item</th>
                  <th style={styles.itemsTh}>Qty</th>
                  <th style={styles.itemsTh}>Price</th>
                  <th style={styles.itemsTh}>Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedOrder.items.map((item, idx) => (
                  <tr key={idx}>
                    <td style={styles.itemsTd}>{item.name}</td>
                    <td style={styles.itemsTd}>{item.qty}</td>
                    <td style={styles.itemsTd}>₹{item.price}</td>
                    <td style={styles.itemsTd}>₹{item.qty * item.price}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3" style={{ ...styles.itemsTd, fontWeight: 'bold', textAlign: 'right' }}>Total Amount</td>
                  <td style={{ ...styles.itemsTd, fontWeight: 'bold', color: colors.success }}>₹{selectedOrder.amount}</td>
                </tr>
              </tfoot>
            </table>

            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowDetailsModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Status Modal */}
      {showStatusModal && selectedOrder && (
        <div style={styles.modalOverlay} onClick={() => setShowStatusModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Update Order Status</h2>
              <button style={styles.closeBtn} onClick={() => setShowStatusModal(false)}>×</button>
            </div>
            
            <p style={{ marginBottom: '20px', color: colors.text }}>
              Update status for order <strong>{selectedOrder.id}</strong> ({selectedOrder.customer})
            </p>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: colors.text }}>
                New Status
              </label>
              <select
                style={{
                  width: '100%',
                  padding: '10px 15px',
                  border: `1px solid ${colors.border}`,
                  borderRadius: '8px',
                  fontSize: '14px',
                  outline: 'none',
                }}
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowStatusModal(false)}>
                Cancel
              </button>
              <button style={styles.submitBtn} onClick={handleStatusUpdate}>
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
