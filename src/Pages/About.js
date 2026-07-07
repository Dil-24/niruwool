import "../styles/main.css";

const About = () => {
  return (
    <section className="about">
      <div className="about-content">
        <h2> About <span className="brand">Niruwool</span></h2>
        <p>
          NiruWool is a handmade crochet business dedicated to creating
          high-quality, elegant, and sustainable crochet products. Each piece
          is carefully crafted to bring warmth, charm, and beauty into your life.
        </p>
        <p>
          Our mission is to combine tradition with creativity, ensuring every
          crochet item you receive is unique and made with love.
        </p>
      </div>
      <div className="about-image">
        <img
          src="About.png"
          alt="Handmade Crochet"
        />
      </div>
    </section>
  );
};

export default About;
