import { useState, useEffect } from 'react';

const Modal = ({ initialHour, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [startHour, setStartHour] = useState(initialHour || 9);
  const [endHour, setEndHour] = useState((initialHour || 9) + 1);

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '') return;
    if (startHour >= endHour) {
      alert("End time must be after start time");
      return;
    }
    onSave({ title, startHour, endHour });
  };

  const formatOption = (hour) => {
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h = hour % 12 || 12;
    return `${h}:00 ${ampm}`;
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="retro-panel bg-[#c6c6c6] w-full max-w-md shadow-[4px_4px_0px_#111]">
        <div className="bg-[#555555] border-b-2 border-black p-2 flex justify-between items-center cursor-default">
          <h2 className="text-white uppercase font-bold tracking-wider px-2" style={{ textShadow: '2px 2px 0px #111' }}>Edit Block</h2>
          <button 
            onClick={onClose}
            className="retro-btn-danger w-8 h-8 flex items-center justify-center p-0 m-0"
            style={{ padding: 0 }}
          >
            <span style={{ position: 'relative', top: '-1px' }}>X</span>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="uppercase text-sm font-bold text-[#3f3f3f]">Task Name</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="WHAT ARE YOU DOING?"
              className="retro-input uppercase font-bold text-lg"
              autoFocus
            />
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col gap-1 flex-1">
              <label className="uppercase text-sm font-bold text-[#3f3f3f]">Start Time</label>
              <select 
                value={startHour} 
                onChange={(e) => setStartHour(Number(e.target.value))}
                className="retro-input uppercase font-bold text-lg"
              >
                {Array.from({length: 18}, (_, i) => i + 6).map(h => (
                  <option key={`start-${h}`} value={h}>{formatOption(h)}</option>
                ))}
              </select>
            </div>
            
            <div className="flex flex-col gap-1 flex-1">
              <label className="uppercase text-sm font-bold text-[#3f3f3f]">End Time</label>
              <select 
                value={endHour} 
                onChange={(e) => setEndHour(Number(e.target.value))}
                className="retro-input uppercase font-bold text-lg"
              >
                {Array.from({length: 18}, (_, i) => i + 6).map(h => (
                  <option key={`end-${h}`} value={h + 1}>{formatOption(h + 1)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button 
              type="button" 
              onClick={onClose}
              className="retro-btn"
            >
              CANCEL
            </button>
            <button 
              type="submit" 
              className="retro-btn-primary"
            >
              SAVE BLOCK
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
