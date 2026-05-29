import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onMenuClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  const navigate = useNavigate();
  
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isLaptop = windowWidth >= 1024 && windowWidth < 1366;
  const isLarge = windowWidth >= 1366;

  const styles = {
    navbar: {
      backgroundColor: '#FFFFFF',
      color: '#2E7D32',
      padding: isMobile ? '8px 12px' : isTablet ? '10px 20px' : isLaptop ? '12px 30px' : '15px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 20px rgba(46, 125, 50, 0.08)',
      width: '100%',
      boxSizing: 'border-box',
      margin: 0,
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      gap: isMobile ? '8px' : isTablet ? '15px' : '20px',
      borderBottom: '1px solid rgba(46, 125, 50, 0.1)',
      height: isMobile ? '55px' : isTablet ? '60px' : '65px',
    },
    menuButton: {
      background: 'none',
      border: 'none',
      fontSize: isMobile ? '20px' : '24px',
      cursor: 'pointer',
      color: '#2E7D32',
      padding: '8px',
      display: isMobile ? 'flex' : 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '40px',
      minHeight: '40px',
      borderRadius: '8px',
      transition: 'background-color 0.2s ease',
    },
    centerSection: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: 'center',
      flex: 1,
      order: isMobile ? 3 : 2,
      width: isMobile ? '100%' : 'auto',
      justifyContent: 'center',
      gap: isMobile ? '5px' : '20px',
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: isMobile ? '5px' : '10px',
    },
    leafIcon: {
      fontSize: isMobile ? '18px' : isTablet ? '22px' : isLaptop ? '26px' : '32px',
      color: '#4CAF50',
    },
    brandName: {
      fontSize: isMobile ? '14px' : isTablet ? '16px' : isLaptop ? '20px' : '28px',
      fontWeight: 'bold',
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: '#2E7D32',
      letterSpacing: isMobile ? '1px' : '2px',
      margin: 0,
      whiteSpace: 'nowrap',
    },
    searchContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      width: isMobile ? '100%' : isTablet ? '300px' : isLaptop ? '400px' : '500px',
      maxWidth: '100%',
    },
    searchInput: {
      flex: 1,
      padding: isMobile ? '6px 12px' : isTablet ? '8px 15px' : '10px 20px',
      backgroundColor: '#F6FBF7',
      border: '2px solid #E8F5E9',
      borderRadius: '25px',
      fontSize: isMobile ? '11px' : isTablet ? '12px' : '14px',
      outline: 'none',
      transition: 'all 0.3s ease',
      fontFamily: "'Georgia', serif",
      minWidth: 0,
    },
    searchButton: {
      background: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
      color: 'white',
      border: 'none',
      width: isMobile ? '32px' : isTablet ? '36px' : isLaptop ? '40px' : '45px',
      height: isMobile ? '32px' : isTablet ? '36px' : isLaptop ? '40px' : '45px',
      borderRadius: '50%',
      cursor: 'pointer',
      fontSize: isMobile ? '12px' : isTablet ? '14px' : '16px',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
      flexShrink: 0,
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      minWidth: 'auto',
      order: isMobile ? 2 : 3,
    },
    profileButton: {
      background: 'none',
      border: 'none',
      color: '#2E7D32',
      cursor: 'pointer',
      fontSize: '14px',
      padding: isMobile ? '6px 10px' : '10px 16px',
      borderRadius: '25px',
      transition: 'background-color 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: "'Georgia', serif",
    },
    dropdown: {
      position: 'absolute',
      top: '100%',
      right: 0,
      backgroundColor: '#FFFFFF',
      border: '1px solid #E8F5E9',
      borderRadius: '12px',
      minWidth: '180px',
      boxShadow: '0 10px 40px rgba(46, 125, 50, 0.15)',
      marginTop: '10px',
      zIndex: 1001,
      overflow: 'hidden',
    },
    dropdownItem: {
      display: 'block',
      padding: '12px 16px',
      color: '#2E7D32',
      textDecoration: 'none',
      cursor: 'pointer',
      fontSize: isMobile ? '13px' : '14px',
      transition: 'background-color 0.2s ease',
      borderBottom: '1px solid #F6FBF7',
      fontFamily: "'Georgia', serif",
    },
  };

  const sidebarItems = [
    { name: 'Dashboard', path: '/employee/dashboard', icon: '📊' },
    { name: 'Start Billing', path: '/employee/billing', icon: '🛒' },
    { name: 'My Attendance', path: '/employee/attendance', icon: '📅' },
    { name: 'My Profile', path: '/employee/profile', icon: '👤' },
  ];

  const filteredSidebarItems = sidebarItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Check if there are matching sidebar items
      if (filteredSidebarItems.length > 0) {
        // Navigate to the first matching sidebar item
        navigate(`${filteredSidebarItems[0].path}?search=${encodeURIComponent(searchQuery.trim())}`);
      } else {
        // Fall back to billing page search
        navigate(`/employee/billing?search=${encodeURIComponent(searchQuery.trim())}`);
      }
    }
  };

  const handleSidebarItemClick = (path) => {
    navigate(path);
    setSearchQuery('');
  };

  return (
    <nav style={styles.navbar}>
      <button 
        style={styles.menuButton} 
        onClick={onMenuClick}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F6FBF7'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        ☰
      </button>
      
      <div style={styles.centerSection}>
        <div style={styles.logoContainer}>
          <span style={styles.leafIcon}>🍃</span>
          <h1 style={styles.brandName}>GREENLAND</h1>
          <span style={styles.leafIcon}>🍃</span>
        </div>
        <form style={styles.searchContainer} onSubmit={handleSearch}>
          <input
            type="text"
            placeholder={isMobile ? "Search..." : "Search menu..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
            onFocus={(e) => {
              e.target.style.borderColor = '#4CAF50';
              e.target.style.boxShadow = '0 0 0 3px rgba(76, 175, 80, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#E8F5E9';
              e.target.style.boxShadow = 'none';
            }}
          />
          <button
            type="submit"
            style={styles.searchButton}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.1)';
              e.target.style.boxShadow = '0 6px 20px rgba(76, 175, 80, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 4px 15px rgba(76, 175, 80, 0.3)';
            }}
          >
            🔍
          </button>
        </form>
        {/* Search Results Dropdown */}
        {searchQuery.trim() && filteredSidebarItems.length > 0 && (
          <div style={searchDropdownStyles.dropdown}>
            {filteredSidebarItems.map((item, index) => (
              <div
                key={index}
                style={searchDropdownStyles.dropdownItem}
                onClick={() => handleSidebarItemClick(item.path)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#F6FBF7';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                }}
              >
                <span style={searchDropdownStyles.itemIcon}>{item.icon}</span>
                <span style={searchDropdownStyles.itemText}>{item.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={styles.rightSection}>
        <button
          style={styles.profileButton}
          onClick={() => setProfileDropdown(!profileDropdown)}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F6FBF7';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <span style={{ fontSize: isMobile ? '20px' : '24px' }}>👤</span>
          {!isMobile && !isTablet && <span>Profile</span>}
        </button>
        {profileDropdown && (
          <div style={styles.dropdown}>
            <a
              href="/employee/profile"
              style={styles.dropdownItem}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#F6FBF7';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
              }}
            >
              View Profile
            </a>
            <a
              href="#logout"
              style={{...styles.dropdownItem, borderBottom: 'none'}}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#F6FBF7';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
              }}
            >
              Logout
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

const searchDropdownStyles = {
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E8F5E9',
    borderRadius: '12px',
    minWidth: '250px',
    boxShadow: '0 10px 40px rgba(46, 125, 50, 0.15)',
    marginTop: '8px',
    zIndex: 1001,
    overflow: 'hidden',
    maxHeight: '200px',
    overflowY: 'auto',
  },
  dropdownItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    color: '#2E7D32',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background-color 0.2s ease',
    borderBottom: '1px solid #F6FBF7',
  },
  itemIcon: {
    fontSize: '16px',
  },
  itemText: {
    fontWeight: '500',
  },
};

export default Navbar;
