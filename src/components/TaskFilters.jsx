// TaskFilters is a controlled filter/search component.
//
// It receives the current filter values from ProjectPage and reports changes
// back upward. This keeps ProjectPage as the source of truth for which tasks
// should be displayed.
function TaskFilters({ filters, onFilterChange }) {
  function handleChange(event) {
    const { name, value } = event.target;

    onFilterChange(name, value);
  }

  return (
    <section className="task-filters" aria-label="Task filters">
      <div className="form-field">
        <label htmlFor="searchTerm">Search tasks</label>
        <input
          id="searchTerm"
          name="searchTerm"
          type="search"
          value={filters.searchTerm}
          onChange={handleChange}
          placeholder="Search by title or description..."
        />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={filters.status}
            onChange={handleChange}
          >
            <option value="all">All statuses</option>
            <option value="backlog">Backlog</option>
            <option value="in-progress">In Progress</option>
            <option value="review">Review</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={filters.priority}
            onChange={handleChange}
          >
            <option value="all">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="type">Type</label>
          <select
            id="type"
            name="type"
            value={filters.type}
            onChange={handleChange}
          >
            <option value="all">All types</option>
            <option value="feature">Feature</option>
            <option value="bug">Bug</option>
            <option value="chore">Chore</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="sortBy">Sort tasks</label>
        <select
          id="sortBy"
          name="sortBy"
          value={filters.sortBy}
          onChange={handleChange}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="priority">Priority</option>
          <option value="status">Status</option>
          <option value="type">Type</option>
        </select>
      </div>
    </section>
  );
}

export default TaskFilters;