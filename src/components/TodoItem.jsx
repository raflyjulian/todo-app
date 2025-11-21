import { useState } from "react";
import "./TodoItem.css";
import { useDispatch } from "react-redux";
import { changeStatus, deleteTodo, editTodo } from "../store/actions";

function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [editCategory, setEditCategory] = useState(todo.category);

  function handleSave() {
    dispatch(editTodo(todo.id, editTitle, editDescription, editCategory));
    setIsEditing(false);
  }

  return (
    <div className="todo-item">
      {isEditing ? (
        <>
          <input
            className="edit-input"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
          />
          <textarea
            className="edit-textarea"
            value={editDescription}
            onChange={(event) => setEditDescription(event.target.value)}
          />
          <select
            className="edit-category"
            value={editCategory}
            onChange={(event) => setEditCategory(event.target.value)}
          >
            <option value="Work">Work</option>
            <option value="Study">Study</option>
            <option value="Hobby">Hobby</option>
          </select>
          <button onClick={handleSave} className="save-btn">
            Save
          </button>
        </>
      ) : (
        <>
          <div>
            <h3 className="todo-title">{todo.title}</h3>
            <p className="todo-desc">{todo.description}</p>
            <p className="todo-category">{todo.category}</p>
          </div>

          <div className="actions">
            <select
              className={`status-select ${
                todo.status === "Plan"
                  ? "status-plan"
                  : todo.status === "Progress"
                  ? "status-progress"
                  : "status-done"
              }`}
              value={todo.status}
              onChange={(event) => dispatch(changeStatus(todo.id, event.target.value))}
            >
              <option value="Plan">Plan</option>
              <option value="Progress">Progress</option>
              <option value="Done">Done</option>
            </select>

            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="delete-btn" onClick={() => dispatch(deleteTodo(todo.id))}>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;
