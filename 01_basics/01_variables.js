const accountId=1445553
let accountEmail= "aara@gmail.com"
var accountPassword = "12345"
accountCity="Delhi"
let accountState;
//this type of variable declaration is allowed but wee shouldn't do it

// accountId = 2 // not allowed 
accountEmail="ak@ak.com"
accountPassword= "070509"
accountCity= "Lucknow"
/*
it is better not to use var .
because of issue in block scope and functional scope
*/
console.log(accountId);
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])