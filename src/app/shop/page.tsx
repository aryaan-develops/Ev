import dbConnect from "@/lib/mongodb";
import Product, { IProduct } from "@/models/Product";
import ProductCard from "@/components/ProductCard";

async function getProducts() {
  await dbConnect();
  const products = await Product.find({}).lean();
  return JSON.parse(JSON.stringify(products));
}

export default async function Shop() {
  const products: (IProduct & { _id: string })[] = await getProducts();
  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <main className="container" style={{ padding: "5rem 0" }}>
      <div className="section-heading">
        <span className="section-tag">Explore Our Range</span>
        <h2 className="section-title">The Full Collection</h2>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', overflowX: 'auto', paddingBottom: '1rem' }}>
        {categories.map((cat) => (
          <button key={cat} style={{ 
            background: cat === 'All' ? 'var(--primary)' : 'var(--secondary)', 
            color: cat === 'All' ? 'var(--background)' : '#fff',
            border: 'none',
            padding: '0.6rem 1.5rem',
            borderRadius: '50px',
            fontSize: '0.9rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            {cat}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </main>
  );
}
