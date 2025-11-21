import { useState } from "react";
import "./TodoForm.css";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "../store/actions";

function TodoForm({ onClose }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.loading);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Work");

  const handleSubmit = (event) => {
    event.preventDefault();

    const newTodo = {
      id: Date.now(),
      title,
      description,
      category,
      status: "Plan",
    };
    dispatch(addTodo(newTodo));
    setTitle("");
    setDescription("");
    setCategory("Work");
    if (onClose) onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-group">
        <label className="label">Nama Tugas</label>
        <input
          type="text"
          className="input-box"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="label">Description</label>
        <textarea
          type="text"
          className="input-box"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="label">Category</label>
        <select
          className="input-box"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Hobby">Hobby</option>
        </select>
      </div>
      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? <div className="spinner">Submitting...</div> : "Submit"}
      </button>
    </form>
  );
}

export default TodoForm;