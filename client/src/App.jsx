import "./App.css";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ViewProductPage from "./pages/ViewProductPage";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductPage from "./pages/EditProductPage";

// กำหนดเส้นทาง (Route) ของแต่ละหน้าในเว็บไซต์
function App() {
  return (
    <div className="App">
      <Routes>
        {/* หน้าแรก: แสดงสินค้าทั้งหมด -> http://localhost:5173/ */}
        <Route path="/" element={<HomePage />} />
        {/* หน้าดูรายละเอียดสินค้า -> /product/view/:productId */}
        <Route path="/product/view/:productId" element={<ViewProductPage />} />
        {/* หน้าสร้างสินค้าใหม่ -> /product/create */}
        <Route path="/product/create" element={<CreateProductPage />} />
        {/* หน้าแก้ไขสินค้า -> /product/edit/:productId */}
        <Route path="/product/edit/:productId" element={<EditProductPage />} />
      </Routes>
    </div>
  );
}

export default App;
