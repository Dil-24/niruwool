import { useState } from "react";

const ProductCard = ({ image, name, price }) => {
  const [isOpen, setIsOpen] = useState(false); // Image Popup එකට
  const [isBuyNowOpen, setIsBuyNowOpen] = useState(false); // Buy Now Popup එකට

  // WhatsApp එකට dynamic මැසේජ් එකක් හදන function එක
  const handleWhatsAppClick = () => {
    const phoneNumber = "94711457936"; // ඔයාගේ WhatsApp අංකය (International format)
    const message = `Hi Niruwool, I would like to get more details about this item:\n\n📌 Item Name: ${name}\n💰 Price: Rs. ${price}\n\n(I will attach the screenshot below)`;
    
    // URL එක හරියටම සකස් කරලා නව tab එකක open කරනවා
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    setIsBuyNowOpen(false); // Popup එක වහනවා
  };

  return (
    <>
      <div className="card product-card">
        <img
          src={image}
          alt={name}
          className="product-img"
          onClick={() => setIsOpen(true)}
        />

        <h3>{name}</h3>
        <p className="price">Rs. {price}</p>
        
        {/* Buy Now Click කරාම අපේ ලස්සන Popup එක open වෙනවා */}
        <button className="primary-btn" onClick={() => setIsBuyNowOpen(true)}>
          Buy Now
        </button>
      </div>

      {/* 1. IMAGE POPUP (ඔයා කලින් හදපු එක) */}
      {isOpen && (
        <div className="image-modal" onClick={() => setIsOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={image} alt={name} />
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>
        </div>
      )}

      {/* 2. CUSTOM LKR BUY NOW POPUP MODAL */}
      {isBuyNowOpen && (
        <div className="image-modal" onClick={() => setIsBuyNowOpen(false)} style={modalOverlayStyle}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={modalContentStyle}>
            <button className="close-btn" onClick={() => setIsBuyNowOpen(false)} style={closeBtnStyle}>
              ✕
            </button>
            
            <div style={{ textTransform: "none" }}>
              <h3 style={{ color: "#e84393", marginBottom: "15px", fontSize: "22px" }}>📸 Order via WhatsApp</h3>
              
              <p style={{ fontSize: "15px", color: "#333", marginBottom: "20px", lineHeight: "1.6" }}>
                Please <strong>take a screenshot</strong> of this item and send it to us via WhatsApp for more details and to place your order.
              </p>

              {/* Item Details Box */}
              <div style={itemBoxStyle}>
                <img src={image} alt={name} style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover" }} />
                <div style={{ textAlign: "left" }}>
                  <h4 style={{ margin: "0 0 5px 0", color: "#2d3436" }}>{name}</h4>
                  <p style={{ margin: 0, color: "#e84393", fontWeight: "bold" }}>Rs. {price}</p>
                </div>
              </div>

              {/* WhatsApp Button */}
              <button onClick={handleWhatsAppClick} style={whatsappBtnStyle}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" style={{ marginRight: "10px" }}>
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.948 0c3.179.001 6.167 1.242 8.413 3.496 2.246 2.253 3.484 5.244 3.483 8.425-.004 6.557-5.342 11.905-11.893 11.905-.1.002-.199c-1.942-.003-3.856-.479-5.572-1.385L0 24zm6.59-4.846c1.656.983 3.283 1.512 4.931 1.515 5.373 0 9.743-4.373 9.746-9.751.002-2.607-1.013-5.059-2.859-6.908C16.57 2.16 14.124 1.144 11.516 1.144c-5.382 0-9.754 4.374-9.756 9.753-.001 1.738.467 3.426 1.354 4.935l-.945 3.454 3.538-.928zM17.51 14.3c-.302-.15-1.787-.882-2.064-.983-.277-.1-.478-.15-.679.15-.202.302-.782 1-.96 1.198-.175.199-.35.223-.651.074-2.422-1.214-3.517-1.785-4.945-4.237-.378-.648.378-.6.108-1.14-.148-.299-.277-.6-.378-.85-.1-.25-.2-.43-.3-.53-.1-.1-.2-.2-.3-.2s-.25 0-.4.15c-.15.15-.55.55-.55 1.34s.58 1.56.66 1.66c.08.1.15.23.4.45 1.21.96 2.37 1.51 3.59 2.02.26.1.53.18.81.24.4.08.77.06 1.05.02.31-.04 1.05-.43 1.2-.84.15-.41.15-.77.1-1.04-.05-.11-.2-.26-.5-.41z"/>
                </svg>
                Chat on WhatsApp
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

// ===== Inline Styles (ඔයාගේ CSS වලට බාධාවක් නොවෙන්න මෙතනම දැම්මා) =====
const modalOverlayStyle = {
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000
};

const modalContentStyle = {
  background: "#ffffff",
  padding: "30px",
  borderRadius: "16px",
  maxWidth: "400px",
  width: "90%",
  textAlign: "center",
  position: "relative",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  animation: "fadeIn 0.3s ease-in-out"
};

const closeBtnStyle = {
  position: "absolute",
  top: "12px",
  right: "15px",
  background: "none",
  border: "none",
  fontSize: "18px",
  cursor: "pointer",
  color: "#999"
};

const itemBoxStyle = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
  background: "#f9f9f9",
  padding: "12px",
  borderRadius: "10px",
  marginBottom: "25px",
  border: "1px solid #eee"
};

const whatsappBtnStyle = {
  background: "#25D366",
  color: "#fff",
  border: "none",
  padding: "12px 25px",
  borderRadius: "30px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  boxShadow: "0 4px 12px rgba(37, 211, 102, 0.3)",
  transition: "transform 0.2s"
};

export default ProductCard;