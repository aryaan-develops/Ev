import dbConnect from "@/lib/mongodb";
import Product, { IProduct } from "@/models/Product";
import ProductCard from "@/components/ProductCard";

async function getProducts() {
  await dbConnect();
  
  // Seed initial products if collection is empty
  const count = await Product.countDocuments();
  const initialProducts = [
    { name: "TATA Punch EV", price: 600000, category: "Cars", image: "/images/tata-punch.png", description: "The most rugged EV in India.", isTrending: true, isRecommended: true },
    { name: "Electric Scooty", price: 65000, category: "Scooter", image: "/images/electric-scooter.png", description: "Efficient and stylish for city rides.", isTrending: true, isRecommended: true },
    { name: "Silver Scooty", price: 70000, category: "Scooter", image: "/images/electric-scooter.png", description: "The most premium scooter in silver finish.", isTrending: false, isRecommended: true },
    { name: "Electric Bike", price: 88000, category: "Bike", image: "/images/electric-scooter.png", description: "High-performance electric bike for urban riders.", isTrending: true, isRecommended: false },
    { name: "Electric Road Cycle", price: 32000, category: "Cycle", image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2072&auto=format&fit=crop", description: "Lightweight and efficient cycle for commuting.", isTrending: false, isRecommended: true },
    { name: "E-Rickshaw", price: 52000, category: "Commercial", image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2072&auto=format&fit=crop", description: "Eco-friendly rickshaw for modern mobility.", isTrending: true, isRecommended: true },
  ];

  if (count === 0) {
    await Product.insertMany(initialProducts);
  } else {
    // Update existing products with new image paths if they match names
    for (const p of initialProducts) {
      await Product.updateOne({ name: p.name }, { $set: { image: p.image } });
    }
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
        <div className="hero-bg-accent"></div>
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

      <section className="container relative overflow-hidden">
        <div className="gradient-circle circle-tl"></div>
        <div className="section-heading">
          <span className="section-tag">Hot & Trending</span>
          <h2 className="section-title">Trending Now</h2>
        </div>
        <div className="product-grid">
          {trending.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      <div className="container" style={{ margin: "5rem auto" }}>
        <div className="banner">
           <div className="gradient-circle circle-br"></div>
          <div>
            <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Eco-Friendly & Powerful</h2>
            <p style={{ color: "var(--text-muted)", maxWidth: "500px" }}>Save up to 80% on fuel costs while contributing to a greener planet. Our EV collection offers unmatched efficiency.</p>
          </div>
          <button className="btn btn-primary">Our Collections</button>
        </div>
      </div>

      <section className="container relative overflow-hidden">
        <div className="gradient-circle circle-tr"></div>
        <div className="section-heading">
          <span className="section-tag">For You</span>
          <h2 className="section-title">Recommended Products</h2>
        </div>
        <div className="product-grid">
          {recommended.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
