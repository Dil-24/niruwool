const About = () => {
  // AI තේමාවට ගැලපෙන වටිනාකම් (Core Values) 3ක් එකතු කළා
  const values = [
    { title: "100% Handmade", desc: "Each item is woven meticulously by hand with undivided attention and supreme care." },
    { title: "Premium Quality", desc: "Crafted using handpicked top-tier materials like Milk Cotton, Polyester Cord, and T-shirt Yarn." },
    { title: "Modern Designs", desc: "Combining classic, time-tested crochet traditions with today's trending, luxury fashion aesthetics." }
  ];

  return (
    <>
      {/* Home එකේ වගේම Floating Animation එකක් මෙතනටත් Inject කළා */}
      <style>{`
        @keyframes floatAbout {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        @keyframes glowPulse {
          0% { opacity: 0.5; }
          50% { opacity: 0.8; }
          100% { opacity: 0.5; }
        }
      `}</style>

      <section className="about" style={aboutSectionStyle}>
        
        {/* පසුබිමේ ඇති AI Neon Glow Blobs */}
        <div style={glowBlobLeft}></div>
        <div style={glowBlobRight}></div>

        <div style={containerStyle}>
          
          {/* වම් පස: විස්තර ඇතුළත් Glassmorphism Card එක */}
          <div className="about-content" style={glassCardStyle}>
            <h2 style={titleStyle}>
              About <span style={gradientTextStyle}>Niruwool</span>
            </h2>
            
            <p style={pStyle}>
              Niruwool is a premium handmade crochet brand dedicated to creating 
              high-quality, elegant, and timeless crochet products. Each piece 
              is carefully crafted to bring warmth, charm, and elite beauty into your lifestyle.
            </p>
            
            <p style={pStyle}>
              Our core mission is to seamlessly combine deep-rooted traditions with modern creativity, 
              ensuring every single item you receive is absolute unique and woven with pure love.
            </p>

            {/* Mini Grid: වටිනාකම් පෙන්වීමට */}
            <div style={valuesGridStyle}>
              {values.map((val, idx) => (
                <div key={idx} style={valueCardStyle}>
                  <h4 style={valueTitleStyle}>{val.title}</h4>
                  <p style={valueDescStyle}>{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* දකුණු පස: රූපය (Floating & Glowing Effect) */}
          <div className="about-image" style={imageContainerStyle}>
            <div style={imageWrapperStyle}>
              <img
                src="About.png"
                alt="Handmade Crochet Crafting"
                style={imgStyle}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentNode.style.background = 'linear-gradient(135deg, #6b3e2e, #e84393)';
                }}
              />
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

// ===== Dark AI Cosmic Theme එක සඳහා Inline Styles =====
const aboutSectionStyle = {
  padding: "80px 0",
  backgroundColor: "#ece6e6", // Home පිටුවේ ඒම Dark පසුබිම
  color: "#080808",
  position: "relative",
  overflow: "hidden",
  minHeight: "85vh",
  display: "flex",
  alignItems: "center"
};

const containerStyle = {
  maxWidth: "1300px",
  margin: "0 auto",
  padding: "0 5%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "50px",
  width: "100%",
  zIndex: 2
};

// Ambient Glow Effect Blobs
const glowBlobLeft = {
  position: "absolute",
  bottom: "-5%",
  left: "-5%",
  width: "350px",
  height: "350px",
  background: "radial-gradient(circle, rgba(107,62,46,0.18) 0%, rgba(0,0,0,0) 70%)",
  zIndex: 1,
  animation: "glowPulse 7s infinite ease-in-out"
};

const glowBlobRight = {
  position: "absolute",
  top: "-5%",
  right: "-5%",
  width: "350px",
  height: "350px",
  background: "radial-gradient(circle, rgba(232,67,147,0.15) 0%, rgba(0,0,0,0) 70%)",
  zIndex: 1,
  animation: "glowPulse 5s infinite ease-in-out"
};

// Glassmorphism Main Box
const glassCardStyle = {
  flex: "1.2",
  minWidth: "320px",
  background: "rgba(255, 255, 255, 0.03)",
  backdropFilter: "blur(14px)",
  webkitBackdropFilter: "blur(14px)",
  padding: "45px",
  borderRadius: "24px",
  border: "1px solid rgba(255, 255, 255, 0.07)",
  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.4)",
  textAlign: "left"
};

const titleStyle = {
  fontSize: "40px",
  fontWeight: "800",
  marginBottom: "25px",
  letterSpacing: "-0.5px"
};

const gradientTextStyle = {
  background: "linear-gradient(135deg, #e84393 0%, #ff7675 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const pStyle = {
  fontSize: "16px",
  color: "#0f0f0f",
  lineHeight: "1.7",
  marginBottom: "20px"
};

// Core Values Grid Layout
const valuesGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginTop: "35px",
  borderTop: "1px solid rgba(10, 10, 10, 0.1)",
  paddingTop: "25px"
};

const valueCardStyle = {
  background: "rgba(255, 255, 255, 0.02)",
  padding: "15px",
  borderRadius: "12px",
  border: "1px solid rgba(17, 17, 17, 0.04)"
};

const valueTitleStyle = {
  fontSize: "15px",
  color: "#0c0c0c",
  margin: "0 0 8px 0",
  fontWeight: "600",
  letterSpacing: "0.3px"
};

const valueDescStyle = {
  fontSize: "13px",
  color: "#0a0a0a",
  lineHeight: "1.5",
  margin: 0
};

// Image Layout
const imageContainerStyle = {
  flex: "0.8",
  minWidth: "320px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  animation: "floatAbout 5s infinite ease-in-out"
};

const imageWrapperStyle = {
  position: "relative",
  borderRadius: "24px",
  padding: "8px",
  background: "linear-gradient(135deg, rgba(107,62,46,0.2) 0%, rgba(232,67,147,0.2) 100%)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  boxShadow: "0 15px 35px rgba(232, 67, 147, 0.1)"
};

const imgStyle = {
  maxWidth: "100%",
  height: "auto",
  borderRadius: "18px",
  display: "block",
  objectFit: "cover"
};

export default About;