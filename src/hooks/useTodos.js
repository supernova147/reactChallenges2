import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const TodosContext = createContext(null);
export function useTodos() {
    const ctx = useContext(TodosContext);
    if (!ctx) throw new Error("useTodos must be used within <TodosProvider>");
    return ctx;
}

function reducer(state, action) {
switch (action.type) {
    case "add":
        return [
        ...state,
        { id: crypto.randomUUID(), title: action.title, notes: "", done: false, createdAt: Date.now() },
    ];
    case "toggle":
        return state.map(t => t.id === action.id ? { ...t, done: !t.done } : t);
    case "remove":
        return state.filter(t => t.id !== action.id);
    case "update":
        return state.map(t => t.id === action.id ? { ...t, ...action.patch } : t);
    default:
        return state;
    }
}

export function TodosProvider({ children }) {
const [todos, dispatch] = useReducer(
    reducer,
    [],
    () => {
        try { return JSON.parse(localStorage.getItem("todos_v1") || "[]"); }
        catch { return []; }
    }
);

useEffect(() => {
    localStorage.setItem("todos_v1", JSON.stringify(todos));
    }, [todos]);

    const value = useMemo(() => ({ todos, dispatch }), [todos]);
    return <TodosContext.Provider value={value}>{children}</TodosContext.Provider>;
}
