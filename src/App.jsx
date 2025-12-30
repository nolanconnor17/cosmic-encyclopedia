import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ContentPage from "./pages/ContentPage";
import NavBar from "./components/NavBar";


function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/:category/:id" element={<ContentPage />} />
  <Route path="/:category" element={<ContentPage />} />
</Routes>

    </BrowserRouter>
  );
}

export default App;