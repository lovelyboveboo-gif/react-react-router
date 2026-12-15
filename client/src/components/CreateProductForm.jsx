import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Requirement #1: ฟอร์มสร้างสินค้าใหม่
function CreateProductForm() {
  const navigate = useNavigate();
  // State ของแต่ละ Input ในฟอร์ม
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  // ส่งข้อมูลไปสร้างสินค้าใหม่ที่ Server (POST /products)
  // เมื่อสำเร็จให้ Redirect กลับไปหน้า Home เพื่อเห็นสินค้าใหม่
  const handleSubmit = async (event) => {
    event.preventDefault(); // กันไม่ให้หน้าเว็บ Refresh ตอน Submit
    await axios.post("http://localhost:4001/products", {
      name,
      price: Number(price),
      image,
      description,
    });
    navigate("/");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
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
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;
