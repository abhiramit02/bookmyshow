import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

const SignupPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    
    try {
      // In a real app, you would make an API call to your authentication service
      // For demo purposes, we'll simulate a successful signup after a short delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Store user session (in a real app, you'd use proper session management)
      localStorage.setItem('bms_user', JSON.stringify({ 
        name: formData.name,
        email: formData.email 
      }));
      
      // Redirect to home page
      router.push('/');
    } catch (err) {
      setError('An error occurred during signup. Please try again.');
      console.error('Signup error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <Head>
        <title>Sign Up - BookMyShow</title>
      </Head>
      
      <div className="auth-card">
        <div className="auth-logo">
          <h1>BookMyShow</h1>
        </div>
        
        <h2>Create Account</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              disabled={isLoading}
            />
          </div>
          
          <button 
            type="submit" 
            className="auth-button"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        
        <div className="auth-footer">
          Already have an account?{' '}
          <Link href="/login" className="auth-link">
            Sign In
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
          padding: 0.9rem;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s, transform 0.2s;
          margin-top: 0.5rem;
        }
        
        .auth-button:hover:not(:disabled) {
          background-color: #e63a5a;
          transform: translateY(-1px);
        }
        
        .auth-button:active:not(:disabled) {
          transform: translateY(0);
        }
        
        .auth-button:disabled {
          background-color: #f8a1b0;
          cursor: not-allowed;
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
        
        .error-message {
          background-color: #ffebee;
          color: #c62828;
          padding: 0.75rem 1rem;
          border-radius: 5px;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          border-left: 4px solid #c62828;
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

export default SignupPage;
