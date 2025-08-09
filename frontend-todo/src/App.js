import React from "react";
import "./App.css";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="app">
      <div className="card">
      <h1 className="title"> MY TodoList </h1>
        <TodoList />
      </div>
    </div>
  );
}
