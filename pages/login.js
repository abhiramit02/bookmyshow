import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
// In pages/login.js, update the handleSubmit function:
const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  
  if (!email || !password) {
    setError('Please enter both email and password');
    return;
  }

  setIsLoading(true);
  
  try {
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.setItem('bms_user', JSON.stringify({ email, name: email.split('@')[0] }));
    
    // Redirect to state selection page after login
    router.push('/select-state');
  } catch (err) {
    setError('Invalid email or password');
    console.error('Login error:', err);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="auth-container">
      <Head>
        <title>Login - BookMyShow</title>
      </Head>
      
      <div className="auth-card">
        <div className="auth-logo">
          <h1>BookMyShow</h1>
        </div>
        
        <h2>Sign In</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              disabled={isLoading}
            />
          </div>
          
          <button 
            type="submit" 
            className="auth-button"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        
        <div className="auth-footer">
          Don't have an account?{' '}
          <Link href="/signup" className="auth-link">
            Sign Up
          </Link>
        </div>
      </div>
      
      <style jsx global>{`
        body {
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #333;
        }
        
        .auth-container {
          width: 100%;
          max-width: 450px;
          padding: 2rem;
        }
        
        .auth-card {
          background: white;
          border-radius: 10px;
          padding: 2.5rem;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
        }
        
        .auth-logo {
          text-align: center;
          margin-bottom: 1.5rem;
        }
        
        .auth-logo h1 {
          color: #f84464;
          margin: 0;
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        
        h2 {
          text-align: center;
          color: #333;
          margin-bottom: 1.5rem;
          font-size: 1.75rem;
        }
        
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-bottom: 1.5rem;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .form-group label {
          font-weight: 500;
          color: #333;
          font-size: 0.95rem;
        }
        
        .form-group input {
          padding: 0.85rem;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 1rem;
          transition: border-color 0.3s;
        }
        
        .form-group input:focus {
          outline: none;
          border-color: #f84464;
          box-shadow: 0 0 0 2px rgba(248, 68, 100, 0.2);
        }
        
        .auth-button {
          background-color: #f84464;
          color: white;
          border: none;
          padding: 1rem;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s;
          margin-top: 1rem;
        }
        
        .auth-button:hover:not(:disabled) {
          background-color: #e63a5a;
        }
        
        .auth-button:active:not(:disabled) {
          transform: translateY(1px);
        }
        
        .auth-button:disabled {
          background-color: #f8a1b0;
          cursor: not-allowed;
        }
        
        .error-message {
          background-color: #ffebee;
          color: #c62828;
          padding: 0.75rem 1rem;
          border-radius: 5px;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          border-left: 4px solid #c62828;
        }
        
        .auth-footer {
          text-align: center;
          color: #666;
          font-size: 0.95rem;
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid #eee;
        }
        
        .auth-link {
          color: #f84464;
          text-decoration: none;
          font-weight: 500;
          margin-left: 0.25rem;
        }
        
        .auth-link:hover {
          text-decoration: underline;
        }
        
        @media (max-width: 480px) {
          .auth-container {
            padding: 1rem;
          }
          
          .auth-card {
            padding: 1.5rem;
          }
          
          .auth-logo h1 {
            font-size: 2rem;
          }
          
          h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
