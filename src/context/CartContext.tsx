"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CartContextType {
  cart: any[];
  addToCart: (product: any) => void;
  isPaymentModalOpen: boolean;
  openPaymentModal: () => void;
  closePaymentModal: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<any[]>([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const addToCart = (product: any) => {
    setCart((prev) => [...prev, product]);
    alert(`${product.name} added to cart!`);
  };

  const openPaymentModal = () => setIsPaymentModalOpen(true);
  const closePaymentModal = () => setIsPaymentModalOpen(false);

  return (
    <CartContext.Provider value={{ cart, addToCart, isPaymentModalOpen, openPaymentModal, closePaymentModal }}>
      {children}
      {isPaymentModalOpen && (
        <div className="modal-overlay" onClick={closePaymentModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closePaymentModal}>×</button>
            <h2 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Checkout Security</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Safe & Secure Payment Gateway</p>
            
            <form onSubmit={(e) => { e.preventDefault(); alert('Payment Successful! (Demo)'); closePaymentModal(); }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Card Number</label>
                <input type="text" placeholder="#### #### #### ####" style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '1rem', borderRadius: '0.75rem', color: '#fff' }} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Expiry</label>
                  <input type="text" placeholder="MM/YY" style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '1rem', borderRadius: '0.75rem', color: '#fff' }} required />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>CVV</label>
                  <input type="text" placeholder="###" style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '1rem', borderRadius: '0.75rem', color: '#fff' }} required />
                </div>
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }}>Pay Now</button>
            </form>
            
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', opacity: 0.5 }}>
              <img src="https://cdn-icons-png.flaticon.com/512/349/349221.png" width="40" alt="Visa" />
              <img src="https://cdn-icons-png.flaticon.com/512/349/349228.png" width="40" alt="Mastercard" />
              <img src="https://cdn-icons-png.flaticon.com/512/349/349230.png" width="40" alt="Paypal" />
            </div>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
