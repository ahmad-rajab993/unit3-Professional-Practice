import Card from "./Card";



import "./Content.css";
export default function Products({products}) {
 

  return (
    <main className="content">
      <h2>Our Products</h2>
      <p className="content-subtitle">you can choose from our products down</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3   gap-4 ">
        {products.map((product) => (
          <Card
           product={product}
          ></Card>
        ))}
      </div>
    </main>
  );
}
