"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import type { Task, TaskList } from "@/lib/types";
import { api } from "@/lib/client-api";

type Filter = "all" | "done" | "pending";

/** Initialize browser state from the server-rendered task list. React state controls search, filters, editing and mutation feedback; updating state triggers a rerender. */
export default function TaskBoard({
  initial,
  initialError,
}: {
  initial: TaskList;
  initialError: string | null;
}) {
  const [tasks, setTasks] = useState<Task[]>(initial.data);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [error, setError] = useState<string | null>(initialError);
  const [busy, setBusy] = useState(false);
  const firstRender = useRef(true);

  // Filter ya search badalne par query parameters ke sath dobara fetch.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const params = new URLSearchParams({ limit: "100" });
    if (filter !== "all") params.set("completed", String(filter === "done"));
    if (query.trim()) params.set("q", query.trim());

    const timer = setTimeout(() => {
      api<TaskList>(`/api/tasks?${params}`)
        .then((list) => {
          setTasks(list.data);
          setError(null);
        })
        .catch((e: Error) => setError(e.message));
    }, 250); // debounce

    return () => clearTimeout(timer);
  }, [filter, query]);

  // Mutation helper: busy flag + error handling ek jagah.
  /** Execute a mutation with shared loading and error state. Finally clears busy even when the network request throws. */
  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  // CREATE (POST)
  /** Prevent the default form submission, validate the name, POST JSON to the Next.js handler, then append the persisted task and reset the input. */
  function addTask(e: FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    run(async () => {
      const task = await api<Task>("/api/tasks", {
        method: "POST",
        body: JSON.stringify({ name: newName, completed: false }),
      });
      setTasks((prev) => [...prev, task]);
      setNewName("");
    });
  }

  // PARTIAL UPDATE (PATCH): completed toggle
  /** PATCH only the completed field, then replace the matching task in state with the server response. */
  function toggle(task: Task) {
    run(async () => {
      const updated = await api<Task>(`/api/tasks/${task.id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed: !task.completed }),
      });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    });
  }

  // FULL UPDATE (PUT): rename
  /** PUT the complete editable task fields and exit edit mode after the backend confirms the update. */
  function saveEdit(task: Task) {
    run(async () => {
      const updated = await api<Task>(`/api/tasks/${task.id}`, {
        method: "PUT",
        body: JSON.stringify({ name: editName, completed: task.completed }),
      });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setEditingId(null);
    });
  }

  // DELETE
  /** Wait for DELETE to succeed before removing that ID from the local list. */
  function remove(task: Task) {
    run(async () => {
      await api<void>(`/api/tasks/${task.id}`, { method: "DELETE" });
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    });
  }

  return (
    <section>
      <form onSubmit={addTask} className="row">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New task name"
          maxLength={120}
          aria-label="New task name"
        />
        <button type="submit" disabled={busy || !newName.trim()}>
          Add
        </button>
      </form>

      <div className="row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tasks"
          aria-label="Search tasks"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as Filter)}
          aria-label="Filter tasks"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="done">Completed</option>
        </select>
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggle(task)}
              disabled={busy}
              aria-label={`Mark ${task.name} as ${task.completed ? "pending" : "completed"}`}
            />

            {editingId === task.id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  aria-label="Edit task name"
                  autoFocus
                />
                <button onClick={() => saveEdit(task)} disabled={busy || !editName.trim()}>
                  Save
                </button>
                <button className="ghost" onClick={() => setEditingId(null)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span className={task.completed ? "done" : ""}>{task.name}</span>
                <button
                  className="ghost"
                  onClick={() => {
                    setEditingId(task.id);
                    setEditName(task.name);
                  }}
                >
                  Edit
                </button>
                <button className="danger" onClick={() => remove(task)} disabled={busy}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {tasks.length === 0 && !error && <p className="muted">No tasks found.</p>}
    </section>
  );
}

/**
 * TaskBoard - Search, filter, create, edit, complete and delete tasks.
 *
 * Props: initial task list and initialError from server; manages local UI state.
 * Security: backend scopes task reads and mutations to verified account.
 * /tasks -> AuthWrapper -> TaskBoard (initial, initialError)
 *   |-- GET/POST /api/tasks
 *   `-- PATCH/PUT/DELETE /api/tasks/[id]
 */
