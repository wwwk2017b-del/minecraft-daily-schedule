import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

const TodoTracker = ({ todos, onToggle, onAdd, onDelete }) => {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newTodo);
    setNewTodo('');
  };

  return (
    <div className="retro-panel flex flex-col h-[600px]">
      <div className="bg-[#555555] border-b-2 border-black p-3 shadow-md">
        <h2 className="text-xl uppercase text-white font-bold" style={{ textShadow: '2px 2px 0px #111' }}>Todo Tracker</h2>
      </div>
      
      <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-3">
        {todos.length === 0 ? (
          <div className="text-[#3f3f3f] text-center uppercase mt-10 font-bold" style={{ textShadow: '1px 1px 0px #ffffff' }}>No tasks yet</div>
        ) : (
          todos.map(todo => (
            <div 
              key={todo.id} 
              className={`flex items-start gap-3 p-2 border-2 border-transparent hover:border-black hover:bg-[#757575] transition-none group ${todo.completed ? 'opacity-70' : ''}`}
            >
              <input 
                type="checkbox" 
                className="retro-checkbox mt-1 flex-shrink-0"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
              />
              <span className={`flex-grow text-lg font-bold uppercase break-words ${todo.completed ? 'line-through text-[#555555]' : 'text-[#222]'}`} style={{ textShadow: todo.completed ? 'none' : '1px 1px 0px #ffffff' }}>
                {todo.title}
              </span>
              <button 
                onClick={() => onDelete(todo.id)}
                className="opacity-0 group-hover:opacity-100 text-[#222] hover:text-[#ff5555] transition-none"
                title="Delete task"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-3 bg-[#8b8b8b] border-t-2 border-black flex gap-2">
        <input 
          type="text" 
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="NEW TASK..."
          className="retro-input flex-grow uppercase font-bold text-lg"
        />
        <button 
          type="submit" 
          className="retro-btn bg-[#3c8527] text-white hover:bg-[#5eb739] p-2 flex items-center justify-center"
          style={{ boxShadow: 'inset 3px 3px 0px #5eb739, inset -3px -3px 0px #1e4511' }}
          disabled={!newTodo.trim()}
        >
          <Plus size={24} />
        </button>
      </form>
    </div>
  );
};

export default TodoTracker;
