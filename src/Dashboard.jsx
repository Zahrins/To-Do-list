import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTasks, updateTask, deleteTask } from './daftarTask'; 
import TaskList from './components/TaskList';

function Dashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("userData");
    if (userData) {
      const { name } = JSON.parse(userData);
      setUsername(name);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = getTasks((tasksList) => {
      setTasks(tasksList);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // EDIT
  const handleUpdateTask = (id, newTask) => {
    if (newTask.trim()) {
      updateTask(id, newTask.trim());
    }
  };

  // DELETE
  const handleDeleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(id);
    }
  };

  return (
    <div className="m-10">
      <h1 className='text-[18px] font-medium text-slate-600'>Welcome back {username ? username : "!"}</h1>
      <h3 className='text-[30px] font-bold mb-7'>You have <span className='text-[#5A7ACD]'>{tasks.length} tasks</span> this month</h3>

      <button
        onClick={() => window.location.href = '/addTask'}
        className="mb-6 bg-[#fea84c] text-white px-4 py-2 rounded-full hover:bg-[#e59448] transition">
        + Add New Task
      </button>

      <div className='lg:flex lg:w-full lg:justify-between'>
        <div className='flex justify-center gap-13 mb-7 mt-5 lg:flex-col lg:items-start lg:gap-6 lg:justify-start lg:w-[20%]'>
          <div>
            <img src="https://img.icons8.com/?size=30&id=26033&format=png&color=FA5252" alt="Task Icon" className="mx-auto mb-2 border border-[#FA5252] p-2 rounded-2xl bg-[#FDF0F5] hover:scale-110 hover:shadow-sm active:scale-95 transition-transform" />
            <a className='text-slate-700 font-medium justify-center'>To-Do</a>
          </div>
          <div>
            <img src="https://img.icons8.com/?size=30&id=spI43Cg8MTCV&format=png&color=FCC419" alt="Task Icon" className="mx-auto mb-2 border border-[#FCC419] p-2 rounded-2xl bg-[#FFF5E9] hover:scale-110 hover:shadow-sm active:scale-95 transition-transform" />
            <a className='text-slate-700 font-medium '>Progress</a>
          </div>
          <div>
            <img src="https://img.icons8.com/?size=30&id=61852&format=png&color=20C997" alt="Task Icon" className="mx-auto mb-2 border border-[#20C997] p-2 rounded-2xl bg-[#F3FAF5] hover:scale-110 hover:shadow-sm active:scale-95 transition-transform" />
            <a className='block text-slate-700 font-medium items-center'>Done</a>
          </div>
        </div>

        <div className='max-w-md mx-auto lg:w-[80%]'>
          <div className='flex justify-between mb-5'>
            <h1 className='text-[20px] font-semibold'>Today's Tasks</h1>
            <h3 onClick={() => navigate('/taskList')} className='text-[15px] text-slate-500 font-medium cursor-pointer'>See All</h3>
          </div>
          
          {loading && (
            <p className='text-center text-slate-500'>
              Loading task list...
            </p>
          )}

          {!loading && tasks.length === 0 && (
            <p className='text-center text-slate-500 italic'>
              There are no tasks listed yet.
            </p>
          )}

          {!loading && tasks.length > 0 && (
            <TaskList
              tasks={tasks}
              onEdit={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          )}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;