// let numbers =[23,40,55];





// const welcomeManger = name => console.log("Welcome manager " + name);

// const welcomeHr = name => console.log("welcome hr " + name);


    
// function generalWelcome(name, welcomingFunction){

//  console.log("I will send email with the below message");

// welcomingFunction(name);

// console.log("the mail has been sent");

// }
    
// welcomeManger("sara");

// generalWelcome("Ali", (name) => console.log("Welcome manager " + name));



// function calculateFamilyAllownace(memCounts, isMarried){

//     console.log("hello" );

    
//     let ismarried =  isMarried(memCounts)

//     if(ismarried===true){
//         return 500;
//     }else{

//         return 0;
//     }
// }


 


// let familyAllownace = calculateFamilyAllownace(7, y => y >= 3 );

// console.log(familyAllownace);

// let ahmed = {name:"ahmed", age:18};

// let email = "Ahmed@gmail.com";

// let newObject = {email, ...ahmed}

// let newObject2 = {email: "Ahmed@gmail.com" , name:"ahmed", age:18}

// console.log(newObject.email);


// let sara = {name: "sara", age: 30, email: "Sara@gmail.com", gender:"Female"};

// let {gender,age , email} = sara;

// console.log(email);


// let firstname = "Ahmed";
// let lastName = "Al-omar";

// console.log(`welcome ${firstname} ${lastName} to our company`);

// let num =60;



//  ; //ternary operator

// console.log(`you are ${num>85 ? "pass" : "Fail"}`);


// csv // ahmed,20,ahmed@gmail.com comma seperated value ,
// xml //  <name>ahmed <name/>
// json // "name" : "Ahmed"

// let ahmed ={ name:"ahmed", age:20 , email: "ahmed@hotmail.com"};

// let json =` [{
//   "productName": "Organic Chia Seeds",
//   "category": "Food - Health Foods",
//   "price": 6
// }, {
//   "productName": "High-Waisted Skirt",
//   "category": "Clothing - Bottoms",
//   "price": 9
// }, {
//   "productName": "Chocolate Chip Cliff Bars",
//   "category": "Food - Snacks",
//   "price": 19
// }, {
//   "productName": "Luxury Rolling Makeup Case",
//   "category": "Beauty",
//   "price": 9
// }]`

// let products = JSON.parse(json);

// console.log(products[0].category);

// let json = ` { "product1" : {
//   "productName": "Car Trash Can",
//   "category": "Automotive",
//   "price": 8
// },
// "product2":
// {
//   "productName": "Pita Bread",
//   "category": "Food - Bakery",
//   "price": 5
// },
// "product3" :
// {
//   "productName": "Ricotta Cheese",
//   "category": "Food - Dairy",
//   "price": 18
// }
//  , "product4":
// {
//   "productName": "Portable Water Filter",
//   "category": "Outdoor",
//   "price": 11
// } }`

// let products = JSON.parse(json);

// console.log(products.product1.productName);