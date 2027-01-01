import { createContext,useState,useEffect, useContext} from "react";
import { getProductsCount } from "../api/getProductsCount";

const ProductsCountContext = createContext(null);

export function ProductsCountProvider({children}){
     const [productsCount, setProductsCount] = useState(null);

     useEffect(() => {
         async function loadPCount() {
           try {
             const total = await getProductsCount();
             setProductsCount(total);
           } catch (error) {
             console.log(error);
           }
         }
         loadPCount();
       }, []);

       return (
        <ProductsCountContext value ={{productsCount,setProductsCount}}>
            {children}
        </ProductsCountContext>
       );
}
export const useProductsCount = ()=> useContext(ProductsCountContext);