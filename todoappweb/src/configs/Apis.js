import axios from "axios";
import cookies from 'react-cookies';


export const endpoints = {
    'todos': '/todos',
    'todo-details': (todoId) => `/todos/${todoId}`,
    'complete-todo': (todoId) => `/todos/${todoId}/complete`,
}

export default axios.create({
    baseURL: "http://localhost:8080/api/"
});