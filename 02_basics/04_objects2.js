//  const tinderUser=new Object()  -> Singleton Object
const tinderUser={}  // Non-Singleton Object

tinderUser.id=123456
tinderUser.name="Pappu"
tinderUser.isLoggedIn=false

//console.log(tinderUser)

const regularUser={
    email:"pappu@gmail.com",
    fullName:{
        userFullName:{
            firstName:"Pappu",
            lastName:"Pandey"
        }
    }
}

//console.log(regularUser.fullName.userFullName.firstName)

const obj1={ 1:"a",  2:"b"}
const obj2={3:"a",4:"b"}
const obj4={5:"a",6:"b"}

//const obj3={obj1,obj2}
//const obj3=Object.assign({},obj1,obj2,obj4)//assign(target,source)
const obj3={...obj1,...obj2} // most easy , simple and latest to use
//console.log(obj3);

const user=[
    {
        id:1,
        email:"a@gmail.com",
    },
    {
        id:1,
        email:"a@gmail.com",
    },{
        id:1,
        email:"a@gmail.com",
    }
]
user[1].email
//console.log(tinderUser);


//console.log(Object.keys(tinderUser)); // gives a array 
//console.log(Object.values(tinderUser))

//console.log(Object.entries(tinderUser)) // evey keyValue pair is convertd to array
//console.log(tinderUser.hasOwnProperty('isLoggedIn'))


const course={
    coursename:"js in hindi",
    price:"999",
    courseInstructor:"Hitesh"
}

//course.courseInstructor
// destructuring
const {courseInstructor:instructor}=course  
//  course.courseInstructor=instructor this is how we write it in python
console.log(instructor);

// {
//     "name":"Afeefa" ,
//     "courseName":"js in hindi",
//     "price":"free"
// }


[
    {},
    {},
    {}
]
