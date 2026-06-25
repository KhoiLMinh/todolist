import React, { useState, useEffect } from 'react';
import API, { endpoints } from '../configs/Apis';
import TodoList from '../components/TodoList';
import { Card, Form, Button, Container } from 'react-bootstrap';

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [tittle, setTittle] = useState('');
  const [body, setBody] = useState('');

  const fetchTodos = async () => {
    try {
      const response = await API.get(endpoints['todos']);
      setTodos(response.data);
    } catch (error) {
      console.error("Lỗi khi tải danh sách Todo:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!tittle.trim()) return;

    try {
      await API.post(endpoints['todos'], { tittle, body, completed: false });
      setTittle('');
      setBody('');
      fetchTodos();
    } catch (error) {
      console.error("Lỗi khi thêm Todo:", error);
    }
  };

  const completeTodo = async (id) => {
    try {
      await API.patch(endpoints['complete-todo'](id));
      fetchTodos();
    } catch (error) {
      console.error("Lỗi khi cập nhật trạng thái:", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await API.delete(endpoints['todo-details'](id));
      fetchTodos();
    } catch (error) {
      console.error("Lỗi khi xóa Todo:", error);
    }
  };

  return (
    <Container style={{ maxWidth: '420px' }}>
      <Card className="shadow-sm border-1 rounded-3">
        <Card.Header className="bg-pink-theme text-center py-3 border-0">
          <h5 className="mb-0 fw-bold">Ghi chú của tôi</h5>
        </Card.Header>
        
        <Card.Body className="p-3">
          <Form onSubmit={addTodo} className="border-bottom pb-3">
            <Form.Group className="mb-2">
              <Form.Control 
                type="text" 
                placeholder="Tiêu đề..." 
                value={tittle} 
                onChange={(e) => setTittle(e.target.value)} 
                required 
                style={{ borderColor: '#ffe5ec' }}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Control 
                type="text" 
                placeholder="Nội dung ghi chú..." 
                value={body} 
                onChange={(e) => setBody(e.target.value)} 
                style={{ borderColor: '#ffe5ec' }}
              />
            </Form.Group>
            <Button type="submit" className="w-100 btn-pink-submit fw-bold btn-sm py-2">
              Tạo ghi chú
            </Button>
          </Form>
          
          <TodoList 
            todos={todos} 
            completeTodo={completeTodo} 
            deleteTodo={deleteTodo} 
          />
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Home;