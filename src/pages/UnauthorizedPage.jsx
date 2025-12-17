import { Link } from 'react-router-dom';

export const UnauthorizedPage = () => {

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '100px auto', 
      textAlign: 'center',
      padding: '20px' 
    }}>
      <h1 style={{ fontSize: '48px', color: '#dc3545' }}>403</h1>
      <h2>Unauthorized Access</h2>
      <p>You don't have permission to access this page.</p>
      <Link 
        to="/" 
        style={{
          display: 'inline-block',
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px'
        }}
      >
        Go to Home
      </Link>
    </div>
  );
};