import React, { useState, useEffect } from 'react';
import { addTask } from './daftarTask';
import AddTaskForm from './components/AddTaskForm';

function AddTask() {
  const [error, setError] = useState("");

  // CREATE
    const handleAddTask = async (newTask) => {
      if (newTask.trim()) {
        try {
          await addTask(newTask.trim());
          setError("");
        } catch (e) {
          setError("Failed to add task. Please try again.");
        }
      }
    };
  
  return (
    <div className='p-8'>
      <h1 className='text-3xl font-bold text-[#5A7ACD] text-center mb-16'>
        Things I Swear I’ll Do 📝
      </h1>
      <div className='max-w-md mx-auto'>
        {error && (
          <div className='mb-2 text-red-600 text-center bg-red-100 border border-red-300 rounded p-2'>
            {error}
          </div>
        )}
        <AddTaskForm onAddTask={handleAddTask} />
      </div>
    </div>
  );
}

export default AddTask;