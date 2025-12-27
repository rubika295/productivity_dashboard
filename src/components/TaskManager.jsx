import { useState, useEffect } from 'react';
import { taskAPI } from '../utils/api';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    priority: 'Medium',
    timeEstimate: 30,
    reminder: ''
  });

  // Load tasks on component mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await taskAPI.getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await taskAPI.createTask(newTask);
      setNewTask({ title: '', priority: 'Medium', timeEstimate: 30, reminder: '' });
      setShowForm(false);
      loadTasks();
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const toggleTask = async (taskId) => {
    try {
      await taskAPI.toggleTask(taskId);
      loadTasks();
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await taskAPI.deleteTask(taskId);
      loadTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return '#ff4757';
      case 'Medium': return '#ffa502';
      case 'Low': return '#2ed573';
      default: return '#747d8c';
    }
  };

  return (
    <div className="dashboard-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>📝 Tasks</h3>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ width: 'auto', padding: '5px 10px', fontSize: '14px' }}
        >
          {showForm ? 'Cancel' : 'Add Task'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginTop: '15px', padding: '15px', background: '#f8f9fa', borderRadius: '5px' }}>
          <input
            type="text"
            placeholder="Task title"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            required
            style={{ marginBottom: '10px' }}
          />
          
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <select
              value={newTask.priority}
              onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
              style={{ flex: 1 }}
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
            
            <input
              type="number"
              placeholder="Minutes"
              value={newTask.timeEstimate}
              onChange={(e) => setNewTask({ ...newTask, timeEstimate: parseInt(e.target.value) })}
              min="5"
              style={{ flex: 1 }}
            />
          </div>

          <input
            type="datetime-local"
            value={newTask.reminder}
            onChange={(e) => setNewTask({ ...newTask, reminder: e.target.value })}
            style={{ marginBottom: '10px' }}
          />

          <button type="submit" style={{ width: '100%' }}>Add Task</button>
        </form>
      )}

      <div style={{ marginTop: '15px' }}>
        {tasks.length === 0 ? (
          <p>No tasks yet. Add your first task!</p>
        ) : (
          tasks.map(task => (
            <div key={task._id} style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px',
              margin: '5px 0',
              background: task.completed ? '#f1f3f4' : 'white',
              border: '1px solid #e0e0e0',
              borderRadius: '5px',
              borderLeft: `4px solid ${getPriorityColor(task.priority)}`
            }}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task._id)}
                style={{ marginRight: '10px' }}
              />
              
              <div style={{ flex: 1 }}>
                <div style={{ 
                  textDecoration: task.completed ? 'line-through' : 'none',
                  fontWeight: 'bold'
                }}>
                  {task.title}
                </div>
                <div style={{ fontSize: '12px', color: '#666' }}>
                  {task.priority} • {task.timeEstimate}min
                </div>
              </div>

              <button
                onClick={() => deleteTask(task._id)}
                style={{
                  background: '#ff4757',
                  color: 'white',
                  border: 'none',
                  padding: '5px 8px',
                  borderRadius: '3px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  width: 'auto'
                }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskManager;