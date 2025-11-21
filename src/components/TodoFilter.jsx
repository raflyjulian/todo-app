import './TodoFilter.css'

function TodoFilter({
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  searchKeyword,
  setSearchKeyword,
}) {
  return (
    <div className="filter-container">
      <select
        value={statusFilter}
        onChange={(event) => setStatusFilter(event.target.value)}
      >
        <option value="">All Status</option>
        <option value="Plan">Plan</option>
        <option value="Progress">Progress</option>
        <option value="Done">Done</option>
      </select>

      <select
        value={categoryFilter}
        onChange={(event) => setCategoryFilter(event.target.value)}
      >
        <option value="">All Categories</option>
        <option value="Work">Work</option>
        <option value="Study">Study</option>
        <option value="Hobby">Hobby</option>
      </select>

      <input
        type="text"
        placeholder="Search..."
        value={searchKeyword}
        onChange={(event) => setSearchKeyword(event.target.value)}
      />
    </div>
  );
}

export default TodoFilter;
