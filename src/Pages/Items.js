import React, { useState } from "react";
import ProductCard from "../components/ProductCard";

const productsData = [
  { id: "NI001", name: "Crochet Handbag (NI001)", price: "2,200.00", image: "/NI001.jpg", category: "bags", material: "Polyester Cord" },
  { id: "NI002", name: "Crochet Handbag (NI002)", price: "3,000.00", image: "/NI002.jpg", category: "bags", material: "T-shirt Yarn" },
  { id: "NI003", name: "Crochet Handbag (NI003)", price: "1,800.00", image: "/NI003.jpg", category: "bags", material: "Polyester Cord" },
  { id: "NI004", name: "Crochet Handbag (NI004)", price: "2,000.00", image: "/NI004.jpg", category: "bags", material: "Hana Wool" },
  { id: "NI005", name: "Crochet Handbag (NI005)", price: "2,000.00", image: "/NI005.jpg", category: "bags", material: "Polyester Cord" },
  { id: "NI006", name: "Crochet Handbag (NI006)", price: "1,500.00", image: "/NI006.jpg", category: "bags", material: "Hana Wool" },
  { id: "NI007", name: "Crochet Handbag (NI007)", price: "1,500.00", image: "/NI007.jpg", category: "bags", material: "Polyester Cord" },
  { id: "NI008", name: "Crochet Handbag (NI008)", price: "1,500.00", image: "/NI008.jpg", category: "bags", material: "Hana Wool" },
  { id: "NI009", name: "Crochet Handbag (NI009)", price: "1,500.00", image: "/NI009.jpg", category: "bags", material: "Polyester Cord" },
  { id: "NI010", name: "Crochet Handbag (NI010)", price: "2,500.00", image: "/NI010.jpg", category: "bags", material: "T-shirt Yarn" },
  { id: "NI011", name: "Crochet Handbag (NI011)", price: "2,500.00", image: "/NI011.jpg", category: "bags", material: "Polyester Cord" },
  { id: "NI012", name: "Crochet Handbag (NI012)", price: "2,000.00", image: "/NI012.jpg", category: "bags", material: "Hana Wool" },
  { id: "NI013", name: "Crochet Handbag (NI013)", price: "2,000.00", image: "/NI013.jpg", category: "bags", material: "Polyester Cord" },
  { id: "NI014", name: "Crochet Handbag (NI014)", price: "2,500.00", image: "/NI014.jpg", category: "bags", material: "T-shirt Yarn" },
  { id: "NI015", name: "One Crochet Handbag (NI015)", price: "2,500.00", image: "/NI015.jpg", category: "bags", material: "Polyester Cord" },
  
  { id: "NI016", name: "3D Rose Granny Square Bag (NI016)", price: "3,000.00", image: "/NI016.jpeg", category: "bags", material: "Hana Wool" },
  { id: "NI017", name: "Granny square crochet Bag (NI017)", price: "2,500.00", image: "/NI017.jpeg", category: "bags", material: "Hana Wool" },
  { id: "NI018", name: "Granny square crochet hat (NI018)", price: "750.00", image: "/NI018.jpeg", category: "hats", material: "Milk Cotton" },
  { id: "NI019", name: "Baby crochet jersey (NI019)", price: "2,000.00", image: "/NI019.jpeg", category: "clothing", material: "Milk Cotton" },
  { id: "NI020", name: "Baby Crochet purse holder (NI020)", price: "500.00", image: "/NI020.jpeg", category: "accessories", material: "Hana Wool" },
  
  { id: "NI021", name: "T-shirt Yarn Pen Holder (NI021)", price: "350.00", image: "/NI021.jfif", category: "accessories", material: "T-shirt Yarn" },
  { id: "NI022", name: "Granny Square Flower Shoulder Bag (NI022)", price: "2,200.00", image: "/NI022.jfif", category: "bags", material: "Milk Cotton" },
  { id: "NI023", name: "Crochet Mini Gift Box / Jewelry Box (NI023)", price: "1,350.00", image: "/NI023.jfif", category: "accessories", material: "Milk Cotton" },
  { id: "NI024", name: "Granny Square Book Cover / Pouch (NI024)", price: "2,200.00", image: "/NI024.jfif", category: "accessories", material: "Milk Cotton" },
  { id: "NI025", name: "Granny Square Cosmetic / Pencil Pouch (NI025)", price: "350.00", image: "/NI025.jfif", category: "accessories", material: "Milk Cotton" },
  { id: "NI026", name: "Handmade Crochet Full Sleeve Sweater (NI026)", price: "2,500.00", image: "/NI026.jfif", category: "clothing", material: "Milk Cotton" },
  { id: "NI027", name: "Crochet Flower Bouquet (NI027)", price: "2,800.00", image: "/NI027.jfif", category: "flowers", material: "Milk Cotton" }
];

const Items = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts = activeCategory === "all" 
    ? productsData 
    : productsData.filter(p => p.category === activeCategory);

  // ===== Buy Now බටන් එක ක්ලික් කරාම වැඩ කරන Function එක =====
  const handleBuyNow = (productName) => {
    alert(`Please take a screenshot of "${productName}" and send a WhatsApp message for more details.`);
  };

  return (
    <section className="container">
      <h2 className="section-title">Our Crochet Items</h2>

      {/* ===== Category Filter Buttons ===== */}
      <div className="category-buttons" style={{ display: "flex", justifyContent: "center", gap: "15px", marginBottom: "40px", flexWrap: "wrap" }}>
        <button className={`filter-btn ${activeCategory === "all" ? "active" : ""}`} onClick={() => setActiveCategory("all")}>All Items</button>
        <button className={`filter-btn ${activeCategory === "bags" ? "active" : ""}`} onClick={() => setActiveCategory("bags")}>Bags</button>
        <button className={`filter-btn ${activeCategory === "hats" ? "active" : ""}`} onClick={() => setActiveCategory("hats")}>Hats</button>
        <button className={`filter-btn ${activeCategory === "clothing" ? "active" : ""}`} onClick={() => setActiveCategory("clothing")}>Clothing</button>
        <button className={`filter-btn ${activeCategory === "accessories" ? "active" : ""}`} onClick={() => setActiveCategory("accessories")}>Accessories</button>
        <button className={`filter-btn ${activeCategory === "flowers" ? "active" : ""}`} onClick={() => setActiveCategory("flowers")}>Flowers & Gifts</button>
      </div>

      {/* ===== Products Grid ===== */}
      <div className="grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            onBuyNow={() => handleBuyNow(product.name)} // මෙතනින් Function එක pass කරනවා
          />
        ))}
      </div>
    </section>
  );
};

export default Items;
