// Dates

let myDate=new Date()

console.log("tostring",myDate.toString()) // Fri Dec 25 2026 18:33:29 GMT+0530 (India Standard Time)
console.log("toDateString",myDate.toDateString()) //Fri Dec 25 2026
console.log("toLocaleString",myDate.toLocaleString()) // toLocaleString 25/12/2026, 6:33:29 pm
console.log("toISOString",myDate.toISOString()) //2026-12-25T13:03:29.377Z
console.log("to JSON",myDate.toJSON()) // 2026-12-25T13:03:29.377Z
console.log("getMonth",myDate.getMonth()) 
console.log("getFullYear",myDate.getFullYear())
console.log("getDay",myDate.getDay())
console.log("getDate",myDate.getDate())
console.log("getHours",myDate.getHours())
console.log("getMinutes",myDate.getMinutes())
console.log("getUTCMinutes",myDate.getUTCMinutes())
console.log("getUTCHours",myDate.getUTCHours())
console.log("getTimezoneOffset",myDate.getTimezoneOffset())
console.log("getUTCFullYear",myDate.getUTCFullYear())

console.log(typeof myDate)

//let myCreatedDate=new Date(2023,0,23)
//console.log(myCreatedDate.toDateString())
let myCreatedDate= new Date(2023,0,23,5,3)
console.log(myCreatedDate.toLocaleString())
/// Date(year, monthIndex, date, hours, minutes, seconds, ms)

//let myCreatedate=new Date("2026-05-07")
let myCreatedate=new Date("05-07-2023")
console.log(myCreatedate.toLocaleString())

let myTimeStamp=Date.now()
console.log(myTimeStamp)
console.log(myCreatedate.getTime()) // convert date to milliseconds useful to compare dates
console.log(Math.floor((Date.now())/1000))  // convert to seconds

let newDate=new Date()
console.log(newDate.getDate())
console.log(newDate.getDay())
console.log((newDate.getMonth())+1) // month kke liye +1 krte hai because uskki index milti hai starting from 0
console.log(`${(newDate.getDate())}/${(newDate.getMonth())+1}/${(newDate.getYear())}`)


newDate.toLocaleString('dafault',{
    weekday:"narrow",
    month:"long",
})
