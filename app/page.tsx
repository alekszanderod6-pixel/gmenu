export default function HomePage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(to bottom right, #1890ff, #fa8c16)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍽️ FoodHub</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
          Workplace Food Ordering Platform
        </p>
        <p style={{ fontSize: '1rem', opacity: 0.9 }}>
          Coming Soon - Setting Up...
        </p>
      </div>
    </div>
  );
}
