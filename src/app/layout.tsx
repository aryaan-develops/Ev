import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EV Shop | Premium Electric Vehicles",
  description: "Experience the future of mobility with our premium collection of electric vehicles, cycles, and scooties.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <header>
          <div className="container nav-container">
            <nav>
              <div className="logo">
                EV <span>SHOP</span>
              </div>
              <ul className="nav-links">
                <li><a href="/" className="nav-link active">Home</a></li>
                <li><a href="/shop" className="nav-link">Shop</a></li>
                <li><a href="/about" className="nav-link">About</a></li>
                <li><a href="/contact" className="nav-link">Contact</a></li>
              </ul>
              <div className="nav-icons">
                <div className="nav-icon-container">
                  <img src="https://cdn-icons-png.flaticon.com/512/1077/1077063.png" alt="User" className="nav-icon" />
                </div>
                <div className="nav-icon-container">
                  <img src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png" alt="Cart" className="nav-icon" />
                </div>
              </div>
            </nav>
          </div>
        </header>
        {children}
        <footer>
          <div className="container">
            <div className="footer-grid">
              <div className="footer-widget">
                <div className="logo" style={{ marginBottom: '1.5rem' }}>
                  EV <span>SHOP</span>
                </div>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  The premier destination for high-performance electric vehicles. We are committed to a sustainable future through innovation and elegance.
                </p>
                <div className="social-links">
                  <div className="social-icon">F</div>
                  <div className="social-icon">X</div>
                  <div className="social-icon">I</div>
                </div>
              </div>
              <div className="footer-widget">
                <h3>Shop</h3>
                <ul className="footer-links">
                  <li><a href="/shop">All Products</a></li>
                  <li><a href="/category/cars">EV Cars</a></li>
                  <li><a href="/category/bikes">EV Bikes</a></li>
                  <li><a href="/category/cycles">EV Cycles</a></li>
                </ul>
              </div>
              <div className="footer-widget">
                <h3>Support</h3>
                <ul className="footer-links">
                  <li><a href="/contact">Contact Us</a></li>
                  <li><a href="/refund">Refund Policy</a></li>
                  <li><a href="/terms">Terms of Service</a></li>
                  <li><a href="/faq">FAQs</a></li>
                </ul>
              </div>
              <div className="footer-widget">
                <h3>Newsletter</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                  Stay updated with our latest EV arrivals and exclusive offers.
                </p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input type="email" placeholder="Email address" style={{ 
                    background: 'var(--secondary)', 
                    border: '1px solid var(--card-border)',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    color: '#fff',
                    flex: 1
                  }} />
                  <button className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>Join</button>
                </div>
              </div>
            </div>
            <div style={{ 
              paddingTop: '2rem', 
              textAlign: 'center', 
              color: 'var(--text-muted)', 
              fontSize: '0.8rem',
              borderTop: '1px solid var(--card-border)'
            }}>
              &copy; {new Date().getFullYear()} EV SHOP Online Store. All Rights Reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
