"use client";

import React, { useState } from "react";
import { IProduct } from "@/models/Product";

interface BuyModalProps {
  product: IProduct;
  isOpen: boolean;
  onClose: () => void;
}

export default function BuyModal({ product, isOpen, onClose }: BuyModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleBuy = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        {!isSuccess ? (
          <>
            <h2 className="section-title" style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Checkout</h2>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", alignItems: "center" }}>
              <img src={product.image} alt={product.name} style={{ width: "80px", borderRadius: "0.5rem" }} />
              <div>
                <h3 style={{ marginBottom: "0.25rem" }}>{product.name}</h3>
                <p style={{ color: "var(--primary)", fontWeight: "700" }}>Rs. {product.price.toLocaleString()}/-</p>
              </div>
            </div>

            <form onSubmit={handleBuy}>
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>Full Name</label>
                <input 
                   type="text" 
                   required
                   placeholder="John Doe"
                   style={{ width: "100%", background: "var(--secondary)", border: "1px solid var(--card-border)", padding: "1rem", borderRadius: "0.75rem", color: "#fff" }} 
                />
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>Email Address</label>
                <input 
                   type="email" 
                   required
                   placeholder="john@example.com"
                   style={{ width: "100%", background: "var(--secondary)", border: "1px solid var(--card-border)", padding: "1rem", borderRadius: "0.75rem", color: "#fff" }} 
                />
              </div>
              
              <div style={{ marginBottom: "2rem" }}>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1rem" }}>By clicking "Confirm Order", you agree to our dummy terms and conditions.</p>
                <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={isProcessing}>
                  {isProcessing ? "Processing..." : "Confirm Order"}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "2rem 0" }}>
             <div style={{ width: "60px", height: "60px", background: "var(--primary)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "var(--background)", fontSize: "2rem", fontWeight: "bold" }}>✓</div>
             <h2 style={{ marginBottom: "1rem" }}>Order Placed!</h2>
             <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>Thank you for your interest in the {product.name}. Our team will contact you shortly.</p>
             <button onClick={onClose} className="btn btn-outline" style={{ width: "100%" }}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
