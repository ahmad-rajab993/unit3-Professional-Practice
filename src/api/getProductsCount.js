
export async function getProductsCount(){
      const URL = import.meta.env.VITE_SUPABASE_URL;
  const P_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  const response =await fetch(URL+"/products",{
    method: "HEAD",
    headers:{
        apikey:P_KEY,
        Prefer:"count=exact"
    }
  })
const range =response.headers.get("content-range");
return Number(range.split("/")[1]);
}