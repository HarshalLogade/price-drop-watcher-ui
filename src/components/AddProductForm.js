import { useState } from "react";

function AddProductForm() {

  const [url, setUrl] = useState("");
  const [price, setPrice] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const product = {
      url: url,
      targetPrice: price,
      email: email
    };

    console.log(product);
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Product URL"
        onChange={(e) => setUrl(e.target.value)}
      />

      <input
        type="number"
        placeholder="Desired Price"
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">
        Track Product
      </button>

    </form>
  );
}

export default AddProductForm;