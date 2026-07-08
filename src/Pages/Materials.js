import { FaLeaf, FaPalette, FaTools, FaLayerGroup } from "react-icons/fa";

const Materials = () => {
  // ඔයා සැබෑවටම පාවිච්චි කරන නූල් සහ මෙවලම් වර්ග ඇතුළත් කලා
  const materials = [
    { 
      icon: <FaLeaf />, 
      name: "Milk Cotton Yarn", 
      desc: "Used for soft, high-quality hats, clothing, and cute accessories." 
    },
    { 
      icon: <FaLayerGroup />, 
      name: "Polyester Cord", 
      desc: "Perfect for durable, sturdy, and elegant handmade handbags." 
    },
    { 
      icon: <FaPalette />, 
      name: "T-shirt Yarn", 
      desc: "Ideal for thick, stylish bags and creative pen/pouch holders." 
    },
    { 
      icon: <FaTools />, 
      name: "Premium Crochet Hooks", 
      desc: "Crafted precisely using the best tools for perfect stiches." 
    },
  ];

  return (
    <section className="materials-section" style={sectionStyle}>
      <div className="container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        
        {/* ප්‍රධාන මාතෘකාව */}
        <h2 className="section-title" style={titleStyle}>
          Materials We Use
        </h2>
        <p style={subtitleStyle}>We craft your favorites with love using premium, handpicked materials.</p>
        
        {/* Materials Grid Layout එක */}
        <div className="materials-grid" style={gridStyle}>
          {materials.map((item, index) => (
            <div 
              key={index} 
              className="material-card" 
              style={cardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(232, 67, 147, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.05)";
              }}
            >
              {/* Icon එක රවුමක් ඇතුළත */}
              <div className="material-icon" style={iconContainerStyle}>
                {item.icon}
              </div>
              <h3 style={cardTitleStyle}>{item.name}</h3>
              <p style={cardDescStyle}>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// ===== Inline Styles (ඔයාගේ CSS වලට බාධාවක් නොවී ලස්සන වෙන විදිහට) =====
const sectionStyle = {
  padding: "60px 0",
  backgroundColor: "#fff5f8", // Niruwool බ්‍රෑන්ඩ් එකට ගැලපෙන සැහැල්ලු පින්ක් පසුබිමක්
  textAlign: "center"
};

const titleStyle = {
  fontSize: "32px",
  color: "#2d3436",
  marginBottom: "10px",
  fontWeight: "bold",
  position: "relative"
};

const subtitleStyle = {
  fontSize: "16px",
  color: "#636e72",
  marginBottom: "40px"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "25px",
  marginTop: "20px"
};

const cardStyle = {
  background: "#ffffff",
  padding: "30px 20px",
  borderRadius: "16px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  transition: "all 0.3s ease-in-out",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  border: "1px solid #ffeef2"
};

const iconContainerStyle = {
  fontSize: "28px",
  color: "#e84393", // Niruwool Pink Color එක
  backgroundColor: "#ffeef2",
  width: "65px",
  height: "65px",
  borderRadius: "50%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: "20px"
};

const cardTitleStyle = {
  fontSize: "18px",
  color: "#2d3436",
  marginBottom: "12px",
  fontWeight: "600"
};

const cardDescStyle = {
  fontSize: "14px",
  color: "#636e72",
  lineHeight: "1.5",
  margin: 0
};

export default Materials;