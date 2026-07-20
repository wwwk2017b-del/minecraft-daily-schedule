import { useState, useEffect } from 'react';
import { format } from 'date-fns';

const Dashboard = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
  
  const totalMs = endOfDay - startOfDay;
  const elapsedMs = now - startOfDay;
  const percentComplete = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100));

  return (
    <div className="retro-panel p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl text-black uppercase tracking-wider mb-1" style={{ textShadow: '2px 2px 0px #909090' }}>
          {format(now, 'EEEE, MMMM do')}
        </h1>
        <p className="text-[#3c8527] text-xl font-bold">
          {format(now, 'h:mm a')}
        </p>
      </div>
      
      <div className="w-full md:w-1/2 flex flex-col gap-2">
        <div className="flex justify-between text-lg uppercase font-bold text-[#3f3f3f]">
          <span>Day Progress</span>
          <span>{percentComplete.toFixed(1)}% Complete</span>
        </div>
        <div className="h-6 w-full bg-black border-2 border-[#555] border-b-[#fff] border-r-[#fff] relative overflow-hidden p-[2px]">
          <div 
            className="h-full bg-[#5eb739] border border-black shadow-[inset_2px_2px_0px_#75d44d]"
            style={{ width: `${percentComplete}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
