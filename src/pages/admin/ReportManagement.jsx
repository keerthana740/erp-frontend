import React, { useState } from 'react';
import {
  FileText,
  FileSpreadsheet,
  TrendingUp,
  DollarSign,
  Trophy,
  AlertTriangle,
  CheckCircle,
  Download,
  Calendar,
  Filter,
  BarChart3,
  ArrowRight
} from 'lucide-react';

const ReportManagement = () => {
  const [dateRange, setDateRange] = useState({ start: '2024-01-01', end: '2024-01-31' });
  const [categoryFilter, setCategoryFilter] = useState('');
  const [exportMessage, setExportMessage] = useState('');

  const [reports] = useState({
    dailySales: [
      { date: '2024-01-15', sales: 12500, orders: 45 },
      { date: '2024-01-16', sales: 15200, orders: 52 },
      { date: '2024-01-17', sales: 11800, orders: 38 },
      { date: '2024-01-18', sales: 18900, orders: 65 },
    ],
    monthlyRevenue: [
      { month: 'October', revenue: 350000 },
      { month: 'November', revenue: 420000 },
      { month: 'December', revenue: 520000 },
      { month: 'January', revenue: 380000 },
    ],
    bestSellingProducts: [
      { name: 'Organic Rice', sold: 150, revenue: 180000 },
      { name: 'Green Tea Boxes', sold: 280, revenue: 42000 },
      { name: 'Whole Wheat Bread', sold: 320, revenue: 25600 },
      { name: 'Almond Milk', sold: 180, revenue: 36000 },
    ],
    lowStockItems: [
      { product: 'Olive Oil', currentStock: 0, required: 15 },
      { product: 'Brown Sugar', currentStock: 8, required: 20 },
      { product: 'Whole Wheat Bread', currentStock: 5, required: 25 },
    ],
  });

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
    filtersContainer: {
      display: 'flex',
      gap: '15px',
      marginBottom: '30px',
      flexWrap: 'wrap',
      padding: '20px',
      backgroundColor: colors.white,
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    },
    filterGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '5px',
    },
    filterLabel: {
      fontSize: '12px',
      fontWeight: '600',
      color: colors.textLight,
    },
    dateInput: {
      padding: '10px 15px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      fontSize: '14px',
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
    exportBtn: {
      display: 'flex',
      gap: '10px',
      marginLeft: 'auto',
    },
    exportBtnStyle: {
      padding: '10px 20px',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    pdfBtn: {
      backgroundColor: colors.danger,
      color: colors.white,
    },
    excelBtn: {
      backgroundColor: colors.success,
      color: colors.white,
    },
    reportsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '20px',
    },
    reportCard: {
      backgroundColor: colors.white,
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    },
    reportHeader: {
      padding: '15px 20px',
      backgroundColor: '#F5F5F5',
      borderBottom: `1px solid ${colors.border}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    reportTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: colors.text,
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
    },
    th: {
      padding: '12px 15px',
      textAlign: 'left',
      fontWeight: '600',
      color: colors.textLight,
      fontSize: '13px',
      borderBottom: `1px solid ${colors.border}`,
    },
    td: {
      padding: '12px 15px',
      fontSize: '14px',
      color: colors.text,
      borderBottom: `1px solid ${colors.border}`,
    },
    lowStockRow: {
      backgroundColor: colors.dangerBg,
    },
    totalRow: {
      fontWeight: '600',
      backgroundColor: '#F5F5F5',
    },
    notification: {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '15px 20px',
      borderRadius: '8px',
      backgroundColor: colors.success,
      color: colors.white,
      fontWeight: '600',
      boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
      zIndex: 1000,
      animation: 'slideIn 0.3s ease',
    },
  });

  const exportToCSV = (data, filename) => {
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(fieldName => JSON.stringify(row[fieldName])).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportMessage({
      text: `${filename} exported successfully!`,
      type: 'success',
      icon: <CheckCircle size={18} />
    });
    setTimeout(() => setExportMessage(null), 3000);
  };

  const exportToPDF = (reportType) => {
    // Simulate PDF export with a simple print
    const printContent = `
      ${reportType} Report
      Date Range: ${dateRange.start} to ${dateRange.end}
      Generated: ${new Date().toLocaleString()}
      
      This is a simplified PDF export. In a production environment, 
      you would use libraries like jsPDF or react-pdf to generate proper PDF files.
    `;

    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${reportType} Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { color: #333; }
            pre { background: #f5f5f5; padding: 15px; border-radius: 5px; }
          </style>
        </head>
        <body>
          <h1>${reportType} Report</h1>
          <p><strong>Date Range:</strong> ${dateRange.start} to ${dateRange.end}</p>
          <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
          <pre>${printContent}</pre>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();

    setExportMessage({
      text: `PDF export initiated for ${reportType}!`,
      type: 'success',
      icon: <FileText size={18} />
    });
    setTimeout(() => setExportMessage(null), 3000);
  };

  const handleExportDailySales = () => {
    exportToCSV(reports.dailySales, 'daily_sales_report');
  };

  const handleExportMonthlyRevenue = () => {
    exportToCSV(reports.monthlyRevenue, 'monthly_revenue_report');
  };

  const handleExportBestSelling = () => {
    exportToCSV(reports.bestSellingProducts, 'best_selling_products');
  };

  const handleExportLowStock = () => {
    exportToCSV(reports.lowStockItems, 'low_stock_report');
  };

  const handleExportAllPDF = () => {
    exportToPDF('Complete Report');
  };

  const styles = getStyles();

  return (
    <div style={styles.container}>
      {exportMessage && (
        <div style={{ ...styles.notification, display: 'flex', alignItems: 'center', gap: '10px' }}>
          {exportMessage.icon}
          {exportMessage.text}
        </div>
      )}

      <div style={styles.header}>
        <h1 style={styles.title}>Reports Management</h1>
      </div>

      <div style={styles.filtersContainer}>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>
            <Calendar size={12} style={{ marginRight: '4px' }} /> Start Date
          </label>
          <input
            type="date"
            style={styles.dateInput}
            value={dateRange.start}
            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
          />
        </div>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>
            <Calendar size={12} style={{ marginRight: '4px' }} /> End Date
          </label>
          <input
            type="date"
            style={styles.dateInput}
            value={dateRange.end}
            onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
          />
        </div>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>
            <Filter size={12} style={{ marginRight: '4px' }} /> Category
          </label>
          <select
            style={styles.select}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="grains">Grains</option>
            <option value="beverages">Beverages</option>
            <option value="dairy">Dairy</option>
          </select>
        </div>
        <div style={styles.exportBtn}>
          <button
            style={{ ...styles.exportBtnStyle, ...styles.pdfBtn }}
            onClick={handleExportAllPDF}
          >
            <FileText size={18} /> Export PDF
          </button>
          <button
            style={{ ...styles.exportBtnStyle, ...styles.excelBtn }}
            onClick={handleExportDailySales}
          >
            <FileSpreadsheet size={18} /> Export Excel
          </button>
        </div>
      </div>

      <div style={styles.reportsGrid}>
        {/* Daily Sales Report */}
        <div style={styles.reportCard}>
          <div style={styles.reportHeader}>
            <span style={styles.reportTitle}>Daily Sales</span>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button
                title="Export Excel"
                style={{ ...styles.exportBtnStyle, ...styles.excelBtn, padding: '5px 10px', fontSize: '12px', marginRight: '8px' }}
                onClick={handleExportDailySales}
              >
                <Download size={14} />
              </button>
              <TrendingUp size={20} color={colors.primary} />
            </div>
          </div>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Sales</th>
                <th style={styles.th}>Orders</th>
              </tr>
            </thead>
            <tbody>
              {reports.dailySales.map((item, idx) => (
                <tr key={idx}>
                  <td style={styles.td}>{item.date}</td>
                  <td style={styles.td}>₹{item.sales.toLocaleString()}</td>
                  <td style={styles.td}>{item.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Monthly Revenue Report */}
        <div style={styles.reportCard}>
          <div style={styles.reportHeader}>
            <span style={styles.reportTitle}>Monthly Revenue</span>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button
                title="Export Excel"
                style={{ ...styles.exportBtnStyle, ...styles.excelBtn, padding: '5px 10px', fontSize: '12px', marginRight: '8px' }}
                onClick={handleExportMonthlyRevenue}
              >
                <Download size={14} />
              </button>
              <DollarSign size={20} color={colors.info} />
            </div>
          </div>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Month</th>
                <th style={styles.th}>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {reports.monthlyRevenue.map((item, idx) => (
                <tr key={idx}>
                  <td style={styles.td}>{item.month}</td>
                  <td style={styles.td}>₹{item.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Best Selling Products */}
        <div style={styles.reportCard}>
          <div style={styles.reportHeader}>
            <span style={styles.reportTitle}>Best Selling Products</span>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button
                title="Export Excel"
                style={{ ...styles.exportBtnStyle, ...styles.excelBtn, padding: '5px 10px', fontSize: '12px', marginRight: '8px' }}
                onClick={handleExportBestSelling}
              >
                <Download size={14} />
              </button>
              <Trophy size={20} color={colors.warning} />
            </div>
          </div>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Product</th>
                <th style={styles.th}>Sold</th>
                <th style={styles.th}>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {reports.bestSellingProducts.map((item, idx) => (
                <tr key={idx}>
                  <td style={styles.td}>{item.name}</td>
                  <td style={styles.td}>{item.sold}</td>
                  <td style={styles.td}>₹{item.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Low Stock Report */}
        <div style={styles.reportCard}>
          <div style={styles.reportHeader}>
            <span style={styles.reportTitle}>Low Stock Report</span>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button
                title="Export Excel"
                style={{ ...styles.exportBtnStyle, ...styles.excelBtn, padding: '5px 10px', fontSize: '12px', marginRight: '8px' }}
                onClick={handleExportLowStock}
              >
                <Download size={14} />
              </button>
              <AlertTriangle size={20} color={colors.danger} />
            </div>
          </div>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Product</th>
                <th style={styles.th}>Current</th>
                <th style={styles.th}>Required</th>
              </tr>
            </thead>
            <tbody>
              {reports.lowStockItems.map((item, idx) => (
                <tr key={idx} style={styles.lowStockRow}>
                  <td style={styles.td}>{item.product}</td>
                  <td style={{ ...styles.td, color: colors.danger, fontWeight: '600' }}>{item.currentStock}</td>
                  <td style={styles.td}>{item.required}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportManagement;
