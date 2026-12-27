// Singleton\\

//Object Litrals
//Object.create

const mysym=Symbol("key1")


const js_user={
    name:"Hitesh",
    "full name":"AfeefaZAreenKhan",
    [mysym]:"mykey1",// this is the syntax to use a symbol as key
    age:18,
    location:"Gorakhpur",
    email:"Afeefa123@japan.com",
    isLoggedIn:false,
    lastLoginDays:["Mondays","Saturday"]
}

//console.log(js_user.email)
 /* a lot of people do this but ths is wrong way // no need to write as string
 it cannot call a key which is already written as string
 */
//console.log(js_user["email"]) // this method is considered right // important to write as string
//console.log(js_user["full name"]) 
//console.log( js_user[mysym]) 

js_user["email"]="Chatgpt.com"
//Object.freeze(js_user)
js_user["name"]="Tuba" /// no changes can be made after freezing the object

//console.log(js_user)

js_user.greeting=function(){
    console.log("Hello Afeefa !!");
}
console.log(js_user.greeting)    // gives the refrence of function       
console.log(js_user.greeting())   // executes the function

js_user.greetingtwo=function(){
    console.log(`Hello js user,${this.name}`);
    
}
console.log(js_user.greetingtwo())