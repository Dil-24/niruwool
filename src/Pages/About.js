import { useState, useEffect } from "react";

const About = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const values = [
    { title: "100% Handmade", desc: "Each item is woven meticulously by hand with undivided attention and supreme care." },
    { title: "Premium Quality", desc: "Crafted using handpicked top-tier materials like Milk Cotton, Polyester Cord, and T-shirt Yarn." },
    { title: "Modern Designs", desc: "Combining classic, time-tested crochet traditions with today's trending, luxury fashion aesthetics." }
  ];

  return (
    <>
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
        
        <div style={glowBlobLeft}></div>
        <div style={glowBlobRight}></div>

        <div style={{
          ...containerStyle,
          flexDirection: isMobile ? "column" : "row",
          gap: isMobile ? "30px" : "50px",
          padding: isMobile ? "20px 15px" : "0 5%", // දෙපැත්තෙන් Screen එකට තද වෙන එක නැවැත්තුවා
        }}>
          
          {/* වම් පස: විස්තර ඇතුළත් Glassmorphism Card එක */}
          <div className="about-content" style={{
            ...glassCardStyle,
            padding: isMobile ? "30px 20px" : "45px",
            textAlign: isMobile ? "center" : "left",
          }}>
            <h2 style={{
              ...titleStyle,
              fontSize: isMobile ? "32px" : "40px",
              marginBottom: isMobile ? "15px" : "25px",
            }}>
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

            {/* Core Values Layout */}
            <div style={{
              ...valuesGridStyle,
              gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))",
              textAlign: "left",
            }}>
              {values.map((val, idx) => (
                <div key={idx} style={valueCardStyle}>
                  <h4 style={valueTitleStyle}>{val.title}</h4>
                  <p style={valueDescStyle}>{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* දකුණු පස: රූපය (Phone එකේදී ලස්සනට පල්ලෙහායින් මැදට එනවා) */}
          <div className="about-image" style={{
            ...imageContainerStyle,
            width: isMobile ? "100%" : "auto",
          }}>
            <div style={{
              ...imageWrapperStyle,
              width: isMobile ? "260px" : "340px",
              height: isMobile ? "260px" : "340px",
            }}>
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

// ===== Styles Object =====
const aboutSectionStyle = {
  backgroundColor: "#ece6e6", 
  color: "#080808",
  position: "relative",
  overflow: "hidden",
  minHeight: "85vh",
  display: "flex",
  alignItems: "center",
  padding: "40px 0"
};

const containerStyle = {
  maxWidth: "1300px",
  margin: "0 auto",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  width: "100%",
  zIndex: 2
};

const glowBlobLeft = {
  position: "absolute",
  bottom: "-5%",
  left: "-5%",
  width: "350px",
  height: "350px",
  background: "radial-gradient(circle, rgba(107,62,46,0.12) 0%, rgba(0,0,0,0) 70%)",
  zIndex: 1,
  animation: "glowPulse 7s infinite ease-in-out"
};

const glowBlobRight = {
  position: "absolute",
  top: "-5%",
  right: "-5%",
  width: "350px",
  height: "350px",
  background: "radial-gradient(circle, rgba(232,67,147,0.1) 0%, rgba(0,0,0,0) 70%)",
  zIndex: 1,
  animation: "glowPulse 5s infinite ease-in-out"
};

// 🌟 මෙන්න මේකයි Home එකේ වගේ කොටුවක් ගන්න වෙනස් කලේ:
const glassCardStyle = {
  flex: "1.2",
  minWidth: "280px",
  background: "rgba(255, 255, 255, 0.45)", // සුදු පාට පසුබිම තරමක් වැඩි කළා මතු වෙන්න
  backdropFilter: "blur(20px)",
  webkitBackdropFilter: "blur(20px)",
  borderRadius: "32px", // Home එකේ වගේම ලස්සන වටකුරු දාර
  border: "1px solid rgba(255, 255, 255, 0.7)", // පැහැදිලි සුදු බෝඩර් එකක් දැම්මා
  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.04)", // සියුම් shadow එකක්
};

const titleStyle = {
  fontWeight: "800",
  letterSpacing: "-0.5px"
};

const gradientTextStyle = {
  background: "linear-gradient(135deg, #e84393 0%, #ff7675 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const pStyle = {
  fontSize: "15px",
  color: "#2d3436", // කියවීමේ පහසුව සඳහා තද අළු පාටක් කළා
  lineHeight: "1.7",
  marginBottom: "20px"
};

const valuesGridStyle = {
  display: "grid",
  gap: "15px",
  marginTop: "30px",
  borderTop: "1px solid rgba(0, 0, 0, 0.06)",
  paddingTop: "20px"
};

const valueCardStyle = {
  background: "rgba(255, 255, 255, 0.6)", // කුඩා කාඩ්පත් ලස්සනට කැපී පෙනෙන්න හැදුවා
  padding: "15px",
  borderRadius: "16px",
  border: "1px solid rgba(255, 255, 255, 0.5)",
  boxShadow: "0 4px 12px rgba(0,0,0,0.01)"
};

const valueTitleStyle = {
  fontSize: "15px",
  color: "#e84393", // Title එක Crochet කියන තේමාවට මැච් වෙන්න Pink කළා
  margin: "0 0 6px 0",
  fontWeight: "700"
};

const valueDescStyle = {
  fontSize: "13px",
  color: "#4a4a4a",
  lineHeight: "1.5",
  margin: 0
};

const imageContainerStyle = {
  flex: "0.8",
  minWidth: "280px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  animation: "floatAbout 5s infinite ease-in-out"
};

const imageWrapperStyle = {
  position: "relative",
  borderRadius: "32px",
  padding: "8px",
  background: "rgba(255, 255, 255, 0.4)",
  border: "1px solid rgba(255, 255, 255, 0.7)",
  boxShadow: "0 15px 35px rgba(0, 0, 0, 0.03)",
  overflow: "hidden",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const imgStyle = {
  width: "100%",
  height: "100%",
  borderRadius: "24px",
  objectFit: "cover"
};

export default About;
