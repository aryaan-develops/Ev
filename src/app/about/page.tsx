export default function About() {
  return (
    <main className="container" style={{ padding: "8rem 0" }}>
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <span className="section-tag">Our Mission</span>
        <h1 className="section-title" style={{ fontSize: "3.5rem" }}>Accelerating the Transition to Sustainable Energy</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center", marginBottom: "8rem" }}>
        <div>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>Empowering the Future of Transportation</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: "1.8", marginBottom: "2rem" }}>
            EV Shop was founded on a simple principle: that the future of mobility is electric. We are more than just an online store; we are a hub for the electric vehicle revolution.
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: "1.8", marginBottom: "2.5rem" }}>
            From high-performance electric cycles for city commuters to rugged electric SUVs like the TATA Punch EV, we curate only the best electric transport solutions available in the market.
          </p>
          <button className="btn btn-primary">Join the Revolution</button>
        </div>
        <div style={{ borderRadius: "2rem", overflow: "hidden", border: "1px solid var(--card-border)" }}>
          <img 
            src="https://media.sketchfab.com/models/e710672e87904e5d8948192837465565/thumbnails/5a259c402a5c40488665098256565656/1024x576.jpeg" 
            alt="About us" 
            style={{ width: "100%", display: "block" }} 
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "3rem", textAlign: "center" }}>
        <div style={{ padding: "3rem", background: "var(--card-bg)", borderRadius: "2rem", border: "1px solid var(--card-border)" }}>
          <div style={{ fontSize: "2.5rem", color: "var(--primary)", marginBottom: "1rem" }}>98%</div>
          <h3 style={{ marginBottom: "1rem" }}>Customer Satisfaction</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Our commitment to quality ensures our customers are always delighted with their transition to electric.</p>
        </div>
        <div style={{ padding: "3rem", background: "var(--card-bg)", borderRadius: "2rem", border: "1px solid var(--card-border)" }}>
          <div style={{ fontSize: "2.5rem", color: "var(--primary)", marginBottom: "1rem" }}>15k+</div>
          <h3 style={{ marginBottom: "1rem" }}>EVs Delivered</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>We have successfully helped over 15,000 customers find their perfect electric transport solution.</p>
        </div>
        <div style={{ padding: "3rem", background: "var(--card-bg)", borderRadius: "2rem", border: "1px solid var(--card-border)" }}>
          <div style={{ fontSize: "2.5rem", color: "var(--primary)", marginBottom: "1rem" }}>24/7</div>
          <h3 style={{ marginBottom: "1rem" }}>Support</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Transitioning to electric can be complex. Our team is available 24/7 to guide you through every step.</p>
        </div>
      </div>
    </main>
  );
}
