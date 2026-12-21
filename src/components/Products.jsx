import Card from "./Card";

export default function Products({ products }) {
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
