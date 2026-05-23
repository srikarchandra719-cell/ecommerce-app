import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="mb-4">E-Commerce Store</h1>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product._id}>
            <div className="card p-3">
              <img
                src={product.image}
                alt={product.name}
                height="200"
                style={{ objectFit: "cover" }}
              />

              <h3 className="mt-3">{product.name}</h3>

              <p>${product.price}</p>

              <button className="btn btn-primary">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;