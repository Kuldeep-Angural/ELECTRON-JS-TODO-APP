import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

const TodoForm = ({ onTodoAdded }) => {
    const [todo, setTodo] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!todo.trim()) return;

        const dt = Date.now();
        const response = await window.api.todos.add(todo, dt);
        
        if (response.success) {
            setTodo('');
            onTodoAdded && onTodoAdded();
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <TextField
                fullWidth
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                placeholder="Add a new todo"
                margin="normal"
            />
            <Button type="submit" variant="contained" sx={{ mt: 1 }}>
                Add Todo
            </Button>
        </Box>
    );
};

export default TodoForm;