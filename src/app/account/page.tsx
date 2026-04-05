export default function Account() {
  return (
    <main className="container" style={{ padding: "10rem 0", textAlign: 'center' }}>
      <span className="section-tag">Manage Your Account</span>
      <h1 className="section-title">My Account</h1>
      
      <div style={{ maxWidth: '400px', margin: '4rem auto', background: 'var(--card-bg)', padding: '3rem', borderRadius: '1.5rem', border: '1px solid var(--card-border)' }}>
        <h3 style={{ marginBottom: '2rem' }}>Sign In to your Account</h3>
        <form style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email</label>
            <input type="email" style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '0.5rem', color: '#fff' }} placeholder="user@example.com" />
          </div>
          <div style={{ marginBottom: '2rem' }}>
             <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Password</label>
            <input type="password" style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '0.5rem', color: '#fff' }} placeholder="••••••••" />
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }}>Login</button>
        </form>
        <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Don&apos;t have an account? <a href="#" style={{ color: 'var(--primary)', fontWeight: '600' }}>Sign up</a>
        </p>
      </div>
    </main>
  );
}
