const name="hitesh"
const repoCount= 50
// console.log( name + repoCount + "Value") old syntax not much useed
console.log(`Hello my name is ${name} and i have ${repoCount} projects `) // this is called string minupulation and it is better

const gameName=new String("Afeefa-laptop-aiml") 
/*
// this is the new syntax and on console it also give the length and the indexing of the string 
*/
console.log(gameName.length)
console.log(gameName.toUpperCase())
console.log(gameName.toLowerCase())
console.log(gameName.charAt(2)) // check which char is ont the index
console.log(gameName.indexOf("f"))

const game=gameName.substring(1,5)
console.log(game)

const anotherString=gameName.slice(-6,4)
console.log(anotherString)

const newstring=("     Afeefa     ")
console.log(newstring)
console.log(newstring.trim()) // we also have trimStart()  and trimEnd()

const url="https://www.worldwidweb%5600089.com"

console.log(url.replace("%5600089","-"))

console.log(url.includes("afeefa"))
console.log(gameName.split("-"))