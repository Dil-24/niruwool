import { useState } from "react";
// ❌ උඩින් තිබ්බ "import Feedback..." පේළිය අයින් කරා

const FeedbackCard = ({ image, name }) => { // ❌ 'name' එකට පස්සේ තිබ්බ අනවශ්‍ය කමාව (,) අයින් කරා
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

export default FeedbackCard;