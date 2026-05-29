import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../../services/axios';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            const { data } = await axios.post('/api/auth/forgot-password', { email });
            setMessage(data.msg || 'If an account exists, a password reset email has been sent.');
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to process request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            {/* Background Gradient */}
            <div style={styles.bgGradient}></div>

            {/* Main Content - Centered using Flexbox */}
            <div style={styles.centerWrapper}>
                {/* Card Container */}
                <div style={styles.card}>
                    {/* Card Header */}
                    <div style={styles.cardHeader}>
                        <div style={styles.logoContainer}>
                            <span style={styles.leafIcon}>🍃</span>
                            <h1 style={styles.brandName}>GREENLAND</h1>
                            <span style={styles.leafIcon}>🍃</span>
                        </div>
                        <p style={styles.cardSubtitle}>Reset your password</p>
                    </div>

                    {/* Messages */}
                    {error && (
                        <div style={styles.errorBox}>
                            <span style={styles.errorIcon}>⚠️</span>
                            <span style={styles.errorText}>{error}</span>
                        </div>
                    )}
                    {message && (
                        <div style={styles.successBox}>
                            <span style={styles.successIcon}>✅</span>
                            <span style={styles.successText}>{message}</span>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} style={styles.form}>
                        {/* Email Field */}
                        <div style={styles.formGroup}>
                            <label htmlFor="email" style={styles.label}>
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                style={styles.input}
                                required
                            />
                        </div>

                        {/* Reset Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                ...styles.button,
                                opacity: loading ? 0.7 : 1,
                                cursor: loading ? 'not-allowed' : 'pointer',
                            }}
                        >
                            {loading ? (
                                <>
                                    <span style={styles.spinner}></span>
                                    Sending Reset Link...
                                </>
                            ) : (
                                'Send Reset Link'
                            )}
                        </button>
                    </form>

                    {/* Footer Links */}
                    <div style={styles.footer}>
                        <Link to="/login" style={styles.link}>
                            Back to Login
                        </Link>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div style={styles.copyright}>
                © 2026 ERP System. All rights reserved.
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        width: '100%',
        background: 'linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 50%, #f3e8ff 100%)',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
    },

    bgGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        pointerEvents: 'none',
    },

    centerWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
        width: '100%',
        maxWidth: '500px',
    },

    card: {
        width: '100%',
        maxWidth: '400px',
        background: '#ffffff',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
        padding: '40px 30px',
        boxSizing: 'border-box',
    },

    cardHeader: {
        textAlign: 'center',
        marginBottom: '32px',
    },

    cardSubtitle: {
        fontSize: '14px',
        color: '#6b7280',
        margin: '12px 0 0 0',
    },

    logoContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        marginBottom: '8px',
    },

    brandName: {
        fontSize: '32px',
        fontWeight: '900',
        letterSpacing: '2px',
        background: 'linear-gradient(135deg, #15803d 0%, #22c55e 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        margin: 0,
    },

    leafIcon: {
        fontSize: '28px',
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
    },

    errorBox: {
        background: '#fee2e2',
        border: '1px solid #fecaca',
        borderLeft: '4px solid #dc2626',
        borderRadius: '12px',
        padding: '12px 16px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
    },

    successBox: {
        background: '#dcfce7',
        border: '1px solid #bbf7d0',
        borderLeft: '4px solid #16a34a',
        borderRadius: '12px',
        padding: '12px 16px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
    },

    errorIcon: {
        fontSize: '20px',
        marginTop: '2px',
    },

    successIcon: {
        fontSize: '20px',
        marginTop: '2px',
    },

    errorText: {
        color: '#991b1b',
        fontSize: '14px',
        fontWeight: '500',
    },

    successText: {
        color: '#166534',
        fontSize: '14px',
        fontWeight: '500',
    },

    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },

    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },

    label: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#374151',
        display: 'block',
    },

    input: {
        width: '100%',
        padding: '12px 16px',
        border: '2px solid #e5e7eb',
        borderRadius: '12px',
        fontSize: '15px',
        fontWeight: '500',
        color: '#1f2937',
        background: '#f9fafb',
        boxSizing: 'border-box',
        transition: 'all 0.3s ease',
        fontFamily: 'inherit',
    },

    button: {
        width: '100%',
        padding: '14px 20px',
        background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
        color: '#ffffff',
        fontSize: '16px',
        fontWeight: '700',
        border: 'none',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(34, 197, 94, 0.25)',
        marginTop: '8px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        fontFamily: 'inherit',
    },

    spinner: {
        width: '18px',
        height: '18px',
        border: '3px solid rgba(255, 255, 255, 0.3)',
        borderTop: '3px solid #ffffff',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
        display: 'inline-block',
    },

    footer: {
        marginTop: '24px',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        flexWrap: 'wrap',
    },

    link: {
        color: '#22c55e',
        fontSize: '14px',
        fontWeight: '600',
        textDecoration: 'none',
        transition: 'color 0.3s ease',
    },

    copyright: {
        marginTop: '40px',
        fontSize: '12px',
        color: '#9ca3af',
        textAlign: 'center',
        zIndex: 10,
    },
};

export default ForgotPassword;
