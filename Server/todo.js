const express = require("express");

const todoRouter = require("./Routers/todo.route")
const {logger} = require ("./Middlewares/logger")
require("dotenv").config();

const todo = express();
todo.use(express.json());



todo.use ((request , response , next)=>{
    const path = request.url
    const method = request.method
    const startTime = new Date().getTime()
    response.on("finish" ,()=>{
        const endTime = new Date().getTime()
        const duration = endTime - startTime
        const statusCode = response.statusCode
        console.log(`${method} ${path} ${statusCode} - ${duration}ms`);
        
    });
    next();
});
todo.use(logger);


// let todos = [];

// todo.post("/todo", (request, response) => {
//     console.log("Received body:", request.body); 

//     const { title, description } = request.body || {}; 

//     if (!title || !description) {
//         return response.status(400).send({
//             message: "Title and description are required"
//         });
//     }
    
//     const index = todos.findIndex(todo => todo.title.toLowerCase() === title.toLowerCase());
//     if (index > -1) {
//         return response.status(400).send({
//             message: "Todo already exists"
//         });
//     }

//     const todoObj = {
//         id: crypto.randomUUID(),
//         title,
//         description,
//         is_completed: false
//     };
//     todos.push(todoObj);
//     return response.status(201).send({
//         message: "Todo created successfully",
//         data: todoObj
//     });
// });

// todo.get("/todo", (request, response) => {
//     return response.status(200).send({
//         message: "Todos fetched successfully",
//         data: todos
//     });
// });

// todo.delete("/todo/:id", (request, response) => {
//     const { id } = request.params;
//     const item = todos.find(todo => todo.id === id);
//     if (!item) {
//         return response.status(400).send({
//             message: "Todo not found"
//         });
//     }

//     todos = todos.filter(todo => todo.id !== id);
//     return response.status(200).send({
//         message: "Todo deleted successfully",
//         deleted: item
//     });
// });


// todo.patch("/todo/:id", (request, response) => {
//     const { id } = request.params;
//     const { title, description, is_completed } = request.body || {};  

//     if (!title && !description && is_completed === undefined) {
//         return response.status(400).send({
//             message: "Title, description or is_completed is required"
//         });
//     }

//     const obj = {};
//     if (title) obj.title = title;
//     if (description) obj.description = description;
//     if (is_completed !== undefined) obj.is_completed = is_completed;

//     todos = todos.map(todo => {
//         if (todo.id === id) {
//             return { ...todo, ...obj };
//         }
//         return todo;
//     });

//     return response.status(200).send({
//         message: "Todo updated successfully",
//         data: todos.find(todo => todo.id === id)
//     });
// });

todo.use("/todo" , todoRouter);

todo.listen(process.env.PORT || 8083, () => {
    console.log("Server is running");
});
