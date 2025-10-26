import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";

export default function TodoDetail() {
    const { id } = useParams();
    const { todos, dispatch } = useTodos();
    const navigate = useNavigate();

    const task = todos.find(t => t.id === id);
    const [title, setTitle] = React.useState(task?.title || "");
    const [notes, setNotes] = React.useState(task?.notes || "");

React.useEffect(() => {
    if (task) { setTitle(task.title); setNotes(task.notes || ""); }
}, [id]); 

if (!task) {
    return (
    <section className="panel">
        <p>Task not found.</p>
        <button onClick={() => navigate("/todos")}>Back to list</button>
    </section>
    );
}

function save(e) {
    e.preventDefault();
    dispatch({ type: "update", id, patch: { title: title.trim() || "Untitled", notes } });
    navigate("/todos");
}

return (
    <section className="panel">
        <button onClick={() => navigate(-1)}>&larr; Back</button>
        <h1 style={{ marginTop: ".5rem" }}>Edit Task</h1>

    <form onSubmit={save} style={{ display: "grid", gap: ".75rem", marginTop: ".5rem" }}>
        <label>
            <div className="muted" style={{ marginBottom: ".25rem" }}>Title</div>
            <input value={title} onChange={e => setTitle(e.target.value)} />
        </label>

        <label>
            <div className="muted" style={{ marginBottom: ".25rem" }}>Notes</div>
            <textarea rows={6} value={notes} onChange={e => setNotes(e.target.value)} />
        </label>

        <div className="row" style={{ marginTop: ".25rem" }}>
            <button type="submit">Save</button>
            <button type="button" onClick={() => { dispatch({ type: "toggle", id }); navigate("/todos"); }}>
            {task.done ? "Mark Undone" : "Mark Done"}
            </button>
            <button type="button" onClick={() => { dispatch({ type: "remove", id }); navigate("/todos"); }}>
            Delete </button>
        </div>
        </form>
    </section>
);
}
