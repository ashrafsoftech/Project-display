import heroImg from "./assets/hero.svg";
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic velit
            laudantium quia a alias officia laboriosam quam! Nostrum, atque
            corrupti!
          </p>
        </div>
        <div className="img-container">
          <img src={heroImg} alt="Hero" className="img" />
        </div>
      </div>
    </section>
  );
};
export default Hero;
