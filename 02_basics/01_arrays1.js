// array

const myArr=[0,1,2,3,4,5]
const myHeros=["Spiderman","Iron Man"]

const myArr2=new Array (1,2,3,4)

//console.log(myArr2[2])

// Array Methods
/*
myArr.push(6) // adds the element at last

myArr.pop() // removes the last element

myArr.unshift(9) // adds the element in the start
myArr.shift() // removes the first element
*/

//console.log(myArr.includes(5)) // check if the element is inn the array or not
//console.log(myArr.indexOf(3)) // gives the inndex of the element
const newArr=myArr.join() // this is a  string 
//console.log(myArr)
//console.log( newArr)

// slice    ,    splice \\

console.log("A_ ",myArr)

const myn1=myArr.slice(1,3) /// same as slicing in pyython just , inplace of :, does not  change the original array
console.log(myn1)
console.log("B_ ",myArr)

const myn2=myArr.splice(1,3) // same as slicing but also changes the original array and last range is also included
console.log(myn2)
console.log("C_ ",myArr)