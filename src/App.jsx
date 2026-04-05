import "./App.css";
import Collectionpage from "./collection/Collectionpage.jsx";
import Homepage from "./componenets/Homepage.jsx";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Navbar from "./componenets/Navbar.jsx";
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/collection" element={<Collectionpage />} />
      </Routes>
      <ToastContainer />
    </>
  );
}

export default App;
