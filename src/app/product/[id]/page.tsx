import dbConnect from "@/lib/mongodb";
import Product, { IProduct } from "@/models/Product";
import Link from "next/link";

async function getProduct(id: string) {
  try {
    await dbConnect();
    const product = await Product.findById(id).lean();
    if (!product) return null;
    return JSON.parse(JSON.stringify(product));
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function ProductDetails({ params }: { params: { id: string } }) {
  const product: (IProduct & { _id: string }) | null = await getProduct(params.id);

  if (!product) {
    return <main className="container" style={{ padding: "10rem 0", textAlign: 'center' }}>
      <h2>Product Not Found</h2>
      <Link href="/shop" className="btn btn-primary" style={{ marginTop: '2rem' }}>Back to Shop</Link>
    </main>;
  }

  return (
    <main className="container" style={{ padding: "8rem 0" }}>
      <div className="detail-grid">
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '2rem', border: '1px solid var(--card-border)' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
        </div>
        <div>
          <span className="section-tag">{product.category}</span>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontFamily: 'Outfit' }}>{product.name}</h1>
          <p className="product-price" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Rs. {product.price.toLocaleString()}/-</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2.5rem' }}>
            {product.description}
            <br /><br />
            Experience the future of transportation with high-density battery technology, regenerative braking, and smart connectivity.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '3rem' }}>
            <div style={{ padding: '1rem', background: 'var(--secondary)', borderRadius: '1rem', flex: 1, textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Range</span>
              <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>250 km</span>
            </div>
            <div style={{ padding: '1rem', background: 'var(--secondary)', borderRadius: '1rem', flex: 1, textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Charge</span>
              <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>4 Hours</span>
            </div>
            <div style={{ padding: '1rem', background: 'var(--secondary)', borderRadius: '1rem', flex: 1, textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Top Speed</span>
              <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>80 km/h</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button className="btn btn-primary" style={{ flex: 2, padding: '1.2rem' }}>Add to Cart</button>
            <button className="btn" style={{ flex: 1, padding: '1.2rem', border: '1px solid var(--card-border)', background: 'transparent', color: '#fff' }}>Compare</button>
          </div>
        </div>
      </div>
    </main>
  );
}
