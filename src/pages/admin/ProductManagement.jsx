import React, { useState } from 'react';

const ProductManagement = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Organic Rice', category: 'Grains', price: 1200, stock: 50, status: 'active' },
    { id: 2, name: 'Green Tea', category: 'Beverages', price: 150, stock: 100, status: 'active' },
    { id: 3, name: 'Whole Wheat Bread', category: 'Bakery', price: 80, stock: 5, status: 'active' },
    { id: 4, name: 'Almond Milk', category: 'Dairy', price: 200, stock: 25, status: 'active' },
    { id: 5, name: 'Olive Oil', category: 'Oils', price: 450, stock: 0, status: 'inactive' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    status: 'active',
  });

  const categories = ['Grains', 'Beverages', 'Bakery', 'Dairy', 'Oils', 'Snacks', 'Spices'];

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
    addBtn: {
      backgroundColor: colors.success,
      color: colors.white,
      border: 'none',
      padding: '12px 24px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      boxShadow: '0 2px 5px rgba(76, 175, 80, 0.3)',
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
    productCell: {
      display: 'flex',
      alignItems: 'center',
    },
    statusBadge: (status) => ({
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
      backgroundColor: status === 'active' ? '#E8F5E9' : '#FFEBEE',
      color: status === 'active' ? colors.success : colors.danger,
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
    editBtn: {
      backgroundColor: '#E3F2FD',
      color: colors.info,
    },
    deleteBtn: {
      backgroundColor: '#FFEBEE',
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

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === '' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = (e) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now(),
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
    };
    setProducts([...products, newProduct]);
    setShowAddModal(false);
    setFormData({ name: '', category: '', price: '', stock: '', status: 'active' });
  };

  const handleEditProduct = (e) => {
    e.preventDefault();
    const updatedProducts = products.map(p =>
      p.id === selectedProduct.id
        ? { ...p, ...formData, price: parseFloat(formData.price), stock: parseInt(formData.stock) }
        : p
    );
    setProducts(updatedProducts);
    setShowEditModal(false);
    setSelectedProduct(null);
    setFormData({ name: '', category: '', price: '', stock: '', status: 'active' });
  };

  const handleDeleteProduct = () => {
    const filtered = products.filter(p => p.id !== selectedProduct.id);
    setProducts(filtered);
    setShowDeleteModal(false);
    setSelectedProduct(null);
  };

  const openEditModal = (product) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      stock: product.stock.toString(),
      status: product.status,
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  };

  const styles = getStyles();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Product Management</h1>
        <button style={styles.addBtn} onClick={() => setShowAddModal(true)}>
          <span>+</span> Add Product
        </button>
      </div>

      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search products..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          style={styles.select}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Product Name</th>
            <th style={styles.th}>Category</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Stock</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map(product => (
            <tr key={product.id}>
              <td style={styles.td}>{product.name}</td>
              <td style={styles.td}>{product.category}</td>
              <td style={styles.td}>₹{product.price}</td>
              <td style={styles.td}>{product.stock}</td>
              <td style={styles.td}>
                <span style={styles.statusBadge(product.status)}>
                  {product.status}
                </span>
              </td>
              <td style={styles.td}>
                <button
                  style={{ ...styles.actionBtn, ...styles.editBtn }}
                  onClick={() => openEditModal(product)}
                >
                  Edit
                </button>
                <button
                  style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                  onClick={() => openDeleteModal(product)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredProducts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: colors.textLight }}>
          No products found
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div style={styles.modalOverlay} onClick={() => setShowAddModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Add New Product</h2>
              <button style={styles.closeBtn} onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddProduct}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Product Name</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Category</label>
                <select
                  style={styles.input}
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Price (₹)</label>
                <input
                  type="number"
                  style={styles.input}
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                  min="0"
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Stock Quantity</label>
                <input
                  type="number"
                  style={styles.input}
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  required
                  min="0"
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Status</label>
                <select
                  style={styles.input}
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div style={styles.modalActions}>
                <button type="button" style={styles.cancelBtn} onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {showEditModal && (
        <div style={styles.modalOverlay} onClick={() => setShowEditModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Edit Product</h2>
              <button style={styles.closeBtn} onClick={() => setShowEditModal(false)}>×</button>
            </div>
            <form onSubmit={handleEditProduct}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Product Name</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Category</label>
                <select
                  style={styles.input}
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Price (₹)</label>
                <input
                  type="number"
                  style={styles.input}
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                  min="0"
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Stock Quantity</label>
                <input
                  type="number"
                  style={styles.input}
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  required
                  min="0"
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Status</label>
                <select
                  style={styles.input}
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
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
              <h2 style={styles.modalTitle}>Delete Product</h2>
              <button style={styles.closeBtn} onClick={() => setShowDeleteModal(false)}>×</button>
            </div>
            <p style={styles.deleteText}>
              Are you sure you want to delete <strong>{selectedProduct?.name}</strong>? This action cannot be undone.
            </p>
            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowDeleteModal(false)}>
                Cancel
              </button>
              <button style={styles.confirmDeleteBtn} onClick={handleDeleteProduct}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;
