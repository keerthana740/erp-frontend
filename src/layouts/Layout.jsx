const Layout = ({ children }) => {
  const isMobile = window.innerWidth < 768;
  const isTablet = window.innerWidth < 1024;
  
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #cfe8f3, #e4d9f7)',
      width: '100%',
      margin: 0,
      padding: 0,
    },
    mainContent: {
      flex: 1,
      padding: isMobile ? '15px' : isTablet ? '20px' : '30px',
      overflowY: 'auto',
      width: '100%',
      boxSizing: 'border-box',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.mainContent}>{children}</div>
    </div>
  );
};

export default Layout;
