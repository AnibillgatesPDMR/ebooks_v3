"use client";
import { useState } from 'react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Left branding/illustration */}
        <div style={styles.left}>
          <h1 style={styles.welcomeTitle}>Welcome Back!</h1>
          <p style={styles.welcomeText}>Login to access your dashboard</p>
          <div style={styles.illustration}>
            {/* Replace with an <img> if you have a logo */}
            🚀
          </div>
        </div>

        {/* Right login form */}
        <div style={styles.right}>
          <h2 style={styles.title}>Login</h2>
          <p style={styles.subtitle}>Enter your credentials</p>

          <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              required
              style={styles.input}
            />

            <label style={styles.label}>Password</label>
            <div style={styles.passwordWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                required
                style={{ ...styles.input, paddingRight: '70px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.toggleButton}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <div style={styles.bottomRow}>
              <label>
                <input type="checkbox" />
                <span style={{ marginLeft: '6px' }}>Remember me</span>
              </label>
              <a href="#" style={styles.link}>
                Forgot password?
              </a>
            </div>

            <button type="submit" style={styles.submitButton}>
              Sign In
            </button>

            <div style={styles.divider}>
              <span style={styles.dividerLine}></span>
              <span style={styles.dividerText}>OR</span>
              <span style={styles.dividerLine}></span>
            </div>

            <button
              type="button"
              onClick={() => alert('Google Login Placeholder')}
              style={styles.googleButton}
            >
              <span style={styles.googleIcon}>🔍</span> Sign in with Google
            </button>

            <p style={styles.footerText}>
              Don’t have an account?{' '}
              <a href="/register" style={styles.link}>
                Register
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

// Inline styles
const styles = {
  page: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  container: {
    display: 'flex',
    width: '100%',
    maxWidth: '900px',
    backgroundColor: '#fff',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    flexDirection: 'row',
  },
  left: {
    flex: 1,
    backgroundColor: '#4f46e5',
    color: '#fff',
    padding: '40px 30px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    textAlign: 'center',
  },
  welcomeTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  welcomeText: {
    fontSize: '16px',
    opacity: 0.9,
  },
  illustration: {
    fontSize: '60px',
    marginTop: '30px',
  },
  right: {
    flex: 1,
    padding: '40px 30px',
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: '28px',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '14px',
    marginBottom: '6px',
    marginTop: '15px',
  },
  input: {
    padding: '10px',
    fontSize: '14px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    width: '100%',
  },
  passwordWrapper: {
    position: 'relative',
  },
  toggleButton: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: '#4f46e5',
    fontSize: '13px',
    cursor: 'pointer',
  },
  bottomRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '13px',
    marginTop: '10px',
  },
  link: {
    color: '#4f46e5',
    textDecoration: 'none',
  },
  submitButton: {
    marginTop: '20px',
    padding: '12px',
    backgroundColor: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  divider: {
    marginTop: '20px',
    marginBottom: '10px',
    display: 'flex',
    alignItems: 'center',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    backgroundColor: '#ddd',
  },
  dividerText: {
    margin: '0 10px',
    fontSize: '12px',
    color: '#999',
  },
  googleButton: {
    backgroundColor: '#fff',
    border: '1px solid #ccc',
    padding: '10px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '10px',
  },
  googleIcon: {
    fontSize: '16px',
  },
  footerText: {
    fontSize: '13px',
    marginTop: '15px',
    textAlign: 'center',
  },
};
