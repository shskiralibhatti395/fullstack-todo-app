const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://wdev48710_db_user:shakir1234@cluster0.hpvcwu0.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected!"))
.catch((err) => console.log(err))

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
})
const User = mongoose.model("User", userSchema)

const SECRET = "shakir_secret_key"

const todoSchema = new mongoose.Schema({
  title: String,
  completed: Boolean
})
const Todo = mongoose.model("Todo", todoSchema)

app.post("/register", async(req,res) =>{
  const {name , email, password} = req.body
  const hashedPassword = await bcrypt.hash(password,10)
  const user = new User({ name, email, password: hashedPassword})
  await user.save()
  res.send("user registered")
})

app.post("/login", async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user) return res.send("User not found!")
  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) return res.send("Wrong password!")
  const token = jwt.sign({ id: user._id }, SECRET)
  res.json({ token })
})

app.get("/todos", async (req, res) => {
  const todos = await Todo.find()
  res.json(todos)
})

app.post("/todos", async (req, res) => {
  const todo = new Todo(req.body)
  await todo.save()
  res.json(todo)
})

app.delete("/todos/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id)
  res.send("Todo deleted")
})

app.listen(5000, () => {
  console.log("Server running at port 5000")
})