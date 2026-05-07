const fs = require("fs");
const http = require("http");
const port = 3000;
let users = JSON.parse(fs.readFileSync("./UserData.json","utf-8"))

// const rd = fs.createReadStream("./jz.txt",{
    //     encoding:"utf-8"
    // });
// rd.on("data",(chunk)=>{
//     console.log(chunk);
    
// }) (1)

// const readStream = fs.createReadStream("./jz.txt");
// const writestream = fs.createWriteStream("./copy.txt");

// readStream.on("data",(chunk)=>{
//     writestream.write(chunk);
// }) (2)

// const readStream = fs.createReadStream("./jz.txt");
// const writestream = fs.createWriteStream("./copy.txt");

// readStream.pipe(writestream) (3)

// part 2 


// const server = http.createServer((req,res)=>{
//     const {url,method} = req;
//     if(url === "/users" && method === "GET"){
//       return  res.end(JSON.stringify(users))
//     }  // 
    
//     else if (url === "/users" && method === "POST"){
//         let data = '' ;
//         req.on("data",(chunk)=>{
//             data+= chunk.toString();
//         })
//         req.on("end",()=>{
//             const newUser = JSON.parse(data);
//             const index = users.findIndex((user)=> user.gmail === newUser.gmail)  
//             if(index !== -1){
//                return res.end(JSON.stringify({message :  "User already exists"}))
//             }
//             const  {name, age , gmail} = newUser
//             const lastId = users.length ? users[users.length-1].id+1 : 1
//             const user = {id:lastId, name , age, gmail}
//             users.push(user);
//             fs.writeFileSync("./UserData.json",JSON.stringify(users))
            
//              return  res.end(JSON.stringify('user added successufly'));
//         })  // 1



//     }
    
//     else if(url=== url.startsWith("/users/") && method ==="PATCH"){
//         let data = '';
//         req.on("data",(chunk)=>{
//             data+= chunk.toString();
//         })
//         req.on("end",()=>{
//             const updateUser = JSON.parse(data);
//             const index = users.findIndex((user)=> user.id === updateUser.id);
//             if(index === -1){
//                     res.end(JSON.stringify(`user is not found`))
//             }
//            if(updateUser.name !== undefined){
//                      users[index].name = updateUser.name
//                 }
//                  if (updateUser.age !== undefined){
//                     users[index].age= updateUser.age
//                 }
//                 if(updateUser.gmail !== undefined){
//                     users[index].gmail= updateUser.gmail
//                 }
//                 fs.writeFileSync("./UserData.json",JSON.stringify(users))
//               return  res.end(JSON.stringify({message : "User age updated  Successufly"}))
//             })  // 2
//         } 
        
        
//         else if(url === url.startsWith("/users/") && method === "DELETE"){
//             let data = '';
//         req.on("data",(chunk)=>{
//             data+= chunk.toString();
//         })
//         req.on("end",()=>{
//             const {id} = JSON.parse(data);
//             const index = users.findIndex((user)=> user.id === id);
//             if(index === -1){
//                 return  res.end(JSON.stringify({message: `User Id not Found`}));
//             }
//             const delUser = users.splice(index,1);
//             fs.writeFileSync("./UserData.json",JSON.stringify(users));
//             res.end(JSON.stringify({message : `user deleted successufly` }))
//         })  // 3
//     }
//     else if (url === "/users" && method === "GET"){
//         const {id} = req;
//         const index = users.findIndex((user)=> user.id === id);
//         if(index === -1){
//             res.end(JSON.stringify(`user not found `))
//         }
//       return  res.end(JSON.stringify(users))
//     } // 5
// })



// server.listen(port,()=>{
//     console.log(`server is running on port ${port}`);
    
// })


// part 3 
//  1) What is the Node.js Event Loop?

//  The Event Loop is the mechanism that allows Node.js to handle asynchronous operations without blocking the main thread.

// 2)What is Libuv and What Role Does It Play in Node.js?

// Libuv is a C library used by Node.js to handle:

// Event Loop
// File system operations
// Networking
// Thread Pool

// 3)How Does Node.js Handle Asynchronous Operations Under the Hood?

// Node.js sends async tasks (like file reading or API requests) to Libuv.
// When the task finishes, the callback is placed in the Event Queue, then executed by the Event Loop.

// 4)Difference Between Call Stack, Event Queue, and Event Loop
// Call Stack: Executes synchronous code.
// Event Queue: Stores completed async callbacks.
// Event Loop: Moves callbacks from Event Queue to Call Stack when it becomes empty.

// 5)What is the Node.js Thread Pool and How to Set the Thread Pool Size?

// The Thread Pool is managed by Libuv and is used for heavy async tasks like:

// File system operations
// Encryption
// DNS

// Default size = 4 threads.

// Set size using:

// 6)How Does Node.js Handle Blocking and Non-Blocking Code Execution?
// Blocking Code: Stops execution until the task finishes.

// Non-Blocking Code: Executes asynchronously without stopping the program.


//IMPORT
// Use meaningful endpoint names like:
// Add User
// Get Users
// Delete User
// Save every request using:
// Ctrl + S
// Export your Postman Collection and include its link in the assignment email. 