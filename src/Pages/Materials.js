import { FaLeaf,FaPalette, FaTools,} from "react-icons/fa"; // FaTools replaces FaHook

const Materials = () => {
  const materials = [
    { icon: <FaLeaf />, name: "Premium Cotton Yarn" },
    { icon: <FaLeaf />, name: "Soft Wool Yarn" },
    { icon: <FaPalette />, name: "Eco-friendly Dyes" },
    { icon: <FaTools />, name: "High-quality Crochet Hooks" }, // fixed
  ];

  return (
    <section className="materials-section">
      <h2>Materials We Use</h2>
      <ul className="materials">
        {materials.map((item, index) => (
          <li key={index}>
            <div className="material-icon">{item.icon}</div>
            <p>{item.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Materials;
