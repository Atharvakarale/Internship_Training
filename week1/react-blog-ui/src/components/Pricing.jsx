export default function Pricing() {
  return (
    <section className="pricing">
      <h2>Our Pricing</h2>

      <div className="pricing-cards">
        <div className="card">
          <h3>Basic</h3>
          <p className="price">₹0</p>
          <p>Beginner friendly</p>
          <button>Start Free</button>
        </div>

        <div className="card popular">
          <h3>Pro</h3>
          <p className="price">₹499</p>
          <p>Best for interns</p>
          <button>Buy Now</button>
        </div>

        <div className="card">
          <h3>Enterprise</h3>
          <p className="price">₹1999</p>
          <p>For teams</p>
          <button>Contact Us</button>
        </div>
      </div>
    </section>
  )
}
