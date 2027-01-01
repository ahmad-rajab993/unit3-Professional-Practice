import { useProductsCount } from "../context/productsCountContext";

export default function About({children}) {
  const {productsCount} = useProductsCount();
  return (
    <>
    
      <p>This is About page the products count is {productsCount}</p>
     {children}
    </>
  );
}
