import React, { useState } from 'react';

function TaskList({ tasks, onEdit, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [newTask, setNewTask] = useState('');
  const colors = ["#F4F6FB", "#FFF5E9", "#FFFFFF", "#F3FAF5", "#FDF0F5"];
  const hoverColors = ["#AFC1E8", "#FFE1B8", "#CBCBCB", "#CFE6CF", "#F7C6D9"];
  const [activeTaskIds, setActiveTaskIds] = useState([]);

  const handleEditClick = (id, currentTask) => {
    setEditingId(id);
    setNewTask(currentTask);
  };

  const handleSave = (id) => {
    const trimmedTask = newTask.trim();
    if (trimmedTask) {
      onEdit(id, trimmedTask);
      setEditingId(null);
      setNewTask('');
    }
  };

  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter') {
      handleSave(id);
    }
    if (e.key === 'Escape') {
      setEditingId(null);
      setNewTask('');
    }
  };

  return (
    <ul>
      {tasks.map((item, index) => (
        <li
          key={item.id}
          className="flex items-center justify-between p-2 border-b border-gray-200 mb-1 rounded-2xl"
          style={{ backgroundColor: colors[index % colors.length] }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor =
              hoverColors[index % hoverColors.length])
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor =
              colors[index % colors.length])
          }
        >
          {editingId === item.id ? (
            <div className="flex-grow flex items-center space-x-2">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, item.id)}
                className="flex-grow p-1 border rounded focus:ring-blue-500 focus:border-blue-500"
                autoFocus
              />
              <button
                onClick={() => handleSave(item.id)}
                className="text-white bg-slate-500 hover:bg-slate-600 px-3 py-1 rounded text-sm"
                disabled={!newTask.trim()}
              >
                Simpan
              </button>
              <button
                onClick={() => {
                  setEditingId(null);
                  setNewTask('');
                }}
                className="text-gray-700 hover:bg-gray-200 px-3 py-1 rounded text-sm"
              >
                Batal
              </button>
            </div>
          ) : (
            <>
            <div className="flex flex-col gap-1 flex-grow p-1">
              <div className="flex flex-row items-center justify-between w-full">
                <div className="flex items-center gap-2 min-w-0 flex-grow">
                  <input
                    type="checkbox"
                    className="w-3 h-3 accent-slate-500 cursor-pointer"
                  />
                  <span
                    className="text-[14px] max-w-[160px] truncate block"
                    title={item.task}
                  >
                    {item.task}
                  </span>
                </div>
                <div className="flex items-center gap-1 ml-2">
                  <button
                    onClick={() => {
                      setActiveTaskIds((prev) =>
                        prev.includes(item.id)
                          ? prev.filter((id) => id !== item.id)
                          : [...prev, item.id]
                      );
                    }}
                    className={`ml-4 hidden lg:block lg:flex items-center gap-1  transition-all duration-300 ease-in-out overflow-hidden
                      ${
                        activeTaskIds.includes(item.id)
                          ? "px-2 rounded-lg bg-[#5A7ACD]"
                          : "w-6 rounded-full "
                      }`}>
                    
                    <span className="material-symbols-outlined text-sm text-[#5A7ACD]">
                      <span class="material-symbols-outlined">steppers</span>
                    </span>

                    <span
                      className={`text-xs text-white whitespace-nowrap transition-opacity duration-200
                        ${activeTaskIds.includes(item.id) ? "opacity-100" : "opacity-0"}
                      `}
                    >
                      In Progress
                    </span>
                  </button>
                  <button
                    onClick={() => handleEditClick(item.id, item.task)}
                    className="text-slate-500 hover:text-blue-600 rounded p-0.5"
                  >
                    <span className="material-symbols-outlined text-[10px]">edit</span>
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-slate-500 hover:text-red-600 rounded p-0.5"
                  >
                    <span className="material-symbols-outlined text-[10px]">delete</span>
                  </button>
                </div>
              </div>
              <div className="flex w-full lg:hidden justify-end">
                <button
                  onClick={() => {
                    setActiveTaskIds((prev) =>
                      prev.includes(item.id)
                        ? prev.filter((id) => id !== item.id)
                        : [...prev, item.id]
                    );
                  }}
                  className={`ml-4  flex items-center gap-1  transition-all duration-300 ease-in-out overflow-hidden
                    ${
                      activeTaskIds.includes(item.id)
                        ? "px-2 rounded-lg bg-[#5A7ACD]"
                        : "w-6 rounded-full "
                    }`}>
                  
                  <span className="material-symbols-outlined text-sm text-[#5A7ACD]">
                    <span class="material-symbols-outlined">steppers</span>
                  </span>

                  <span
                    className={`text-xs text-white whitespace-nowrap transition-opacity duration-200
                      ${activeTaskIds.includes(item.id) ? "opacity-100" : "opacity-0"}
                    `}
                  >
                    In Progress
                  </span>
                </button>

              </div>
            </div>
            
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
