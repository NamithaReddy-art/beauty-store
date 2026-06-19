import hero from "../assets/hero.png";

function HeroSection() {
  const scrollToProducts = () => {
    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Glow Naturally</h1>
        <p>
          Premium skincare and haircare products for
          healthy glowing beauty.
        </p>

        <button onClick={scrollToProducts}>
          Shop Now
        </button>
      </div>

      <div className="hero-image">
        <img src={hero} alt="Beauty Products" />
      </div>
    </section>
  );
}

export default HeroSection;