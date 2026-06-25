import React from 'react';
import { ListGroup, Button, Stack } from 'react-bootstrap';

const TodoList = ({ todos, completeTodo, deleteTodo }) => {
  if (!todos || todos.length === 0) {
    return <p className="text-center text-muted my-3 small">Chưa có ghi chú nào.</p>;
  }

  return (
    <div className="todo-list-container">
      <ListGroup variant="flush">
        {todos.map((todo) => (
          <ListGroup.Item 
            key={todo.id} 
            className="d-flex justify-content-between align-items-center px-0 py-2"
            style={{ backgroundColor: 'transparent' }}
          >
            <div className="me-auto" style={{ maxWidth: '75%' }}>
              <h6 className={`mb-0 ${todo.completed ? 'text-decoration-line-through text-muted font-weight-normal' : ''}`} style={{ color: '#4a0e17' }}>
                {todo.tittle}
              </h6>
              {todo.body && (
                <p className="mb-0 small text-muted text-truncate">
                  {todo.body}
                </p>
              )}
            </div>
            
            <Stack direction="horizontal" gap={1}>
              {!todo.completed && (
                <Button size="sm" variant="link" className="text-success text-decoration-none p-1" onClick={() => completeTodo(todo.id)}>
                  ✓
                </Button>
              )}
              <Button size="sm" variant="link" className="text-danger text-decoration-none p-1" onClick={() => deleteTodo(todo.id)}>
                ✕
              </Button>
            </Stack>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default TodoList;