const express = require('express');
const TodoList = require('./todo');

const app = express();
const port = process.env.PORT || 3000;
const todoList = new TodoList();

app.use(express.json());

// Lister tous les todos
app.get('/todos', (req, res) => {
  res.json(todoList.getTodos());
});

// Ajouter un todo
app.post('/todos', (req, res) => {
  try {
    const { title } = req.body;
    const todo = todoList.addTodo(title);
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Compléter un todo
app.patch('/todos/:id/complete', (req, res) => {
  try {
    const todo = todoList.completeTodo(parseInt(req.params.id));
    res.json(todo);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('<h1>Application Todo List en ligne !</h1><p>Utilisez /todos pour voir la liste.</p>');
});

app.listen(port, () => {
  console.log(`Application Todo List en ligne sur le port ${port}`);
});
