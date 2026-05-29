import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../../services/axios';
import {
  TrendingUp,
  ShoppingBag,
  UserCheck,
  User,
  ArrowRight
} from 'lucide-react';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    todaySales: '0.00',
    orderCount: 0,
    attendanceStatus: 'Absent'
  });
  const [loading, setLoading] = useState(true);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    fetchTodayStats();
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  const fetchTodayStats = async () => {
    try {
      const response = await axios.get('/api/orders/today-stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    { title: 'Today Sales', value: `₹${stats.todaySales}`, icon: <TrendingUp size={24} />, color: '#10b981', bg: '#ecfdf5', path: '/employee/billing' },
    { title: 'Orders Count', value: stats.orderCount.toString(), icon: <ShoppingBag size={24} />, color: '#3b82f6', bg: '#eff6ff', path: '/employee/billing' },
    { title: 'Attendance', value: stats.attendanceStatus, icon: <UserCheck size={24} />, color: '#8b5cf6', bg: '#f5f3ff', path: '/employee/attendance' },
    { title: 'My Profile', value: user?.role || 'Employee', icon: <User size={24} />, color: '#f59e0b', bg: '#fffbeb', path: '/employee/profile' },
  ];

  const styles = {
    container: {
      width: '100%',
    },
    header: {
      marginBottom: isMobile ? '25px' : '40px',
    },
    greeting: {
      fontSize: isMobile ? '24px' : '32px',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '8px',
    },
    subtext: {
      fontSize: isMobile ? '14px' : '16px',
      color: '#6b7280',
    },
    cardsContainer: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: isMobile ? '15px' : '25px',
    },
    card: (color) => ({
      background: 'rgba(255, 255, 255, 0.7)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: isMobile ? '12px' : '16px',
      padding: isMobile ? '20px' : '25px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      borderLeft: `5px solid ${color}`,
    }),
    cardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
    },
    iconContainer: (color, bg) => ({
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      backgroundColor: bg,
      color: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '20px',
    }),
    cardContent: {
      display: 'flex',
      flexDirection: 'column',
    },
    cardTitle: {
      fontSize: '14px',
      color: '#6b7280',
      fontWeight: '600',
      marginBottom: '4px',
    },
    cardValue: {
      fontSize: isMobile ? '24px' : '28px',
      fontWeight: '800',
      color: '#111827',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    viewMore: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '12px',
      color: '#6b7280',
      marginTop: '15px',
      fontWeight: '500',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.greeting}>Welcome, {user?.name || 'Employee'}! 👋</h1>
        <p style={styles.subtext}>Here's your business performance overview</p>
      </div>

      <div style={styles.cardsContainer}>
        {cards.map((card, index) => (
          <div
            key={index}
            style={styles.card(card.color)}
            onMouseEnter={(e) => {
              Object.assign(e.currentTarget.style, styles.cardHover);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.08)';
            }}
            onClick={() => navigate(card.path)}
          >
            <div style={styles.iconContainer(card.color, card.bg)}>
              {card.icon}
            </div>
            <div style={styles.cardContent}>
              <div style={styles.cardTitle}>{card.title}</div>
              <div style={styles.cardValue}>
                {card.value}
              </div>
            </div>
            <div style={styles.viewMore}>
              View details <ArrowRight size={14} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
