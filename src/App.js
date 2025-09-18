import logo from './logo.svg';
import './App.css';
import PaginatedCards from "./Pages/paginatedCards.jsx"
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import View from './Pages/view.jsx';
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginatedCards />} />
        <Route path="/details" element={<View />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
