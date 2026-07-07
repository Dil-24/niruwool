import { useState } from "react";

const ProductCard = ({ image, name, price }) => {
  const [isOpen, setIsOpen] = useState(false);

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
        <button className="primary-btn">Buy Now</button>
      </div>

      {/* IMAGE POPUP */}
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
    </>
  );
};

export default ProductCard;
