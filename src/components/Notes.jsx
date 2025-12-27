import { useState, useEffect } from 'react';

const Notes = () => {
  const [notes, setNotes] = useState('');
  const [goals, setGoals] = useState(['']);

  // Load saved data from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem('productivity-notes');
    const savedGoals = localStorage.getItem('productivity-goals');
    
    if (savedNotes) setNotes(savedNotes);
    if (savedGoals) setGoals(JSON.parse(savedGoals));
  }, []);

  // Save notes to localStorage
  const handleNotesChange = (e) => {
    const value = e.target.value;
    setNotes(value);
    localStorage.setItem('productivity-notes', value);
  };

  // Add new goal
  const addGoal = () => {
    setGoals([...goals, '']);
  };

  // Update goal
  const updateGoal = (index, value) => {
    const newGoals = [...goals];
    newGoals[index] = value;
    setGoals(newGoals);
    localStorage.setItem('productivity-goals', JSON.stringify(newGoals));
  };

  // Remove goal
  const removeGoal = (index) => {
    const newGoals = goals.filter((_, i) => i !== index);
    setGoals(newGoals);
    localStorage.setItem('productivity-goals', JSON.stringify(newGoals));
  };

  return (
    <div className="dashboard-card">
      <h3>📚 Notes & Goals</h3>
      
      {/* Goals Section */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h4 style={{ margin: 0, fontSize: '16px' }}>🎯 Goals</h4>
          <button 
            onClick={addGoal}
            style={{ 
              width: 'auto', 
              padding: '5px 10px', 
              fontSize: '12px',
              backgroundColor: '#2ed573'
            }}
          >
            Add Goal
          </button>
        </div>
        
        {goals.map((goal, index) => (
          <div key={index} style={{ display: 'flex', gap: '5px', marginBottom: '8px' }}>
            <input
              type="text"
              placeholder={`Goal ${index + 1}`}
              value={goal}
              onChange={(e) => updateGoal(index, e.target.value)}
              style={{ flex: 1, padding: '5px' }}
            />
            <button
              onClick={() => removeGoal(index)}
              style={{
                width: 'auto',
                padding: '5px 8px',
                backgroundColor: '#ff4757',
                fontSize: '12px'
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Notes Section */}
      <div>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>📝 Quick Notes</h4>
        <textarea 
          placeholder="Write your notes, ideas, and reminders here..."
          value={notes}
          onChange={handleNotesChange}
          style={{ 
            width: '100%', 
            height: '120px', 
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            resize: 'vertical',
            fontFamily: 'inherit'
          }}
        />
        <p style={{ fontSize: '12px', color: '#666', margin: '5px 0 0 0' }}>
          Notes are automatically saved as you type
        </p>
      </div>
    </div>
  );
};

export default Notes;