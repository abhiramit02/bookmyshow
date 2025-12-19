import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const userData = JSON.parse(localStorage.getItem('bms_user') || 'null');
    setUser(userData);
    
    // Redirect to login if not on login page and not authenticated
    if (!userData && !router.pathname.startsWith('/login')) {
      router.push('/login');
    } else if (userData && router.pathname === '/login') {
      router.push('/');
    }
    
    setIsLoading(false);
  }, [router.pathname]);

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return <Component {...pageProps} user={user} />;
}

export default MyApp;
