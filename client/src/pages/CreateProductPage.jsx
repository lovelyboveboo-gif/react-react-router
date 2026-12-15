import { useNavigate } from "react-router-dom";
import CreateProductForm from "../components/CreateProductForm";

// Requirement #1: หน้าสร้างสินค้าใหม่
function CreateProductPage() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Create Product Page</h1>
      <CreateProductForm />
      {/* กดแล้วกลับไปหน้า Home */}
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default CreateProductPage;
