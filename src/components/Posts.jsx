import { useEffect, useState } from "react";
import Card from "./Card";
export default function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function getProducts() {
      const reponse = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await reponse.json();
      setPosts(data);
    }
    getProducts();
  }, []);
  return (
    <main className="flex-1 p-(--space-3)">
      <h2>Our Products</h2>
      <p className="mt-(--space-1) mb-(--space-3) mx-0 text-muted-foreground">
        you can choose from our products down
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3   gap-4 ">
        {posts.map((product) => (
          <Card product={product}></Card>
        ))}
      </div>
    </main>
  );
}
