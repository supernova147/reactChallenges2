import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Counter from "./views/Counter";
import Movies from "./views/Movies";

import NavBar from "./components/NavBar.jsx"
import MovieDetail from "./views/MoviesDetail.jsx";

import TodosLayout from "./views/TodosLayout";
import TodosList from "./views/TodosList";
import TodoDetail from "./views/TodoDetail";


export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route>
          <Route path="/" element={<Counter />} />

          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          
          <Route path="/todos" element={<TodosLayout />}>
            <Route index element={<TodosList />} />
            <Route path=":id" element={<TodoDetail />} />
          </Route>

          <Route path="*" element={<div className="panel">Not found</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
