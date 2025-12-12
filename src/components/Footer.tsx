export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #e5e5e5', marginTop: 32 }}>
      <div className="container" style={{ padding: '16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="badge">OFFICIAL STORE ROCKBROS</span>
        <small style={{ color: 'var(--muted)' }}>© 2025 ROCKBROS Bolivia</small>
      </div>
    </footer>
  );
}
