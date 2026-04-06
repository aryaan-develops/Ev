"use client";

import React, { useState, useEffect } from "react";
import { IProduct } from "@/models/Product";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import BuyModal from "./BuyModal";

export default function ProductCard({ product }: { product: IProduct & { _id: string } }) {
  const { addToCart } = useCart();
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  const [formattedPrice, setFormattedPrice] = useState<string>("");

  useEffect(() => {
    setFormattedPrice(product.price.toLocaleString());
  }, [product.price]);

  return (
    <div className="product-card">
      <Link href={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} className="product-image" />
      </Link>
      <div className="product-info">
        <Link href={`/product/${product._id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{product.category}</p>
        <p className="product-price">Rs. {formattedPrice || product.price}/-</p>
        <div className="product-actions" style={{ gap: '0.5rem' }}>
          <button 
            className="btn btn-primary" 
            style={{ flex: 1, padding: "0.6rem 1rem", fontSize: "0.8rem", borderRadius: '0.5rem' }}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <button 
            className="btn btn-outline" 
            style={{ flex: 1, padding: "0.6rem 1rem", fontSize: "0.8rem", borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)' }}
            onClick={() => setIsBuyModalOpen(true)}
          >
            Buy Now
          </button>
        </div>
      </div>
      <BuyModal product={product} isOpen={isBuyModalOpen} onClose={() => setIsBuyModalOpen(false)} />
    </div>
  );
}
