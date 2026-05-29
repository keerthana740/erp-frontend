import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const EmployeeLayout = ({ children }) => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isLaptop = windowWidth >= 1024 && windowWidth < 1366;
  const isLarge = windowWidth >= 1366;

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #cfe8f3, #e4d9f7)',
      width: '100%',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
    },
    contentWrapper: {
      display: 'flex',
      flex: 1,
      width: '100%',
      paddingTop: isMobile ? '55px' : isTablet ? '60px' : '65px',
    },
    mainContent: {
      marginLeft: isMobile ? 0 : (sidebarOpen ? '260px' : '0'),
      flex: 1,
      padding: isMobile ? '10px' : isTablet ? '15px' : isLaptop ? '20px' : '30px',
      overflowY: 'auto',
      width: '100%',
      boxSizing: 'border-box',
      minHeight: `calc(100vh - ${isMobile ? '55px' : isTablet ? '60px' : '65px'})`,
      transition: 'margin-left 0.3s ease',
    },
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Close sidebar when switching from mobile to desktop
  useEffect(() => {
    if (!isMobile && sidebarOpen) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  return (
    <div style={styles.container}>
      <Navbar onMenuClick={toggleSidebar} />
      <div style={styles.contentWrapper}>
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
        <div style={styles.mainContent}>{children}</div>
      </div>
    </div>
  );
};

export default EmployeeLayout;
