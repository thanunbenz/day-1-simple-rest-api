const { getTodos, getTodoById, createTodo,updateTodo,deleteTodo } = require('../controllers/todo');
const express = require('express');
const router = express.Router();

// Route to get all todos
router.get('/todos', getTodos);
// Route to get a todo by ID
router.get('/todos/:id', getTodoById);
// Route to create a new todo
router.post('/todos', createTodo);
// Route to update a todo by ID
router.put('/todos/:id', updateTodo);
// Route to delete a todo by ID
router.delete('/todos/:id', deleteTodo);

module.exports = router;