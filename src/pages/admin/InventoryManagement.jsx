import React, { useState } from 'react';

const InventoryManagement = () => {
  const [inventory, setInventory] = useState([
    { id: 1, product: 'Organic Rice', sku: 'PRD-001', availableStock: 50, lowStockWarning: 10, supplier: 'ABC Suppliers', lastUpdated: '2024-01-15', price: 1200 },
    { id: 2, product: 'Green Tea', sku: 'PRD-002', availableStock: 100, lowStockWarning: 15, supplier: 'XYZ Traders', lastUpdated: '2024-01-16', price: 150 },
    { id: 3, product: 'Whole Wheat Bread', sku: 'PRD-003', availableStock: 5, lowStockWarning: 10, supplier: 'Fresh Bakery', lastUpdated: '2024-01-17', price: 80 },
    { id: 4, product: 'Almond Milk', sku: 'PRD-004', availableStock: 25, lowStockWarning: 20, supplier: 'Dairy World', lastUpdated: '2024-01-17', price: 200 },
    { id: 5, product: 'Olive Oil', sku: 'PRD-005', availableStock: 0, lowStockWarning: 5, supplier: 'Premium Imports', lastUpdated: '2024-01-18', price: 450 },
    { id: 6, product: 'Brown Sugar', sku: 'PRD-006', availableStock: 8, lowStockWarning: 10, supplier: 'Sugar Co', lastUpdated: '2024-01-18', price: 150 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [newStock, setNewStock] = useState('');

  const colors = {
    primary: '#4CAF50',
    white: '#FFFFFF',
    text: '#333333',
    textLight: '#666666',
    border: '#E0E0E0',
    danger: '#F44336',
    dangerBg: '#FFEBEE',
    warning: '#FF9800',
    warningBg: '#FFF3E0',
    success: '#4CAF50',
    successBg: '#E8F5E9',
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
    td: (isLowStock, isOutOfStock) => ({
      padding: '15px',
      borderBottom: `1px solid ${colors.border}`,
      fontSize: '14px',
      color: colors.text,
      backgroundColor: isOutOfStock ? colors.dangerBg : isLowStock ? colors.warningBg : colors.white,
    }),
    lowStockBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '600',
      backgroundColor: colors.dangerBg,
      color: colors.danger,
      marginLeft: '8px',
    },
    outOfStockBadge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '600',
      backgroundColor: colors.dangerBg,
      color: colors.danger,
      marginLeft: '8px',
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
    updateBtn: {
      backgroundColor: '#E3F2FD',
      color: '#2196F3',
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
      maxWidth: '450px',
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
    itemInfo: {
      padding: '15px',
      backgroundColor: '#F5F5F5',
      borderRadius: '8px',
      marginBottom: '20px',
    },
    itemName: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: '8px',
    },
    itemDetail: {
      fontSize: '14px',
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
  });

  const filteredInventory = inventory.filter(item => 
    item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isLowStock = (item) => item.availableStock <= item.lowStockWarning && item.availableStock > 0;
  const isOutOfStock = (item) => item.availableStock === 0;

  const openUpdateModal = (item) => {
    setSelectedItem(item);
    setNewStock(item.availableStock.toString());
    setShowUpdateModal(true);
  };

  const handleStockUpdate = () => {
    const updatedInventory = inventory.map(item => 
      item.id === selectedItem.id 
        ? { ...item, availableStock: parseInt(newStock), lastUpdated: new Date().toISOString().split('T')[0] }
        : item
    );
    setInventory(updatedInventory);
    setShowUpdateModal(false);
    setSelectedItem(null);
    setNewStock('');
  };

  const styles = getStyles();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Inventory Management</h1>
      </div>

      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search by product or SKU..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Product</th>
            <th style={styles.th}>SKU</th>
            <th style={styles.th}>Available Stock</th>
            <th style={styles.th}>Low Stock Warning</th>
            <th style={styles.th}>Supplier</th>
            <th style={styles.th}>Last Updated</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredInventory.map(item => (
            <tr key={item.id}>
              <td style={styles.td(isLowStock(item), isOutOfStock(item))}>
                {item.product}
                {isOutOfStock(item) && (
                  <span style={styles.outOfStockBadge}>Out of Stock</span>
                )}
                {isLowStock(item) && !isOutOfStock(item) && (
                  <span style={styles.lowStockBadge}>Low Stock</span>
                )}
              </td>
              <td style={styles.td(isLowStock(item), isOutOfStock(item))}>{item.sku}</td>
              <td style={styles.td(isLowStock(item), isOutOfStock(item))}>
                <strong>{item.availableStock}</strong>
              </td>
              <td style={styles.td(isLowStock(item), isOutOfStock(item))}>{item.lowStockWarning}</td>
              <td style={styles.td(isLowStock(item), isOutOfStock(item))}>{item.supplier}</td>
              <td style={styles.td(isLowStock(item), isOutOfStock(item))}>{item.lastUpdated}</td>
              <td style={styles.td(isLowStock(item), isOutOfStock(item))}>
                <button 
                  style={{...styles.actionBtn, ...styles.updateBtn}}
                  onClick={() => openUpdateModal(item)}
                >
                  Update Stock
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredInventory.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: colors.textLight }}>
          No inventory items found
        </div>
      )}

      {/* Update Stock Modal */}
      {showUpdateModal && selectedItem && (
        <div style={styles.modalOverlay} onClick={() => setShowUpdateModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Update Stock</h2>
              <button style={styles.closeBtn} onClick={() => setShowUpdateModal(false)}>×</button>
            </div>

            <div style={styles.itemInfo}>
              <div style={styles.itemName}>{selectedItem.product}</div>
              <div style={styles.itemDetail}>SKU: {selectedItem.sku} | Price: ₹{selectedItem.price}</div>
              <div style={styles.itemDetail}>Current Stock: {selectedItem.availableStock}</div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleStockUpdate(); }}>
              <div style={styles.formGroup}>
                <label style={styles.label}>New Stock Quantity</label>
                <input
                  type="number"
                  style={styles.input}
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  required
                  min="0"
                />
              </div>
              <div style={styles.modalActions}>
                <button type="button" style={styles.cancelBtn} onClick={() => setShowUpdateModal(false)}>
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  Update Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;
