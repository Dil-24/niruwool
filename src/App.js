import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Items from "./Pages/Items";
import Materials from "./Pages/Materials";
// ⚠️ මේ පේළිය විතරක් බලලා මෙහෙම නිවැරදි කරන්න:
import CustomerFeedback from "./Pages/Customer_Feedback";
import "./styles/main.css";

function App() {
  return (
    <Router>
      <Header />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/items" element={<Items />} />
          <Route path="/materials" element={<Materials />} />
           <Route path="/feedback" element={<CustomerFeedback />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
