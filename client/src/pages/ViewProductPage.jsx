import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

// Requirement #2: หน้าแสดงรายละเอียดสินค้า 1 ชิ้น
function ViewProductPage() {
  const navigate = useNavigate();
  // useParams: ดึง productId จาก URL เช่น /product/view/1 -> productId = "1"
  const { productId } = useParams();
  const [product, setProduct] = useState({});

  // ขอข้อมูลสินค้าจาก Server ด้วย Id (GET /products/:id)
  const getProduct = async () => {
    const result = await axios.get(
      `http://localhost:4001/products/${productId}`
    );
    setProduct(result.data.data);
  };

  useEffect(() => {
    getProduct();
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Name : {product.name}</h2>
        <p>{product.price} THB</p>
        <p>{product.description}</p>
      </div>
      {/* กดแล้วกลับไปหน้า Home */}
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
