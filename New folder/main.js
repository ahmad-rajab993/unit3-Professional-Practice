
// const response = await fetch("https://cfrqgzpqziegxsiygbcv.supabase.co/rest/v1/product",{
//     method: "GET",
//     headers:{
//         apikey:"sb_publishable_02IJBEb4dVK6ogxrBgYNHg_KKfTyq3g"
//     }
// })
// const response = "Hello world";
// const products = await response.json();
// console.log(products);

try{
    const response = "Hello world";
const products = await response.json();

}catch(er){
    console.log("an error occured try again later")
    console.log(er.message)
}
