import { useEffect, useState } from 'react';
import Protected from '../components/Protected';
import TaskForm from '../components/TaskForm';
import TaskFilters from '../components/TaskFilters';
import TaskList from '../components/TaskList';
import { createTask, fetchTasks, updateTask, deleteTask } from '../services/api';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);

  const loadTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTasks({ page, limit: 6, ...filters });
      setTasks(data.tasks);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [page, filters]);

  const handleCreate = async (payload) => {
    setError('');
    try {
      if (editing) {
        const updated = await updateTask(editing.id, payload);
        setTasks((prev) => prev.map((t) => (t.id === editing.id ? updated.task : t)));
        setEditing(null);
      } else {
        const created = await createTask(payload);
        setTasks((prev) => [created.task, ...prev]);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const prevPage = () => setPage((p) => Math.max(1, p - 1));
  const nextPage = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <Protected>
      <div className="dashboard">
        <div className="top">
          <TaskForm onSubmit={handleCreate} initialTask={editing} />
          <TaskFilters onFilter={handleFilter} />
        </div>
        {error && <div className="error">{error}</div>}
        {loading ? <div className="center">Loading...</div> : <TaskList tasks={tasks} onEdit={setEditing} onDelete={handleDelete} />}
        <div className="pager">
          <button onClick={prevPage} disabled={page === 1}>Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button onClick={nextPage} disabled={page === totalPages}>Next</button>
        </div>
      </div>
    </Protected>
  );
};

export default Dashboard;
