export default function Card({ product }) {
  return (
    <div className="border border-border rounded-(--radius) bg-card">
      {/* <img src={product.image} alt={product.title} className='w-[100] h-[180px] object-cover' /> */}
      <div className="p-(--space-2)">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
      </div>
    </div>
  );
}
