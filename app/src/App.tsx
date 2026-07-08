import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Research from "./pages/Research";
import Info from "./pages/Info";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/research" element={<Research />} />
        <Route path="/info" element={<Info />} />
      </Routes>
    </>
  );
}
