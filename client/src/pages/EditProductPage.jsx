import { useNavigate } from "react-router-dom";
import EditProductForm from "../components/EditProductForm";

// Requirement #4: หน้าแก้ไขสินค้า
function EditProductPage() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm />
      {/* กดแล้วกลับไปหน้า Home */}
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;
