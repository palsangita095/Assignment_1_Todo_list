import { useState } from "react";
import TodoService from "../TodoService";
import { FaEdit, FaCheck } from "react-icons/fa";
import { GiCancel } from "react-icons/gi";
import { RiDeleteBin5Fill } from "react-icons/ri";
import TodoForm from "./TodoForm";
import type TodoTypes from "../todo";

const Todo = () => {
  const [todos, setTodos] = useState<TodoTypes[]>(TodoService.getTodos());
  const [editingTodoId, setEditingTodoId] = useState<number | null>(null);
  const [editedTodoText, setEditedTodoText] = useState<string>("");

  
  const handleEditStart = (id: number, text: string) => {
    setEditingTodoId(id);
    setEditedTodoText(text);
  };

  
  const handleEditCancel = () => {
    setEditingTodoId(null);
    setEditedTodoText("");
  };


  const handleEditSave = (id: number) => {
    if (editedTodoText.trim() === "") return;

    const existingTodo = todos.find((t) => t.id === id);
    if (!existingTodo) return;

    const updatedTodo: TodoTypes = {
      ...existingTodo,
      text: editedTodoText,
    };

    TodoService.updateTodo(updatedTodo);

    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? updatedTodo : todo))
    );

    setEditingTodoId(null);
    setEditedTodoText("");
  };


  const handleToggleComplete = (todo: TodoTypes) => {
    const updatedTodo: TodoTypes = {
      ...todo,
      completed: !todo.completed,
    };

    TodoService.updateTodo(updatedTodo);

    setTodos((prev) => prev.map((t) => (t.id === todo.id ? updatedTodo : t)));
  };

  
  const handleDeleteTodo = (id: number) => {
    TodoService.deleteTodo(id);
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todoContainer">
     
      <TodoForm setTodos={setTodos} />

     
      <div className="todos">
        {todos.map((todo) => (
          <div className="items" key={todo.id}>
            {editingTodoId === todo.id ? (
              
              <div className="editText">
                <input
                  type="text"
                  value={editedTodoText}
                  onChange={(e) => setEditedTodoText(e.target.value)}
                  autoFocus
                />

                <button onClick={() => handleEditSave(todo.id)}>
                  <FaCheck />
                </button>

                <button className="cancelBtn" onClick={handleEditCancel}>
                  <GiCancel />
                </button>
              </div>
            ) : (
             
              <div className="editBtn">
                <div className="todoText">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggleComplete(todo)}
                  />

                  <span
                    style={{
                      textDecoration: todo.completed ? "line-through" : "none",
                      opacity: todo.completed ? 0.6 : 1,
                    }}
                  >
                    {todo.text}
                  </span>
                </div>

                <button onClick={() => handleEditStart(todo.id, todo.text)}>
                  <FaEdit />
                </button>
              </div>
            )}

            <button onClick={() => handleDeleteTodo(todo.id)}>
              <RiDeleteBin5Fill />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;
