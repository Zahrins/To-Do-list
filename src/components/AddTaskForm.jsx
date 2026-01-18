import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddTaskForm({ onAddTask }) {
 const [taskInput, setTaskInput] = useState('');
 const [DescriptionInput, setDescriptionInput] = useState('');

    const navigate = useNavigate();


    const [dateInput, setDateInput] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (taskInput.trim() === '') return;
        onAddTask({
            task: taskInput,
            description: DescriptionInput,
            date: dateInput
        });
        setTaskInput('');
        setDescriptionInput('');
        setDateInput('');
        navigate('/dashboard');
    };

return (
    <form onSubmit={handleSubmit} className='flex justify-between items-center'>
        <div className='flex lg:flex-row flex-col space-x-2 w-full'>
            <div className='flex flex-col w-full space-y-5'>
                <input
                    type="text"
                    placeholder="Add Task"
                    className='flex-grow focus:ring focus:outline-none focus:ring-[#5A7ACD] focus:p-2 p-2 focus:rounded-xl mr-2 border border-gray-300 rounded-lg'
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    required
                />
                <textarea
                    rows="5"
                    type="text"
                    placeholder="More details, less confusion later"
                    className='flex-grow focus:ring focus:outline-none focus:ring-[#5A7ACD] focus:p-2 p-2 focus:rounded-xl mr-2 border border-gray-200 rounded-lg'
                    value={DescriptionInput}
                    onChange={(e) => setDescriptionInput(e.target.value)}
                    required
                />
                <a className='mb-2 text-slate-600'>Choose a date you might regret</a>
                <input type='date' value={dateInput} onChange={e => setDateInput(e.target.value)} className='border border-gray-200 rounded-lg p-2 focus:ring focus:outline-none focus:ring-[#5A7ACD] text-slate-700'></input>
            </div>
        
            <button
                    type="submit"
                    className='hidden lg:block self-start p-2 rounded-full text-white bg-[#fea84c] hover:bg-[#ee973b] focus:outline-none focus:ring-4 focus:ring-[#F5F2F2] active:ring-4 active:ring-[#F5F2F2] transition-all'>
                    <span className="material-symbols-outlined">add_2</span>
            </button>

            <div className='flex justify-end mt-8'>
                <button
                    type="submit"
                    className='lg:hidden px-4 py-2 rounded-full text-white bg-[#fea84c] hover:bg-[#ee973b] focus:outline-none focus:ring-4 focus:ring-[#F5F2F2] active:ring-4 active:ring-[#F5F2F2] transition-all'>
                    <span>Add</span>
                </button>
            </div>
            
        </div>
        
  </form>
 );
}

export default AddTaskForm;