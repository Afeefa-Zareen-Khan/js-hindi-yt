const marvel_heros=["Thor","IronMan","SpiderMan"]
const dc_heros=["SuperMan","Flash","Batman"]

//marvel_heros.push(dc_heros)

//console.log(marvel_heros)
//console.log(marvel_heros[3])

//let all_heros=marvel_heros.concat(dc_heros) // adds both arrays wthout changing the original array
//console.log(all_heros)

//const all_new_heros= [...marvel_heros,...dc_heros] 
// does the same thing as concate only we can also add more 2 arrays 
//console.log(all_new_heros)

const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]

let real_another_array=another_array.flat(1) // if "n" then flat will be done n times  
// concates the arrays inside of the array to the original or we can say dissolves the internal arrays
console.log(real_another_array);


console.log(Array.isArray("Afeefa")) // checks for arrray
console.log(Array.from("Afeefa")) // converts into array
console.log(Array.from({name:"afeefa",age:18,})) //intresting

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3)); // creates the array of given elements 
