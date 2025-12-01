const crypto = require("crypto")
let todos = []

const createTodo = (request, response) => {
    console.log(request.body);
    
    const { title, description } = request.body;

    if (!title || !description) {
        return response.status(400).send({
            message: "Title and description are required"
        });
    }

    const index = todos.findIndex(todo => todo.title.toLowerCase() === title.toLowerCase());
        if (index > -1) {
            return response.status(400).send({
                message: "Todo already exists"
            });
        }
    
        const todoObj = {
            id: crypto.randomUUID(),
            title,
            description,
            is_completed: false
        };
        todos.push(todoObj);
        return response.status(201).send({
            message: "Todo created successfully",
            data: todoObj
        });
    };


    const viewTodo = (request, response) => {
    return response.status(200).send({
        message: "Todos fetched successfully",
        data: todos ,
    });
};


const deleteTodo = (request, response) => {
    const { id } = request.params;
    const item = todos.find(todo => todo.id === id);
    if (!item) {
        return response.status(400).send({
            message: "Todo not found"
        });
    }

    todos = todos.filter(todo => todo.id !== id);
    return response.status(200).send({
        message: "Todo deleted successfully",
        deleted: item
    });
};


const updateTodo =(request, response) => {
    const { id } = request.params;
    const { title, description, is_completed } = request.body || {};  

    if (!title && !description && is_completed === undefined) {
        return response.status(400).send({
            message: "Title, description or is_completed is required"
        });
    }

    const obj = {};
    if (title) obj.title = title;
    if (description) obj.description = description;
    if (is_completed !== undefined) obj.is_completed = is_completed;

    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, ...obj };
        }
        return todo;
    });

    return response.status(200).send({
        message: "Todo updated successfully",
        data: todos.find(todo => todo.id === id)
    });
};

module.exports = {createTodo , viewTodo ,deleteTodo,updateTodo }
    