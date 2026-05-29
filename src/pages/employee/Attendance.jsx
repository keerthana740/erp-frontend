import { useState, useEffect } from 'react';
import axios from '../../services/axios';

const Attendance = () => {
  const [todayDate] = useState(new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    fetchAttendanceHistory();
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  const fetchAttendanceHistory = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/attendance/history');
      const formattedHistory = (response.data || []).map(record => ({
        date: new Date(record.date).toLocaleDateString(),
        checkIn: record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : '-',
        checkOut: record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) : '-',
        status: record.status.charAt(0).toUpperCase() + record.status.slice(1)
      }));
      setAttendanceHistory(formattedHistory);
    } catch (error) {
      console.error('Error fetching attendance history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    try {
      const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
      await axios.post('/api/attendance/check-in');
      setCheckedIn(true);
      setCheckInTime(time);
      alert(`Checked in at ${time}`);
      fetchAttendanceHistory();
    } catch (error) {
      alert('Error checking in: ' + error.response?.data?.msg || 'Server error');
    }
  };

  const handleCheckOut = async () => {
    try {
      const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
      await axios.post('/api/attendance/check-out');
      setCheckedOut(true);
      setCheckOutTime(time);
      alert(`Checked out at ${time}`);
      fetchAttendanceHistory();
    } catch (error) {
      alert('Error checking out: ' + error.response?.data?.msg || 'Server error');
    }
  };

  const colors = {
    primary: '#4CAF50',
    lightMint: '#E8F5E9',
    accentGreen: '#66BB6A',
    background: '#F1F8F4',
    text: '#2E2E2E',
    white: '#FFFFFF',
    gray: '#6b7280',
    coral: '#FF8A80',
    lightCoral: '#FFCDD2',
    darkGreen: '#1B5E20',
    darkRed: '#C62828',
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: colors.background,
      padding: isMobile ? '15px' : '30px',
      boxSizing: 'border-box',
    },
    header: {
      marginBottom: isMobile ? '20px' : '30px',
    },
    title: {
      fontSize: isMobile ? '24px' : '32px',
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: '10px',
    },
    dateDisplay: {
      fontSize: isMobile ? '14px' : '16px',
      color: colors.gray,
      marginBottom: isMobile ? '20px' : '25px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    buttonsContainer: {
      display: 'flex',
      gap: isMobile ? '15px' : '20px',
      marginBottom: isMobile ? '25px' : '40px',
      flexWrap: 'wrap',
    },
    buttonGroup: {
      flex: 1,
      minWidth: isMobile ? '100%' : '250px',
    },
    buttonLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: colors.gray,
      marginBottom: '10px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    checkInBtn: {
      width: '100%',
      padding: isMobile ? '15px 20px' : '20px 24px',
      borderRadius: isMobile ? '15px' : '20px',
      border: 'none',
      fontSize: isMobile ? '16px' : '18px',
      fontWeight: '600',
      cursor: checkedIn ? 'not-allowed' : 'pointer',
      background: checkedIn 
        ? `linear-gradient(135deg, ${colors.darkGreen} 0%, ${colors.primary} 100%)`
        : `linear-gradient(135deg, ${colors.primary} 0%, ${colors.darkGreen} 100%)`,
      color: colors.white,
      boxShadow: checkedIn 
        ? '0 4px 20px rgba(27, 94, 32, 0.4)'
        : '0 8px 30px rgba(27, 94, 32, 0.3)',
      transition: 'all 0.3s ease',
      opacity: checkedIn ? 0.8 : 1,
    },
    checkOutBtn: {
      width: '100%',
      padding: isMobile ? '15px 20px' : '20px 24px',
      borderRadius: isMobile ? '15px' : '20px',
      border: 'none',
      fontSize: isMobile ? '16px' : '18px',
      fontWeight: '600',
      cursor: !checkedIn || checkedOut ? 'not-allowed' : 'pointer',
      background: !checkedIn || checkedOut
        ? `linear-gradient(135deg, #e0e0e0 0%, #bdbdbd 100%)`
        : `linear-gradient(135deg, ${colors.coral} 0%, ${colors.darkRed} 100%)`,
      color: !checkedIn || checkedOut ? colors.gray : colors.white,
      boxShadow: !checkedIn || checkedOut 
        ? 'none'
        : '0 8px 30px rgba(198, 40, 40, 0.3)',
      transition: 'all 0.3s ease',
      opacity: !checkedIn || checkedOut ? 0.6 : 1,
    },
    statusText: {
      fontSize: '14px',
      marginTop: '8px',
      color: colors.gray,
      textAlign: 'center',
    },
    tableContainer: {
      background: colors.white,
      borderRadius: isMobile ? '16px' : '24px',
      padding: isMobile ? '15px' : '30px',
      boxShadow: '0 8px 40px rgba(76, 175, 80, 0.15)',
      border: `1px solid ${colors.lightMint}`,
      overflowX: 'auto',
    },
    tableTitle: {
      fontSize: isMobile ? '18px' : '22px',
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: '20px',
      paddingBottom: '15px',
      borderBottom: `2px solid ${colors.lightMint}`,
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      minWidth: '500px',
    },
    tableHeader: {
      backgroundColor: colors.lightMint,
    },
    th: {
      padding: isMobile ? '12px' : '16px',
      textAlign: 'left',
      fontSize: isMobile ? '12px' : '14px',
      fontWeight: '600',
      color: colors.primary,
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      borderBottom: `2px solid ${colors.accentGreen}`,
    },
    td: {
      padding: isMobile ? '12px' : '16px',
      borderBottom: `1px solid ${colors.lightMint}`,
      fontSize: isMobile ? '13px' : '14px',
      color: colors.text,
    },
    tableRow: (index) => ({
      backgroundColor: index % 2 === 0 ? colors.white : colors.lightMint,
      transition: 'background-color 0.2s ease',
    }),
    statusBadge: (status) => ({
      padding: '6px 14px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
      backgroundColor: status === 'Present' ? colors.lightMint : '#FFF3E0',
      color: status === 'Present' ? colors.primary : '#F57C00',
    }),
    loadingText: {
      textAlign: 'center',
      color: colors.gray,
      padding: '40px 20px',
      fontSize: '16px',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📅 My Attendance</h1>
      </div>

      <div style={styles.dateDisplay}>
        📆 {todayDate}
      </div>

      <div style={styles.buttonsContainer}>
        <div style={styles.buttonGroup}>
          <div style={styles.buttonLabel}>Check In</div>
          <button
            style={styles.checkInBtn}
            onClick={handleCheckIn}
            disabled={checkedIn}
          >
            ✓ {checkedIn ? 'Checked In' : 'Check In'}
          </button>
          {checkInTime && <div style={styles.statusText}>✓ Checked in at {checkInTime}</div>}
        </div>

        <div style={styles.buttonGroup}>
          <div style={styles.buttonLabel}>Check Out</div>
          <button
            style={styles.checkOutBtn}
            onClick={handleCheckOut}
            disabled={!checkedIn || checkedOut}
          >
            ✓ {checkedOut ? 'Checked Out' : 'Check Out'}
          </button>
          {checkOutTime && <div style={styles.statusText}>✓ Checked out at {checkOutTime}</div>}
        </div>
      </div>

      <div style={styles.tableContainer}>
        <div style={styles.tableTitle}>
          <span>📊</span> Attendance History
        </div>
        {loading ? (
          <div style={styles.loadingText}>Loading attendance history...</div>
        ) : attendanceHistory.length === 0 ? (
          <div style={styles.loadingText}>No attendance records found</div>
        ) : (
          <table style={styles.table}>
            <thead style={styles.tableHeader}>
              <tr>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Check In</th>
                <th style={styles.th}>Check Out</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceHistory.map((record, index) => (
                <tr key={index} style={styles.tableRow(index)}>
                  <td style={styles.td}>{record.date}</td>
                  <td style={styles.td}>{record.checkIn}</td>
                  <td style={styles.td}>{record.checkOut}</td>
                  <td style={styles.td}>
                    <div style={styles.statusBadge(record.status)}>{record.status}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Attendance;
