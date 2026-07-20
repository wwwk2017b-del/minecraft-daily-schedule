import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import Dashboard from './components/Dashboard';
import Timeline from './components/Timeline';
import TodoTracker from './components/TodoTracker';
import Modal from './components/Modal';

function App() {
  const [timelineTasks, setTimelineTasks] = useState([]);
  const [todoTasks, setTodoTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null); // { hour }

  // Check if we need to show a task modal
  const openModalForSlot = (hour) => {
    setSelectedSlot(hour);
    setIsModalOpen(true);
  };

  const handleSaveTimelineTask = (task) => {
    setTimelineTasks([...timelineTasks, { ...task, id: Date.now() }]);
    setIsModalOpen(false);
  };

  const toggleTodo = (id) => {
    setTodoTasks(todoTasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addTodo = (title) => {
    if (title.trim() === '') return;
    setTodoTasks([...todoTasks, { id: Date.now(), title, completed: false }]);
  };

  const deleteTodo = (id) => {
    setTodoTasks(todoTasks.filter(t => t.id !== id));
  };
  
  const deleteTimelineTask = (id) => {
    setTimelineTasks(timelineTasks.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto flex flex-col gap-6">
      <Dashboard />
      
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="w-full lg:w-2/3 flex-shrink-0">
          <Timeline 
            tasks={timelineTasks} 
            onSlotClick={openModalForSlot} 
            onDeleteTask={deleteTimelineTask}
          />
        </div>
        
        <div className="w-full lg:w-1/3 flex-shrink-0 sticky top-8">
          <TodoTracker 
            todos={todoTasks} 
            onToggle={toggleTodo} 
            onAdd={addTodo} 
            onDelete={deleteTodo} 
          />
        </div>
      </div>

      {isModalOpen && (
        <Modal 
          initialHour={selectedSlot} 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleSaveTimelineTask} 
        />
      )}
    </div>
  );
}

export default App;
