const { pool } = require("../config/db");

// Get all todos
const getTodos = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM todo");
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "No todos found" });
        }
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "server error" });
    }
};

//get todo by id

const getTodoById = async (req, res) => {
    const { id } = req.params;

    if (isNaN(id)) {
        return res.status(400).json({
            error: "ID must be a number",
        });
    }
    const numId = parseInt(id);
    if (numId <= 0) {
        return res.status(400).json({
            error: "ID must be a positive number",
        });
    }

    try {
        const result = await pool.query("SELECT * FROM todo WHERE id = $1", [
            numId,
        ]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "server error" });
    }
};

//create todo

const createTodo = async (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ error: "Name is required" });
    }

    if (typeof name !== "string") {
        return res.status(400).json({ error: "Name must be text" });
    }

    if (name.trim().length === 0) {
        return res.status(400).json({ error: "Name cannot be empty" });
    }

    if (name.trim().length < 3) {
        return res.status(400).json({
            error: "Name must be at least 3 characters",
        });
    }

    if (name.length > 255) {
        return res.status(400).json({
            error: "Name is too long (max 255 characters)",
        });
    }

    try {
        const data = await pool.query("INSERT INTO todo (name) VALUES ($1) RETURNING *", [
            name.trim(),
        ]);
        res.status(201).json({
            message: "Todo created successfully",
            data: data.rows[0],
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "server error" });
    }
};

//update todo

const updateTodo = async (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    if (isNaN(id)) {
        return res.status(400).json({
            error: "ID must be a number",
        });
    }
    const numId = parseInt(id);
    if (numId <= 0) {
        return res.status(400).json({
            error: "ID must be a positive number",
        });
    }
    if (!name) {
        return res.status(400).json({ error: "Name is required" });
    }

    if (typeof name !== "string") {
        return res.status(400).json({ error: "Name must be text" });
    }

    if (name.trim().length === 0) {
        return res.status(400).json({ error: "Name cannot be empty" });
    }

    if (name.trim().length < 3) {
        return res.status(400).json({
            error: "Name must be at least 3 characters",
        });
    }

    if (name.length > 255) {
        return res.status(400).json({
            error: "Name is too long (max 255 characters)",
        });
    }

    try {
        const sortingData = await pool.query("select * from todo where id = $1", [
            numId,
        ]);
        if (sortingData.rows.length === 0) {
            return res.status(404).json({ message: "Todo not found" });
        }
        const data = await pool.query("UPDATE todo SET name = $1 WHERE id = $2 RETURNING *", [name.trim(), numId]);
        res.status(200).json({
            message: "Todo updated successfully",
            data: data.rows[0],
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "server error" });
    }
};

const deleteTodo = async (req, res) => {
    const { id } = req.params;
    if (isNaN(id)) {
        return res.status(400).json({
            error: "ID must be a number",
        });
    }
    const numId = parseInt(id);
    if (numId <= 0) {
        return res.status(400).json({
            error: "ID must be a positive number",
        });
    }
    try {
        const sortingData = await pool.query("select * from todo where id = $1", [
            numId,
        ]);
        if (sortingData.rows.length === 0) {
            return res.status(404).json({ message: "Todo not found" });
        }
        const data = await pool.query("DELETE FROM todo WHERE id = $1 RETURNING *", [numId]);
        res.status(200).json({
            message: "Todo deleted successfully",
            data: data.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "server error" });
    }
};

module.exports = { getTodos, getTodoById, createTodo, updateTodo, deleteTodo };
