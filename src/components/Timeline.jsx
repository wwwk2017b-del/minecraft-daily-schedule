import { useMemo } from 'react';
import { Trash2 } from 'lucide-react';

const Timeline = ({ tasks, onSlotClick, onDeleteTask }) => {
  const START_HOUR = 6;
  const END_HOUR = 23;
  const HOUR_HEIGHT = 80; // pixels

  const hours = useMemo(() => {
    const arr = [];
    for (let i = START_HOUR; i <= END_HOUR; i++) {
      arr.push(i);
    }
    return arr;
  }, []);

  const formatHour = (hour) => {
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h = hour % 12 || 12;
    return `${h}:00 ${ampm}`;
  };

  return (
    <div className="retro-panel flex flex-col h-[600px] overflow-y-auto relative">
      <div className="sticky top-0 bg-[#555555] border-b-2 border-black p-3 z-20 shadow-md">
        <h2 className="text-xl uppercase text-white font-bold" style={{ textShadow: '2px 2px 0px #111' }}>Timeline</h2>
      </div>
      
      <div className="relative" style={{ height: `${hours.length * HOUR_HEIGHT}px` }}>
        {/* Hour Rows */}
        {hours.map((hour, index) => (
          <div 
            key={hour}
            className="absolute w-full flex border-b-2 border-black hover:bg-[#757575] cursor-pointer transition-none"
            style={{ 
              top: `${index * HOUR_HEIGHT}px`, 
              height: `${HOUR_HEIGHT}px` 
            }}
            onClick={() => onSlotClick(hour)}
          >
            <div className="w-24 flex-shrink-0 border-r-2 border-black flex items-center justify-center bg-[#8b8b8b] text-black font-bold uppercase" style={{ textShadow: '1px 1px 0px #c6c6c6' }}>
              {formatHour(hour)}
            </div>
            <div className="flex-grow relative">
              {/* Empty slot area for clicking */}
            </div>
          </div>
        ))}

        {/* Render Tasks Overlaid */}
        {tasks.map(task => {
          // Constrain task to timeline bounds
          const start = Math.max(START_HOUR, task.startHour);
          const end = Math.min(END_HOUR + 1, task.endHour);
          if (start >= end) return null; // out of bounds

          const topOffset = (start - START_HOUR) * HOUR_HEIGHT;
          const duration = end - start;
          const height = duration * HOUR_HEIGHT;

          return (
            <div 
              key={task.id}
              className="absolute left-24 right-0 mx-2 z-10 bg-[#5eb739] text-white border-2 border-black p-2 overflow-hidden flex justify-between items-start"
              style={{ 
                top: `${topOffset + 4}px`, 
                height: `${height - 8}px`,
                boxShadow: 'inset 3px 3px 0px #75d44d, inset -3px -3px 0px #2a6117',
                textShadow: '2px 2px 0px #1e4511'
              }}
              onClick={(e) => e.stopPropagation()} // Prevent triggering row click
            >
              <div>
                <div className="font-bold uppercase break-words">{task.title}</div>
                <div className="text-sm opacity-90 mt-1">
                  {formatHour(task.startHour)} - {formatHour(task.endHour)}
                </div>
              </div>
              <button 
                onClick={() => onDeleteTask(task.id)}
                className="hover:text-[#ff5555] transition-none p-1"
                title="Delete block"
              >
                <Trash2 size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
