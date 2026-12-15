import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

// Requirement #4: ฟอร์มแก้ไขสินค้า
function EditProductForm() {
  const navigate = useNavigate();
  // ดึง productId จาก URL เช่น /product/edit/1 -> productId = "1"
  const { productId } = useParams();
  // State ของแต่ละ Input ในฟอร์ม
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  // ขอข้อมูลสินค้าเดิมจาก Server (GET /products/:id)
  // แล้วนำมาเก็บลงใน State ของ Input เพื่อให้ฟอร์มแสดงข้อมูลเดิม
  const getProduct = async () => {
    const result = await axios.get(
      `http://localhost:4001/products/${productId}`
    );
    const product = result.data.data;
    setName(product.name);
    setImage(product.image);
    setPrice(product.price);
    setDescription(product.description);
  };

  useEffect(() => {
    getProduct();
  }, [productId]);

  // ส่งข้อมูลที่แก้ไขแล้วไปที่ Server (PUT /products/:id)
  // เมื่อสำเร็จให้ Redirect กลับไปหน้า Home เพื่อเห็นข้อมูลที่แก้ไข
  const handleSubmit = async (event) => {
    event.preventDefault(); // กันไม่ให้หน้าเว็บ Refresh ตอน Submit
    await axios.put(`http://localhost:4001/products/${productId}`, {
      name,
      price: Number(price),
      image,
      description,
    });
    navigate("/");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={image}
            onChange={(event) => setImage(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
