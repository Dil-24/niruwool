import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      {/* CSS Animations කොටස කෙලින්ම Component එක ඇතුලටම Inject කලා */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        @keyframes blobMorph {
          0% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; }
          50% { border-radius: 70% 30% 52% 48% / 60% 40% 60% 40%; }
          100% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; }
        }
        @keyframes pulseGlow {
          0% { opacity: 0.6; }
          50% { opacity: 0.9; }
          100% { opacity: 0.6; }
        }
      `}</style>

      <section className="home" style={homeSectionStyle}>
        
        {/* පසුබිම තවත් Dynamic කරන්න දාපු AI Neon Glow Blobs දෙකක් */}
        <div style={glowBlob1}></div>
        <div style={glowBlob2}></div>

        {/* වම් පස අකුරු සහ විස්තර (Glassmorphism Card) */}
        <div className="home-content" style={glassCardStyle}>
          <h1 style={mainTitleStyle}>
            Niruwool <span style={gradientTextStyle}>Crochet</span> Creations
          </h1>
          <h4 className="home-tagline" style={taglineStyle}>
            From our hands to your heart...
          </h4>
          <p style={descriptionStyle}>
            Welcome to <span style={{ color: "#e84393", fontWeight: "700" }}>Niruwool</span> – 
            your premium destination for elegant, handmade luxury crochet products, 
            crafted with modern precision, pure care, and endless passion.
          </p>

          <div className="home-buttons" style={buttonGroupStyle}>
            <Link 
              to="/items" 
              className="primary-btn" 
              style={primaryBtnStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(232, 67, 147, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(232, 67, 147, 0.3)";
              }}
            >
              Explore Collection
            </Link>
            
            <Link 
  to="/about" 
  className="secondary-btn" 
  style={secondaryBtnStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-3px)";
    e.currentTarget.style.background = "rgba(0, 0, 0, 0.05)"; // Mouse එක උඩට ගියාම සියුම් අළු පාටක් වෙනවා
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.background = "transparent"; // සාමාන්‍ය වෙලාවට පසුබිම Transparent
  }}
>
  Learn More
</Link>
          </div>
        </div>
        
        {/* දකුණු පස රූපය (Floating & Blob Morphing) */}
        <div className="home-image" style={imageContainerStyle}>
          <div style={blobWrapperStyle}>
            <img 
              src="bg4.png" 
              alt="Handmade Crochet Portfolio" 
              style={imgStyle} 
              onError={(e) => {
                // රූපය නැතිනම් පෙනෙන ලස්සන AI Placeholder එකක්
                e.target.style.display = 'none';
                e.target.parentNode.style.background = 'linear-gradient(135deg, #e84393, #6b3e2e)';
              }}
            />
          </div>
        </div>
        
      </section>
    </>
  );
};

// ===== වෘත්තීය AI පෙනුම සඳහා Inline Styles =====
const homeSectionStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "80px 8%",
  minHeight: "80vh",
  backgroundColor: "#ece6e6", // Modern Dark AI Theme එකක් (නැතහොත් #fffcfd ලෙස Light කළ හැක)
  color: "#080808",
  position: "relative",
  overflow: "hidden",
  flexWrap: "wrap",
  gap: "40px"
};

// AI Glow Effects
const glowBlob1 = {
  position: "absolute",
  top: "10%",
  left: "5%",
  width: "300px",
  height: "300px",
  background: "radial-gradient(circle, rgba(232,67,147,0.15) 0%, rgba(0,0,0,0) 70%)",
  zIndex: 1,
  animation: "pulseGlow 6s infinite ease-in-out"
};

const glowBlob2 = {
  position: "absolute",
  bottom: "10%",
  right: "10%",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle, rgba(107,62,46,0.2) 0%, rgba(0,0,0,0) 70%)",
  zIndex: 1,
  animation: "pulseGlow 8s infinite ease-in-out"
};

// Glassmorphism Card Style
const glassCardStyle = {
  flex: "1",
  minWidth: "320px",
  background: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(12px)",
  webkitBackdropFilter: "blur(12px)",
  padding: "40px",
  borderRadius: "24px",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.3)",
  zIndex: 2,
  textAlign: "left"
};

const mainTitleStyle = {
  fontSize: "48px",
  fontWeight: "800",
  lineHeight: "1.2",
  marginBottom: "15px",
  letterSpacing: "-1px"
};

const gradientTextStyle = {
  background: "linear-gradient(135deg, #e84393 0%, #ff7675 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const taglineStyle = {
  fontSize: "18px",
  color: "#080808",
  fontWeight: "400",
  fontStyle: "italic",
  marginBottom: "25px",
  opacity: 0.9
};

const descriptionStyle = {
  fontSize: "16px",
  color: "#080808",
  lineHeight: "1.7",
  marginBottom: "35px"
};

const buttonGroupStyle = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap"
};

// Buttons with AI Neon Glow Style
const primaryBtnStyle = {
  padding: "13px 28px",
  background: "linear-gradient(135deg, #f1962e 0%, #bd5f08 100%)",
  color: "white",
  textDecoration: "none",
  borderRadius: "30px",
  fontWeight: "600",
  fontSize: "15px",
  boxShadow: "0 4px 15px rgba(232, 67, 147, 0.3)",
  transition: "all 0.3s ease",
  display: "inline-block"
};

const secondaryBtnStyle = {
  padding: "13px 28px",
  background: "transparent",          // Background එක transparent කලා
  color: "#080808",                  // අකුරු කළු කලා
  textDecoration: "none",
  borderRadius: "30px",
  fontWeight: "600",
  fontSize: "15px",
  border: "2px solid #080808",       // Border එක පැහැදිලි කළු පාට කලා (2px bold)
  transition: "all 0.3s ease",
  display: "inline-block"
};

// Image Containers with Floating and Morphing Effects
const imageContainerStyle = {
  flex: "1",
  minWidth: "320px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 2,
  animation: "float 6s infinite ease-in-out"
};

const blobWrapperStyle = {
  width: "380px",
  height: "380px",
  background: "linear-gradient(135deg, rgba(240, 233, 236, 0.2) 0%, rgba(228, 219, 216, 0.2) 100%)",
  animation: "blobMorph 8s infinite ease-in-out",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
  border: "2px solid rgba(255, 255, 255, 0.1)",
  boxShadow: "0 15px 35px rgba(232, 67, 147, 0.15)"
};

const imgStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  transition: "transform 0.5s ease"
};

export default Home;
