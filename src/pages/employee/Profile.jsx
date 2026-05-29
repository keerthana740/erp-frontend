import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from '../../services/axios';
import { User, Mail, Phone, Shield, Edit2, Lock, CheckCircle, XCircle, Camera, MapPin } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    role: user?.role || '',
    address: user?.address || '',
  });
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [editData, setEditData] = useState(profileData);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    fetchUserProfile();
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get('/api/users/me');
      setProfileData(response.data);
      setEditData(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleEditProfile = async () => {
    try {
      setLoading(true);
      const response = await axios.put('/api/users/update', editData);
      setProfileData(editData);
      updateUser(editData);
      setShowEditModal(false);
      setMessage({ text: 'Profile updated successfully!', type: 'success' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error updating profile: ' + (error.response?.data?.msg || 'Server error'));
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage('Passwords do not match!');
      return;
    }

    try {
      setLoading(true);
      await axios.post('/api/users/change-password', {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      setShowPasswordModal(false);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setMessage({ text: 'Password changed successfully!', type: 'success' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage({ text: 'Error changing password: ' + (error.response?.data?.msg || 'Server error'), type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : 'U');

  const colors = {
    primary: '#4CAF50',
    lightMint: '#E8F5E9',
    accentGreen: '#66BB6A',
    background: '#F1F8F4',
    text: '#2E2E2E',
    white: '#FFFFFF',
    gray: '#6b7280',
    yellowGreen: '#9ACD32',
  };

  const styles = {
    container: {
      width: '100%',
      maxWidth: '900px',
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
    profileCard: {
      background: colors.white,
      borderRadius: isMobile ? '16px' : '24px',
      padding: isMobile ? '20px' : '40px',
      boxShadow: '0 8px 40px rgba(76, 175, 80, 0.15)',
      marginBottom: '25px',
      border: `1px solid ${colors.lightMint}`,
    },
    profileTop: {
      display: 'flex',
      alignItems: 'center',
      gap: isMobile ? '15px' : '30px',
      marginBottom: isMobile ? '20px' : '30px',
      paddingBottom: isMobile ? '20px' : '30px',
      borderBottom: `2px solid ${colors.lightMint}`,
      flexDirection: isMobile ? 'column' : 'row',
      textAlign: isMobile ? 'center' : 'left',
    },
    avatar: {
      width: isMobile ? '80px' : '120px',
      height: isMobile ? '80px' : '120px',
      borderRadius: '50%',
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accentGreen} 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: isMobile ? '32px' : '48px',
      color: colors.white,
      fontWeight: 'bold',
      flexShrink: 0,
      border: `4px solid ${colors.lightMint}`,
      boxShadow: '0 8px 30px rgba(76, 175, 80, 0.3)',
    },
    profileInfo: {
      flex: 1,
    },
    profileName: {
      fontSize: isMobile ? '22px' : '28px',
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: '8px',
    },
    profileRole: {
      fontSize: '16px',
      color: colors.primary,
      fontWeight: '600',
      marginBottom: '8px',
      textTransform: 'capitalize',
    },
    profileEmail: {
      fontSize: '14px',
      color: colors.gray,
    },
    infoSection: {
      marginBottom: isMobile ? '15px' : '25px',
    },
    sectionLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: colors.gray,
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginBottom: '8px',
    },
    infoValue: {
      fontSize: isMobile ? '15px' : '16px',
      color: colors.text,
      fontWeight: '500',
    },
    buttonsContainer: {
      display: 'flex',
      gap: isMobile ? '10px' : '15px',
      marginTop: isMobile ? '20px' : '30px',
      paddingTop: isMobile ? '20px' : '30px',
      borderTop: `2px solid ${colors.lightMint}`,
      flexWrap: 'wrap',
    },
    editBtn: {
      padding: isMobile ? '12px 20px' : '14px 28px',
      borderRadius: '25px',
      border: 'none',
      fontSize: isMobile ? '14px' : '15px',
      fontWeight: '600',
      cursor: 'pointer',
      backgroundColor: colors.primary,
      color: colors.white,
      transition: 'all 0.3s ease',
      flex: '1',
      minWidth: isMobile ? '120px' : '150px',
      boxShadow: '0 4px 20px rgba(76, 175, 80, 0.3)',
    },
    passwordBtn: {
      padding: isMobile ? '12px 20px' : '14px 28px',
      borderRadius: '25px',
      border: 'none',
      fontSize: isMobile ? '14px' : '15px',
      fontWeight: '600',
      cursor: 'pointer',
      backgroundColor: colors.yellowGreen,
      color: colors.white,
      transition: 'all 0.3s ease',
      flex: '1',
      minWidth: isMobile ? '120px' : '150px',
      boxShadow: '0 4px 20px rgba(154, 205, 50, 0.3)',
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: isMobile ? '15px' : '0',
    },
    modalContent: {
      background: colors.white,
      borderRadius: isMobile ? '16px' : '24px',
      padding: isMobile ? '20px' : '35px',
      maxWidth: '500px',
      width: '100%',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
      animation: 'slideIn 0.3s ease',
      border: `1px solid ${colors.lightMint}`,
    },
    modalTitle: {
      fontSize: isMobile ? '20px' : '24px',
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: isMobile ? '15px' : '25px',
    },
    formGroup: {
      marginBottom: isMobile ? '15px' : '20px',
    },
    formLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: colors.text,
      marginBottom: '8px',
      display: 'block',
    },
    formInput: {
      width: '100%',
      padding: isMobile ? '12px 15px' : '14px 18px',
      borderRadius: isMobile ? '10px' : '12px',
      border: `2px solid ${colors.lightMint}`,
      fontSize: isMobile ? '14px' : '14px',
      boxSizing: 'border-box',
      transition: 'all 0.3s ease',
      backgroundColor: colors.white,
    },
    modalButtons: {
      display: 'flex',
      gap: '12px',
      marginTop: isMobile ? '20px' : '28px',
    },
    message: (type) => ({
      padding: isMobile ? '12px 15px' : '14px 18px',
      borderRadius: isMobile ? '10px' : '12px',
      marginBottom: '20px',
      fontSize: '14px',
      fontWeight: '600',
      backgroundColor: type.includes('Error') ? '#FFEBEE' : colors.lightMint,
      color: type.includes('Error') ? '#c62828' : colors.primary,
    }),
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={{ ...styles.title, display: 'flex', alignItems: 'center', gap: '12px' }}>
          <User size={32} /> My Profile
        </h1>
      </div>

      {message && (
        <div style={styles.message(message.type === 'error' ? 'Error' : 'Success')}>
          {message.type === 'error' ? <XCircle size={18} style={{ marginRight: '8px' }} /> : <CheckCircle size={18} style={{ marginRight: '8px' }} />}
          {message.text}
        </div>
      )}

      <div style={styles.profileCard}>
        <div style={styles.profileTop}>
          <div style={styles.avatar}>{getInitial(profileData.name)}</div>
          <div style={styles.profileInfo}>
            <div style={styles.profileName}>{profileData.name}</div>
            <div style={styles.profileRole}>{profileData.role}</div>
            <div style={styles.profileEmail}>{profileData.email}</div>
          </div>
        </div>

        <div style={styles.infoSection}>
          <div style={{ ...styles.sectionLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Mail size={16} /> Email Address
          </div>
          <div style={styles.infoValue}>{profileData.email}</div>
        </div>

        <div style={styles.infoSection}>
          <div style={{ ...styles.sectionLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Phone size={16} /> Phone Number
          </div>
          <div style={styles.infoValue}>{profileData.phone || 'Not provided'}</div>
        </div>

        <div style={styles.infoSection}>
          <div style={{ ...styles.sectionLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={16} /> Address
          </div>
          <div style={styles.infoValue}>{profileData.address || 'Not provided'}</div>
        </div>

        <div style={styles.infoSection}>
          <div style={{ ...styles.sectionLabel, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={16} /> Role
          </div>
          <div style={styles.infoValue}>{profileData.role}</div>
        </div>

        <div style={styles.buttonsContainer}>
          <button
            style={styles.editBtn}
            onClick={() => {
              setEditData(profileData);
              setShowEditModal(true);
            }}
          >
            <Edit2 size={18} style={{ marginRight: '8px' }} /> Edit Profile
          </button>
          <button
            style={styles.passwordBtn}
            onClick={() => setShowPasswordModal(true)}
          >
            <Lock size={18} style={{ marginRight: '8px' }} /> Change Password
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div style={styles.modal} onClick={() => setShowEditModal(false)}>
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={styles.modalTitle}>Edit Profile</h2>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Full Name</label>
              <input
                type="text"
                style={styles.formInput}
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Phone</label>
              <input
                type="tel"
                style={styles.formInput}
                value={editData.phone}
                onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Address</label>
              <textarea
                style={{ ...styles.formInput, height: '80px', resize: 'none' }}
                value={editData.address || ''}
                onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                placeholder="Enter your address"
              />
            </div>

            <div style={styles.modalButtons}>
              <button
                style={{ ...styles.editBtn, flex: 1, backgroundColor: colors.gray }}
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button
                style={{ ...styles.editBtn, flex: 1 }}
                onClick={handleEditProfile}
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div style={styles.modal} onClick={() => setShowPasswordModal(false)}>
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={styles.modalTitle}>Change Password</h2>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Current Password</label>
              <input
                type="password"
                style={styles.formInput}
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>New Password</label>
              <input
                type="password"
                style={styles.formInput}
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>Confirm Password</label>
              <input
                type="password"
                style={styles.formInput}
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
              />
            </div>

            <div style={styles.modalButtons}>
              <button
                style={{ ...styles.editBtn, flex: 1, backgroundColor: colors.gray }}
                onClick={() => setShowPasswordModal(false)}
              >
                Cancel
              </button>
              <button
                style={{ ...styles.editBtn, flex: 1 }}
                onClick={handleChangePassword}
                disabled={loading}
              >
                {loading ? 'Changing...' : 'Change Password'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
