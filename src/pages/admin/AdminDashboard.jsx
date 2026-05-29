import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Package,
  UserPlus,
  BarChart3,
  TrendingUp,
  Users,
  Boxes,
  IndianRupee,
  ArrowUpRight,
  ShoppingBag,
  Calendar
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalSales: 125000,
    totalOrders: 156,
    totalCustomers: 89,
    totalProducts: 45,
    salesGrowth: 12.5,
    ordersGrowth: 8.2,
    customersGrowth: 15.3,
    productsGrowth: 5.0,
  });

  const [recentOrders, setRecentOrders] = useState([
    { id: 'ORD-001', customer: 'John Doe', amount: 1250, status: 'delivered', date: '2024-01-18' },
    { id: 'ORD-002', customer: 'Jane Smith', amount: 890, status: 'shipped', date: '2024-01-18' },
    { id: 'ORD-003', customer: 'Mike Johnson', amount: 2100, status: 'pending', date: '2024-01-17' },
    { id: 'ORD-004', customer: 'Sarah Williams', amount: 450, status: 'cancelled', date: '2024-01-17' },
    { id: 'ORD-005', customer: 'Tom Brown', amount: 3200, status: 'delivered', date: '2024-01-16' },
  ]);

  const [lowStockProducts, setLowStockProducts] = useState([
    { id: 1, name: 'Olive Oil', stock: 0, minStock: 15 },
    { id: 2, name: 'Brown Sugar', stock: 8, minStock: 20 },
    { id: 3, name: 'Whole Wheat Bread', stock: 5, minStock: 25 },
    { id: 4, name: 'Almond Milk', stock: 25, minStock: 30 },
  ]);

  const salesData = [
    { month: 'Jan', sales: 35000, orders: 45 },
    { month: 'Feb', sales: 42000, orders: 52 },
    { month: 'Mar', sales: 38000, orders: 48 },
    { month: 'Apr', sales: 55000, orders: 70 },
    { month: 'May', sales: 48000, orders: 61 },
    { month: 'Jun', sales: 72000, orders: 88 },
    { month: 'Jul', sales: 85000, orders: 102 },
  ];

  const categoryData = [
    { name: 'Grocery', value: 45, color: '#4CAF50' },
    { name: 'Dairy', value: 25, color: '#2196F3' },
    { name: 'Bakery', value: 20, color: '#FF9800' },
    { name: 'Drinks', value: 10, color: '#F44336' },
  ];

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
    welcomeSection: {
      marginBottom: '30px',
    },
    welcomeTitle: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: '8px',
    },
    welcomeSubtitle: {
      fontSize: '16px',
      color: colors.textLight,
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '30px',
    },
    statCard: {
      backgroundColor: colors.white,
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      cursor: 'pointer',
    },
    statIcon: {
      width: '60px',
      height: '60px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '28px',
    },
    statInfo: {
      flex: 1,
    },
    statValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: '4px',
    },
    statLabel: {
      fontSize: '14px',
      color: colors.textLight,
      marginBottom: '8px',
    },
    statGrowth: {
      fontSize: '13px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    positiveGrowth: {
      color: colors.success,
    },
    negativeGrowth: {
      color: colors.danger,
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '20px',
      marginBottom: '30px',
    },
    chartSection: {
      backgroundColor: colors.white,
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      marginBottom: '30px',
    },
    chartHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
    },
    chartTitleGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
    },
    chartTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: colors.text,
    },
    chartSubtitle: {
      fontSize: '14px',
      color: colors.textLight,
    },
    chartActions: {
      display: 'flex',
      gap: '12px',
    },
    chartActionBtn: {
      padding: '8px 16px',
      borderRadius: '8px',
      border: `1px solid ${colors.border}`,
      backgroundColor: colors.white,
      fontSize: '13px',
      fontWeight: '500',
      color: colors.textLight,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    activeChartAction: {
      backgroundColor: colors.successBg,
      borderColor: colors.success,
      color: colors.success,
    },
    tooltip: {
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      border: 'none',
      borderRadius: '8px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      padding: '12px',
    },
    card: {
      backgroundColor: colors.white,
      borderRadius: '16px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      overflow: 'hidden',
    },
    cardHeader: {
      padding: '20px 24px',
      borderBottom: `1px solid ${colors.border}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    cardTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: colors.text,
    },
    cardLink: {
      fontSize: '14px',
      color: colors.primary,
      textDecoration: 'none',
      fontWeight: '500',
    },
    cardBody: {
      padding: '0',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
    },
    th: {
      padding: '12px 24px',
      textAlign: 'left',
      fontWeight: '600',
      color: colors.textLight,
      fontSize: '13px',
      borderBottom: `1px solid ${colors.border}`,
      backgroundColor: '#FAFAFA',
    },
    td: {
      padding: '16px 24px',
      fontSize: '14px',
      color: colors.text,
      borderBottom: `1px solid ${colors.border}`,
    },
    orderId: {
      fontWeight: '600',
      color: colors.primary,
    },
    statusBadge: (status) => {
      const statusConfig = {
        pending: { bg: colors.warningBg, color: colors.warning },
        shipped: { bg: colors.infoBg, color: colors.info },
        delivered: { bg: colors.successBg, color: colors.success },
        cancelled: { bg: colors.dangerBg, color: colors.danger },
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
    lowStockItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 24px',
      borderBottom: `1px solid ${colors.border}`,
    },
    productName: {
      fontSize: '14px',
      fontWeight: '500',
      color: colors.text,
    },
    stockInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    stockBadge: (stock, minStock) => ({
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
      backgroundColor: stock === 0 ? colors.dangerBg : stock <= minStock ? colors.warningBg : colors.successBg,
      color: stock === 0 ? colors.danger : stock <= minStock ? colors.warning : colors.success,
    }),
    quickActions: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '15px',
      padding: '24px',
    },
    actionBtn: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      borderRadius: '12px',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      textDecoration: 'none',
      gap: '10px',
    },
    actionIcon: {
      fontSize: '24px',
    },
    actionLabel: {
      fontSize: '14px',
      fontWeight: '600',
    },
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const styles = getStyles();

  return (
    <div style={styles.container}>
      {/* Welcome Section */}
      <div style={styles.welcomeSection}>
        <h1 style={styles.welcomeTitle}>Welcome to Admin Dashboard</h1>
        <p style={styles.welcomeSubtitle}>Here's what's happening with your business today.</p>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: colors.successBg, color: colors.success }}>
            <IndianRupee size={28} />
          </div>
          <div style={styles.statInfo}>
            <div style={styles.statValue}>{formatCurrency(stats.totalSales)}</div>
            <div style={styles.statLabel}>Total Sales</div>
            <div style={{ ...styles.statGrowth, ...styles.positiveGrowth }}>
              <ArrowUpRight size={14} /> {stats.salesGrowth}% from last month
            </div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: colors.infoBg, color: colors.info }}>
            <ShoppingBag size={28} />
          </div>
          <div style={styles.statInfo}>
            <div style={styles.statValue}>{stats.totalOrders}</div>
            <div style={styles.statLabel}>Total Orders</div>
            <div style={{ ...styles.statGrowth, ...styles.positiveGrowth }}>
              <ArrowUpRight size={14} /> {stats.ordersGrowth}% from last month
            </div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: colors.warningBg, color: colors.warning }}>
            <Users size={28} />
          </div>
          <div style={styles.statInfo}>
            <div style={styles.statValue}>{stats.totalCustomers}</div>
            <div style={styles.statLabel}>Total Customers</div>
            <div style={{ ...styles.statGrowth, ...styles.positiveGrowth }}>
              <ArrowUpRight size={14} /> {stats.customersGrowth}% from last month
            </div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIcon, backgroundColor: colors.dangerBg, color: colors.danger }}>
            <Boxes size={28} />
          </div>
          <div style={styles.statInfo}>
            <div style={styles.statValue}>{stats.totalProducts}</div>
            <div style={styles.statLabel}>Total Products</div>
            <div style={{ ...styles.statGrowth, ...styles.positiveGrowth }}>
              <ArrowUpRight size={14} /> {stats.productsGrowth}% from last month
            </div>
          </div>
        </div>
      </div>

      {/* Sales Overview Chart */}
      <div style={styles.chartSection}>
        <div style={styles.chartHeader}>
          <div style={styles.chartTitleGroup}>
            <span style={styles.chartTitle}>Sales Overview</span>
            <span style={styles.chartSubtitle}>Monthly sales performance for {new Date().getFullYear()}</span>
          </div>
          <div style={styles.chartActions}>
            <button style={{ ...styles.chartActionBtn, ...styles.activeChartAction }}>
              <Calendar size={16} /> Monthly
            </button>
            <button style={styles.chartActionBtn}>
              Weekly
            </button>
          </div>
        </div>
        <div style={{ height: '350px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors.success} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={colors.success} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colors.border} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: colors.textLight, fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: colors.textLight, fontSize: 12 }}
                tickFormatter={(value) => `₹${value / 1000}k`}
              />
              <Tooltip
                contentStyle={styles.tooltip}
                formatter={(value) => [formatCurrency(value), 'Sales']}
                cursor={{ stroke: colors.success, strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="sales"
                stroke={colors.success}
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorSales)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Content Grid */}
      <div style={styles.contentGrid}>
        {/* Recent Orders */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardTitle}>Recent Orders</span>
            <Link to="/admin/orders" style={styles.cardLink}>View All →</Link>
          </div>
          <div style={styles.cardBody}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Order ID</th>
                  <th style={styles.th}>Customer</th>
                  <th style={styles.th}>Amount</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td style={styles.td}>
                      <span style={styles.orderId}>{order.id}</span>
                    </td>
                    <td style={styles.td}>{order.customer}</td>
                    <td style={styles.td}>{formatCurrency(order.amount)}</td>
                    <td style={styles.td}>
                      <span style={styles.statusBadge(order.status)}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardTitle}>Low Stock Alerts</span>
            <Link to="/admin/inventory" style={styles.cardLink}>View All →</Link>
          </div>
          <div style={styles.cardBody}>
            {lowStockProducts.map((product) => (
              <div key={product.id} style={styles.lowStockItem}>
                <span style={styles.productName}>{product.name}</span>
                <div style={styles.stockInfo}>
                  <span style={{ fontSize: '14px', color: colors.textLight }}>
                    {product.stock} / {product.minStock}
                  </span>
                  <span style={styles.stockBadge(product.stock, product.minStock)}>
                    {product.stock === 0 ? 'Out of Stock' : 'Low Stock'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ ...styles.card, marginTop: '20px' }}>
        <div style={styles.cardHeader}>
          <span style={styles.cardTitle}>Quick Actions</span>
        </div>
        <div style={styles.quickActions}>
          <Link to="/admin/products" style={{ ...styles.actionBtn, backgroundColor: colors.successBg, color: colors.success }}>
            <PlusCircle size={28} />
            <span style={{ ...styles.actionLabel, color: colors.success }}>Add Product</span>
          </Link>
          <Link to="/admin/orders" style={{ ...styles.actionBtn, backgroundColor: colors.infoBg, color: colors.info }}>
            <Package size={28} />
            <span style={{ ...styles.actionLabel, color: colors.info }}>View Orders</span>
          </Link>
          <Link to="/admin/customers" style={{ ...styles.actionBtn, backgroundColor: colors.warningBg, color: colors.warning }}>
            <UserPlus size={28} />
            <span style={{ ...styles.actionLabel, color: colors.warning }}>Add Customer</span>
          </Link>
          <Link to="/admin/reports" style={{ ...styles.actionBtn, backgroundColor: colors.dangerBg, color: colors.danger }}>
            <BarChart3 size={28} />
            <span style={{ ...styles.actionLabel, color: colors.danger }}>Generate Report</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
