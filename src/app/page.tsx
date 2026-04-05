import dbConnect from "@/lib/mongodb";
import Product, { IProduct } from "@/models/Product";

async function getProducts() {
  await dbConnect();
  
  // Seed initial products if collection is empty
  const count = await Product.countDocuments();
  if (count === 0) {
    const initialProducts = [
      { name: "TATA Punch EV", price: 600000, category: "Cars", image: "https://media.sketchfab.com/models/303108c4a4f849649987820a40236a2e/thumbnails/00c7321e3ca64986878b273708e33005/1024x576.jpeg", description: "The most rugged EV in India.", isTrending: true, isRecommended: true },
      { name: "Electric Scooty", price: 65000, category: "Scooter", image: "https://media.sketchfab.com/models/97022830f32943e0983d894819777556/thumbnails/5a259c402a5c40488665098256565656/1024x576.jpeg", description: "Efficient and stylish for city rides.", isTrending: true, isRecommended: true },
      { name: "Silver Scooty", price: 70000, category: "Scooter", image: "https://media.sketchfab.com/models/6938927892374e289410192837465565/thumbnails/5a259c402a5c40488665098256565656/1024x576.jpeg", description: "The most premium scooter in silver finish.", isTrending: false, isRecommended: true },
      { name: "Electric Bike", price: 88000, category: "Bike", image: "https://media.sketchfab.com/models/ba414008bc814f8ab4f8e65865656565/thumbnails/5a259c402a5c40488665098256565656/1024x576.jpeg", description: "High-performance electric bike for urban riders.", isTrending: true, isRecommended: false },
      { name: "Electric Road Cycle", price: 32000, category: "Cycle", image: "https://media.sketchfab.com/models/ca515008bc814f8ab4f8e65865656565/thumbnails/5a259c402a5c40488665098256565656/1024x576.jpeg", description: "Lightweight and efficient cycle for commuting.", isTrending: false, isRecommended: true },
      { name: "E-Rickshaw", price: 52000, category: "Commercial", image: "https://media.sketchfab.com/models/da616008bc814f8ab4f8e65865656565/thumbnails/5a259c402a5c40488665098256565656/1024x576.jpeg", description: "Eco-friendly rickshaw for modern mobility.", isTrending: true, isRecommended: true },
    ];
    await Product.insertMany(initialProducts);
  }

  const products = await Product.find({}).lean();
  return JSON.parse(JSON.stringify(products));
}

export default async function Home() {
  const products: (IProduct & { _id: string })[] = await getProducts();
  const trending = products.filter(p => p.isTrending);
  const recommended = products.filter(p => p.isRecommended);

  return (
    <main>
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="section-tag animate-up" style={{ color: "var(--primary)" }}>Future of Mobility</span>
          <h1 className="animate-up delay-1">Experience <span>Pure Electric</span> Power</h1>
          <p className="animate-up delay-2">Join the revolution with our range of high-performance electric vehicles designed for efficiency, style, and a sustainable future.</p>
          <div className="animate-up delay-3" style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <button className="btn btn-primary">Start Exploring</button>
            <button className="btn btn-outline">Learn More</button>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="section-heading">
          <span className="section-tag">Hot & Trending</span>
          <h2 className="section-title">Trending Now</h2>
        </div>
        <div className="product-grid">
          {trending.map((product) => (
            <div key={product._id} className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">Rs. {product.price.toLocaleString()}/-</p>
                <div className="product-actions">
                  <button className="btn btn-primary" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}>Add to Cart</button>
                  <a href={`/product/${product._id}`} style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>View Details</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="container" style={{ margin: "5rem auto" }}>
        <div className="banner">
          <div>
            <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Eco-Friendly & Powerful</h2>
            <p style={{ color: "var(--text-muted)", maxWidth: "500px" }}>Save up to 80% on fuel costs while contributing to a greener planet. Our EV collection offers unmatched efficiency.</p>
          </div>
          <button className="btn btn-primary">Our Collections</button>
        </div>
      </div>

      <section className="container">
        <div className="section-heading">
          <span className="section-tag">For You</span>
          <h2 className="section-title">Recommended Products</h2>
        </div>
        <div className="product-grid">
          {recommended.map((product) => (
            <div key={product._id} className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">Rs. {product.price.toLocaleString()}/-</p>
                <div className="product-actions">
                  <button className="btn btn-primary" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}>Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
