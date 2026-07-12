const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://wdev48710_db_user:shakir1234@cluster0.hpvcwu0.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err))

const todoSchema = new mongoose.Schema({
    title: String,
    completed: Boolean
})

// Model ka naam 'Todo' hai
const Todo = mongoose.model("Todo", todoSchema)

// POST Route — Naya todo add karne ke liye
app.post("/todos", async (req, res) => {
    try {
        // Todo (Model) aur newTodo (Variable) ke naam bilkul theek kar diye hain
        const newTodo = new Todo(req.body)
        await newTodo.save()
        res.send("Todo added!")
    } catch (err) {
        res.status(500).send("Error!")
    }
})

// GET Route — Saare todos dekhne ke liye
app.get("/todos", async (req, res) => {
    try {
        const todos = await Todo.find()
        res.json(todos)
    } catch (err) {
        res.status(500).send("Error!")
    }
})

// DELETE Route
app.delete("/todos/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id)
    res.send("Todo deleted!")
  } catch (err) {
    res.status(500).send("Error!")
  }
})

app.listen(5001, () => {
    console.log("Todo Server running at port 5001")
})
