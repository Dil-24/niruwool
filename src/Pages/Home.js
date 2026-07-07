import "../styles/main.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="home">
      <div className="home-content">
        <h1> Niruwool Crochet Creations</h1>
        <h4>From our hands to your heart..</h4>
        <p>
          Welcome to <span className="brand">Niruwool</span> – your destination for
          elegant, handmade crochet products crafted with care and passion.
        </p>

        <div className="home-buttons">
          <div className="home-buttons">
        <Link to="/items" className="primary-btn">
          Explore Our Collection
        </Link>
        <Link to="/about" className="secondary-btn">
          Learn More
        </Link>
        </div>
        </div>
        
      </div>
      <div className="home-image">
        {/* Placeholder for image */}
        <img
          src="bg4.png"
          alt="Handmade Crochet"
        />
      </div>
    </section>
  );
};

export default Home;
