import { useEffect, useState } from "react";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import { useDispatch, useSelector } from "react-redux";
import { fetchTimeRequest } from "./store/actions";

function App() {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos);
  const time = useSelector((state) => state.time);
  const loading = useSelector((state) => state.loading);
  const error = useSelector((state) => state.error);

  const [showForm, setShowForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchKeywordFilter, setSearchKeywordFilter] = useState("");

  useEffect(() => {
    dispatch(fetchTimeRequest());
  }, [dispatch]);

  const filteredTodos = todos.filter((todo) => {
    const matchStatus = statusFilter ? todo.status === statusFilter : true;
    const matchCategory = categoryFilter
      ? todo.category === categoryFilter
      : true;
    const matchKeyword = searchKeywordFilter
      ? todo.title.toLowerCase().includes(searchKeywordFilter.toLowerCase()) ||
        todo.description
          .toLowerCase()
          .includes(searchKeywordFilter.toLowerCase())
      : true;

    return matchStatus && matchCategory && matchKeyword;
  });

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">TODO APP</h1>
        <div className={`time-display ${loading ? "loading" : ""}`}>
          {loading ? (
            <div className="spinner"></div>
          ) : error ? (
            <span>Error: {error}</span>
          ) : (
            <span>
              Current Time: {time ? new Date(time).toLocaleString() : "N/A"}
            </span>
          )}
        </div>
        <button
          className="add-header-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close" : "Add"}
        </button>
      </div>

      {showForm && <TodoForm onClose={() => setShowForm(false)} />}
      <TodoFilter
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        searchKeyword={searchKeywordFilter}
        setSearchKeyword={setSearchKeywordFilter}
      />
      <TodoList todos={filteredTodos} />
    </div>
  );
}

export default App;
