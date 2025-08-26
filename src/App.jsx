import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./components/Homepage";
import AustralianOpen from "./components/AustralianOpen";
import FrenchOpen from "./components/FrenchOpen";
import Wimbledon from "./components/Wimbledon";
import USOpen from "./components/USOpen";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  // const basename =
  //   import.meta.env.MODE === "production" ? "/react_TennisMajors" : "/";

  return (
    <Router basename={"/react_TennisMajors"}>
      <div className="App">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/australian-open" element={<AustralianOpen />} />
            <Route path="/french-open" element={<FrenchOpen />} />
            <Route path="/wimbledon" element={<Wimbledon />} />
            <Route path="/us-open" element={<USOpen />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
