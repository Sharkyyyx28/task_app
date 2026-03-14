import { useState } from 'react';

const TaskFilters = ({ onFilter }) => {
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');

  const apply = () => onFilter({ status, search });

  return (
    <div className="filters card">
      <div className="field inline">
        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <div className="field inline">
        <label>Search</label>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title" />
      </div>
      <button onClick={apply}>Apply</button>
    </div>
  );
};

export default TaskFilters;
