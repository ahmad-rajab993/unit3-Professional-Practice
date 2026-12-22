import Card from "./Card";
import { useEffect } from "react";
import { useState } from "react";

export default function Products() {
  const URL = import.meta.env.VITE_SUPABASE_URL;
  const P_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);
  const [loading,setLoading]=useState(true);

   useEffect(() => {
      async function getProducts() {
        const requestBody = {
          method: "GET",
          headers: {
            apikey: P_KEY,
          },
        };
        try {
          const response = await fetch(`${URL}/products`, requestBody);
          // const response = "hello"
          const PRODUCTS = await response.json();
          console.log(PRODUCTS);
          setProducts(PRODUCTS);
          
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false)
        }}
      
      getProducts();
    }, []);
    if (loading) return <p>is loading ...</p>
    if (error) return <p>{error}</p>
  return (
    <main className="flex-1 p-(--space-3)">
      <h2>Our Products</h2>
      <p className="mt-(--space-1) mb-(--space-3) mx-0 text-muted-foreground">
        you can choose from our products down
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3   gap-4 ">
        {products.map((product) => (
          <Card product={product}></Card>
        ))}
      </div>
    </main>
  );
}
