import { useState, useEffect, use } from 'react'
import './App.css'

export default function App() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchProduct, setSearchProduct] = useState("")
  const [filteredProducts, setFilteredProducts] = useState([])

  useEffect(() => {
    const FetchProduct = async () => {
      try {
        setLoading(true)
        const response = await fetch("https://fakestoreapi.com/products")
        if (!response.ok) throw new error("Failed to fetch products")
        const data = await response.json()
        setProducts(data)
        setFilteredProducts(data)
        setError(null)

      }
      catch (error) {
        setError(error.message)
      }

      finally {
        setLoading(false)
      }
    }
    FetchProduct()
  }, [])



  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const filtered = products.filter((product) =>
        product.title.toLowerCase().includes(searchProduct.toLowerCase())
      );
      setFilteredProducts(filtered)
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer);
  }, [searchProduct, products]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Catalog</h2>
      <input type="text" placeholder="Search by title..." value={searchProduct} 
      onChange={(e) => setSearchProduct(e.target.value)}
        style={{
          padding: "8px",
          width: "300px",
          marginBottom: "20px",
          border: "1px solid #ccc"
        }}
      />


      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && filteredProducts.length > 0 ? (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px"
        }}>
          {filteredProducts.map((product) => (
            <div key={product.id} style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "10px",
              textAlign: "center"
            }}>
              <img
                src={product.image}
                alt={product.title}
                style={{ height: "150px", objectFit: "contain" }}
              />
              <h4 style={{ fontSize: "14px" }}>{product.title}</h4>
              <p style={{ fontWeight: "bold" }}>R{product.price}</p>
              <p style={{ fontSize: "12px", color: "#555" }}>{product.category}</p>
            </div>
          ))}
        </div>
      ) : (
        !loading && !error && <p>No products found.</p>
      )}
    </div>
  );
}