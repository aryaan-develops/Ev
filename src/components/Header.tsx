"use client";

import { useCart } from "@/context/CartContext";

export default function Header() {
  const { cart, openPaymentModal } = useCart();

  return (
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
            <div className="nav-icon-container" style={{ position: 'relative', cursor: 'pointer' }} onClick={openPaymentModal}>
              <img src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png" alt="Cart" className="nav-icon" />
              {cart.length > 0 && (
                <span style={{ 
                  position: 'absolute', 
                  top: '-5px', 
                  right: '-5px', 
                  background: 'var(--primary)', 
                  color: 'var(--background)', 
                  fontSize: '0.7rem', 
                  fontWeight: 'bold',
                  padding: '2px 6px',
                  borderRadius: '50%'
                }}>
                  {cart.length}
                </span>
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
