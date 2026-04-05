"use client";

import { IProduct } from "@/models/Product";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: IProduct & { _id: string } }) {
  const { addToCart } = useCart();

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
        <p className="product-price">Rs. {product.price.toLocaleString()}/-</p>
        <div className="product-actions">
          <button 
            className="btn btn-primary" 
            style={{ padding: "0.5rem 1.5rem", fontSize: "0.8rem", borderRadius: '0.5rem' }}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <button className="btn" style={{ background: 'transparent', border: '1px solid var(--card-border)', color: '#fff', padding: "0.5rem 1rem", fontSize: "0.8rem", borderRadius: '0.5rem' }}>♥</button>
        </div>
      </div>
    </div>
  );
}
