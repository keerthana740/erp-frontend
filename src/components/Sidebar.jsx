import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, CalendarClock, User, LogOut } from 'lucide-react';

const Sidebar = ({ isOpen, onToggle }) => {
  const colors = {
    primary: '#4CAF50',
    lightMint: '#E8F5E9',
    accentGreen: '#9AD0A5',
    sidebarBg: '#FFFFFF',
    text: '#2E7D32',
    textLight: '#666666',
    white: '#FFFFFF',
    hoverBg: '#F6FBF7',
  };

  const [dimensions, setDimensions] = React.useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
  });

  React.useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = dimensions.width < 768;
  const isTablet = dimensions.width >= 768 && dimensions.width < 1024;
  const isLaptop = dimensions.width >= 1024;

  const getStyles = () => ({
    sidebar: {
      position: 'fixed',
      left: isOpen ? '0' : (isMobile ? '-100%' : '-260px'),
      top: '60px',
      width: isMobile ? '280px' : '260px',
      height: 'calc(100vh - 60px)',
      backgroundColor: colors.sidebarBg,
      color: colors.text,
      padding: '20px 0',
      overflowY: 'auto',
      transition: 'left 0.3s ease',
      zIndex: isMobile ? 999 : 50,
      boxShadow: isOpen ? '4px 0 20px rgba(0,0,0,0.15)' : 'none',
      borderRight: '1px solid #E8F5E9',
    },
    sidebarHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 20px',
      borderBottom: '1px solid #E8F5E9',
      marginBottom: '10px',
    },
    closeBtn: {
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      color: colors.text,
      padding: '5px',
    },
    sidebarList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    sidebarItem: {
      padding: '14px 24px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      fontSize: '15px',
      fontWeight: '500',
      color: colors.text,
      margin: '4px 10px',
      borderRadius: '10px',
    },
    sidebarLink: {
      color: colors.text,
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      gap: '12px',
    },
    logoutItem: {
      padding: '14px 24px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      fontSize: '15px',
      fontWeight: '500',
      color: '#ef4444',
      margin: '4px 10px',
      borderRadius: '10px',
      marginTop: 'auto',
      borderTop: '1px solid #E8F5E9',
    },
    overlay: {
      position: 'fixed',
      top: '60px',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 998,
      opacity: isOpen && isMobile ? 1 : 0,
      visibility: isOpen && isMobile ? 'visible' : 'hidden',
      transition: 'opacity 0.3s ease, visibility 0.3s ease',
    },
  });

  const handleItemHover = (e, isEntering) => {
    if (isEntering) {
      e.currentTarget.style.backgroundColor = colors.hoverBg;
      e.currentTarget.style.transform = 'translateX(5px)';
    } else {
      e.currentTarget.style.backgroundColor = 'transparent';
      e.currentTarget.style.transform = 'translateX(0)';
    }
  };

  const handleItemClick = () => {
    if (onToggle) {
      onToggle();
    }
  };

  const styles = getStyles();

  return (
    <>
      <div 
        style={styles.overlay}
        onClick={onToggle}
      />
      <aside style={styles.sidebar}>
        {isMobile && (
          <div style={styles.sidebarHeader}>
            <span style={{ fontWeight: 'bold', color: colors.text, fontSize: '18px' }}>Menu</span>
            <button style={styles.closeBtn} onClick={onToggle}>✕</button>
          </div>
        )}
        <ul style={styles.sidebarList}>
          <li 
            style={styles.sidebarItem}
            onMouseEnter={(e) => handleItemHover(e, true)}
            onMouseLeave={(e) => handleItemHover(e, false)}
            onClick={handleItemClick}
          >
            <Link to="/employee/dashboard" style={styles.sidebarLink}>
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </Link>
          </li>
          <li 
            style={styles.sidebarItem}
            onMouseEnter={(e) => handleItemHover(e, true)}
            onMouseLeave={(e) => handleItemHover(e, false)}
            onClick={handleItemClick}
          >
            <Link to="/employee/billing" style={styles.sidebarLink}>
              <ShoppingCart size={18} />
              <span>Start Billing</span>
            </Link>
          </li>
          <li 
            style={styles.sidebarItem}
            onMouseEnter={(e) => handleItemHover(e, true)}
            onMouseLeave={(e) => handleItemHover(e, false)}
            onClick={handleItemClick}
          >
            <Link to="/employee/attendance" style={styles.sidebarLink}>
              <CalendarClock size={18} />
              <span>My Attendance</span>
            </Link>
          </li>
          <li 
            style={styles.sidebarItem}
            onMouseEnter={(e) => handleItemHover(e, true)}
            onMouseLeave={(e) => handleItemHover(e, false)}
            onClick={handleItemClick}
          >
            <Link to="/employee/profile" style={styles.sidebarLink}>
              <User size={18} />
              <span>My Profile</span>
            </Link>
          </li>
          <li 
            style={styles.logoutItem}
            onMouseEnter={(e) => handleItemHover(e, true)}
            onMouseLeave={(e) => handleItemHover(e, false)}
            onClick={handleItemClick}
          >
            <Link to="/login" style={{...styles.sidebarLink, color: '#ef4444'}}>
              <LogOut size={18} />
              <span>Logout</span>
            </Link>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
