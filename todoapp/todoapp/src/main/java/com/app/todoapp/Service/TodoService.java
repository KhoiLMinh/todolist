package com.app.todoapp.Service;

import com.app.todoapp.model.TodoEntity;
import com.app.todoapp.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TodoService {
    private final TodoRepository todoRepository;

    public TodoEntity create(String tittle, Boolean complete, String body){
        TodoEntity todoEntity = TodoEntity.builder().
                tittle(tittle).completed(complete).body(body).
                build();
        return todoRepository.save(todoEntity);
    }

    public TodoEntity update(Long id){
        TodoEntity todoEntity = todoRepository.findById(id).orElseThrow(()-> new RuntimeException("Todo not found"));
        todoEntity.setCompleted(true);
        return todoRepository.save(todoEntity);
    }

    public void delete(Long id){
        if(!todoRepository.existsById(id))
            throw new RuntimeException("Todo not found");
        todoRepository.deleteById(id);
    }

    public List<TodoEntity> getAll() {
        return todoRepository.findAll();
    }

    public TodoEntity getById(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));
    }
}
