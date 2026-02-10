'use client';

import { useState, useEffect } from 'react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const EXERCISE_TYPES = [
  '💪 Strength Training',
  '🏃 Cardio',
  '🧘 Yoga',
  '🚴 Cycling',
  '🏊 Swimming',
  '🏋️ Weightlifting',
  '🤸 Stretching',
  '🥾 Hiking',
  '⚽ Sports',
  '🥊 Boxing'
];

export default function WorkoutPlanner() {
  const [workouts, setWorkouts] = useState({});
  const [selectedDay, setSelectedDay] = useState(null);
  const [exerciseType, setExerciseType] = useState('');
  const [duration, setDuration] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('workouts');
    if (saved) {
      setWorkouts(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = () => {
    if (!selectedDay || !exerciseType || !duration) return;

    const newWorkout = {
      id: Date.now(),
      type: exerciseType,
      duration: parseInt(duration),
      notes: notes
    };

    setWorkouts(prev => ({
      ...prev,
      [selectedDay]: [...(prev[selectedDay] || []), newWorkout]
    }));

    setExerciseType('');
    setDuration('');
    setNotes('');
    setSelectedDay(null);
  };

  const deleteWorkout = (day, id) => {
    setWorkouts(prev => ({
      ...prev,
      [day]: prev[day].filter(w => w.id !== id)
    }));
  };

  const getTotalMinutes = (day) => {
    return (workouts[day] || []).reduce((sum, w) => sum + w.duration, 0);
  };

  const getWeekTotal = () => {
    return DAYS.reduce((sum, day) => sum + getTotalMinutes(day), 0);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '10px', fontSize: '32px' }}>
          💪 Weekly Workout Planner
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', textAlign: 'center', marginBottom: '30px' }}>
          Total this week: <strong>{getWeekTotal()} minutes</strong>
        </p>

        {/* Weekly Schedule */}
        <div style={{ display: 'grid', gap: '15px', marginBottom: '30px' }}>
          {DAYS.map(day => (
            <div key={day} style={{
              background: 'white',
              borderRadius: '15px',
              padding: '20px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h2 style={{ margin: 0, fontSize: '20px', color: '#333' }}>{day}</h2>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', color: '#666' }}>{getTotalMinutes(day)} min</span>
                  <button
                    onClick={() => setSelectedDay(selectedDay === day ? null : day)}
                    style={{
                      background: selectedDay === day ? '#667eea' : '#e0e7ff',
                      color: selectedDay === day ? 'white' : '#667eea',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 16px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}
                  >
                    {selectedDay === day ? '✕ Cancel' : '+ Add'}
                  </button>
                </div>
              </div>

              {/* Add Workout Form */}
              {selectedDay === day && (
                <div style={{
                  background: '#f8f9ff',
                  padding: '15px',
                  borderRadius: '10px',
                  marginBottom: '15px'
                }}>
                  <select
                    value={exerciseType}
                    onChange={(e) => setExerciseType(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      marginBottom: '10px',
                      borderRadius: '8px',
                      border: '2px solid #e0e7ff',
                      fontSize: '14px'
                    }}
                  >
                    <option value="">Select exercise type...</option>
                    {EXERCISE_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Duration (minutes)"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      marginBottom: '10px',
                      borderRadius: '8px',
                      border: '2px solid #e0e7ff',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Notes (optional)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      marginBottom: '10px',
                      borderRadius: '8px',
                      border: '2px solid #e0e7ff',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                  <button
                    onClick={addWorkout}
                    disabled={!exerciseType || !duration}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: exerciseType && duration ? '#667eea' : '#ccc',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: exerciseType && duration ? 'pointer' : 'not-allowed',
                      fontSize: '16px',
                      fontWeight: '600'
                    }}
                  >
                    Add Workout
                  </button>
                </div>
              )}

              {/* Workout List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(workouts[day] || []).length === 0 ? (
                  <p style={{ color: '#999', textAlign: 'center', margin: '10px 0', fontSize: '14px' }}>
                    No workouts planned
                  </p>
                ) : (
                  (workouts[day] || []).map(workout => (
                    <div
                      key={workout.id}
                      style={{
                        background: '#f8f9ff',
                        padding: '15px',
                        borderRadius: '10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'start'
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '5px' }}>
                          {workout.type}
                        </div>
                        <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                          ⏱️ {workout.duration} minutes
                        </div>
                        {workout.notes && (
                          <div style={{ fontSize: '13px', color: '#888', fontStyle: 'italic' }}>
                            {workout.notes}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => deleteWorkout(day, workout.id)}
                        style={{
                          background: '#fee',
                          color: '#c33',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '6px 12px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          marginLeft: '10px'
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
          Data saved locally in your browser
        </div>
      </div>
    </div>
  );
}
