import React, { createContext, useState } from "react";

export const TodoContext = createContext();

function SyncTodo({ children }) {
  const [todos, setTodos] = useState([
        {
            id:1,
            name:"Ramziya",
            status:false
        },
        {
            id:2,
            name:"Rohila",
            status:true
        },
        {
            id:3,
            name:"Migjona",
            status:false
        },
        {
            id:4,
            name:"Damir",
            status:true
        }
  ]);

  const addTodo = (name, status) => {
    const newTodo = {
      id: Date.now(),
      name,
      status,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

 
  const editTodo = (id, newName, newStatus) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, name: newName, status: newStatus } : t
      )
    );
  };


  const toggleStatus = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: !t.status } : t
      )
    );
  };

  return (
    <TodoContext.Provider
      value={{ todos, addTodo, deleteTodo, editTodo, toggleStatus }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export default SyncTodo;
