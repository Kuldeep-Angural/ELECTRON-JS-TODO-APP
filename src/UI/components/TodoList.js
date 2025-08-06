import DeleteIcon from "@mui/icons-material/Delete";
import {
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const response = await window.api.todos.getAll();
      if (response.success) {
        // Extract dataValues from Sequelize instances
        const formattedTodos = response.todos.map((todo) => todo.dataValues);
        setTodos(formattedTodos);
      }
    } catch (error) {
      console.error("Error loading todos:", error);
    }
  };

  const handleDelete = async (dt) => {
    try {
      const response = await window.api.todos.delete(dt);
      if (response.success) {
        await loadTodos();
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const response = await window.api.todos.add(newTodo);
      if (response.success) {
        setNewTodo("");
        await loadTodos();
      }
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", p: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Todo List
      </Typography>

      {/* Add Todo Form */}
      <Box component="form" onSubmit={handleAddTodo} sx={{ mb: 4 }}>
        <TextField
          fullWidth
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo"
          variant="outlined"
          sx={{ mb: 1 }}
        />
        <Button type="submit" variant="contained" fullWidth>
          Add Todo
        </Button>
      </Box>

      {/* Todo List */}
      <List>
        {todos.map((todo) => {
          console.log(todo);
          return (
            <ListItem
              key={todo?.ToDo}
              sx={{
                bgcolor: "background.paper",
                mb: 1,
                borderRadius: 1,
                boxShadow: 1,
                color: "black",
              }}
              secondaryAction={
                <IconButton
                  edge="end"
                  onClick={() => handleDelete(todo?.DT)}
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              }
            >
              {todo.ToDo}
            </ListItem>
          );
        })}
      </List>

      {todos.length === 0 && (
        <Typography color="text.secondary" align="center">
          No todos yet. Add one above!
        </Typography>
      )}
    </Box>
  );
};

export default TodoList;
