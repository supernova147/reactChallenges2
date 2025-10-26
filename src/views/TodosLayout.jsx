import React from "react";
import { Outlet } from "react-router-dom";
import { TodosProvider } from "../hooks/useTodos";

export default function TodosLayout() {
return (
    <TodosProvider>
        <Outlet />
    </TodosProvider>
);
}
