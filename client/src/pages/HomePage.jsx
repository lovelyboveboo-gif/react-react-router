import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  // useNavigate: ใช้เปลี่ยนหน้าเมื่อกดปุ่ม
  const navigate = useNavigate();

  // ดึงข้อมูลสินค้าทั้งหมดจาก Server (GET /products) แล้วเก็บลง State
  const getProducts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios("http://localhost:4001/products");
      setProducts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
    }
  };

  // Requirement #3: ลบสินค้าบน Server (DELETE /products/:id)
  // เมื่อลบสำเร็จ ให้ดึงข้อมูลใหม่จาก Server มาอัปเดต State เพื่อให้สินค้าหายไปจากหน้าจอ
  const deleteProduct = async (productId) => {
    await axios.delete(`http://localhost:4001/products/${productId}`);
    getProducts();
  };

  // ดึงข้อมูลสินค้าครั้งแรกตอนเปิดหน้า
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
        {/* Requirement #1: กดแล้วไปหน้า Create Product */}
        <button onClick={() => navigate("/product/create")}>
          Create Product
        </button>
      </div>
      <div className="product-list">
        {products.map((product) => {
          return (
            <div className="product" key={product.id}>
              <div className="product-preview">
                <img
                  src="https://via.placeholder.com/250/250"
                  alt="some product"
                  width="250"
                  height="250"
                />
              </div>
              <div className="product-detail">
                <h1>Product name: {product.name} </h1>
                <h2>Product price: {product.price}</h2>
                <p>Product description: {product.description} </p>
                <div className="product-actions">
                  {/* Requirement #2: กดแล้วไปหน้าดูรายละเอียดสินค้าชิ้นนี้ */}
                  <button
                    className="view-button"
                    onClick={() => navigate(`/product/view/${product.id}`)}
                  >
                    View
                  </button>
                  {/* Requirement #4: กดแล้วไปหน้าแก้ไขสินค้าชิ้นนี้ */}
                  <button
                    className="edit-button"
                    onClick={() => navigate(`/product/edit/${product.id}`)}
                  >
                    Edit
                  </button>
                </div>
              </div>

              {/* Requirement #3: กดแล้วลบสินค้าชิ้นนี้ */}
              <button
                className="delete-button"
                onClick={() => deleteProduct(product.id)}
              >
                x
              </button>
            </div>
          );
        })}
      </div>
      {isError ? <h1>Request failed</h1> : null}
      {isLoading ? <h1>Loading ....</h1> : null}
    </div>
  );
}

export default HomePage;
