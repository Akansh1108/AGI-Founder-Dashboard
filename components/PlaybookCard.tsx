
import React, { useState } from 'react';
import { Initiative, Task } from '../types';
import { ChevronDownIcon, CalendarIcon, BriefcaseIcon, DollarSignIcon, UsersIcon, CheckCircleIcon, LightbulbIcon, MessageCircleIcon, JiraIcon, SlackIcon } from './icons';

interface PlaybookCardProps {
  initiative: Initiative;
}

const ConfidenceMeter: React.FC<{ value: number }> = ({ value }) => {
  const circumference = 2 * Math.PI * 20; // 2 * pi * radius
  const offset = circumference - (value / 100) * circumference;
  
  let colorClass = 'text-green-400';
  if (value < 75) colorClass = 'text-yellow-400';
  if (value < 50) colorClass = 'text-orange-400';

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg className="w-full h-full" viewBox="0 0 44 44">
        <circle className="text-slate-700" strokeWidth="4" stroke="currentColor" fill="transparent" r="20" cx="22" cy="22" />
        <circle
          className={colorClass}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="20"
          cx="22"
          cy="22"
          transform="rotate(-90 22 22)"
          style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
        />
      </svg>
      <span className="absolute text-lg font-bold text-white">{value}</span>
    </div>
  );
};

const TaskList: React.FC<{ tasks: Task[], title: string }> = ({ tasks, title }) => (
    <div>
        <h4 className="font-semibold text-slate-300 mb-3">{title}</h4>
        <ul className="space-y-3">
            {tasks.map((task, index) => (
                <li key={index} className="flex items-start p-3 bg-slate-800/50 rounded-md">
                    <CheckCircleIcon className="w-5 h-5 text-indigo-400 mt-1 mr-3 flex-shrink-0" />
                    <div>
                        <p className="text-slate-200">{task.task}</p>
                        <div className="flex items-center text-xs text-slate-400 mt-1 space-x-4">
                            <span className="flex items-center"><UsersIcon className="w-3 h-3 mr-1" />{task.owner}</span>
                            <span className="flex items-center"><CalendarIcon className="w-3 h-3 mr-1" />{task.est_days} days</span>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

const PlaybookCard: React.FC<PlaybookCardProps> = ({ initiative }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleActionClick = (action: string) => {
    console.log(`${action} clicked for initiative: ${initiative.initiative}`);
    alert(`${action} functionality not implemented in this demo.`);
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-lg transition-all duration-300">
      <div className="p-6 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-4">
            <h3 className="text-xl font-bold text-white">{initiative.initiative}</h3>
            <p className="text-slate-400 mt-1">{initiative.objective}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <ConfidenceMeter value={initiative.confidence} />
              <p className="text-xs text-slate-500 mt-1">Confidence</p>
            </div>
            <button className="p-2 rounded-full bg-slate-700/50 hover:bg-slate-700">
              <ChevronDownIcon className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="border-t border-slate-700 p-6 space-y-6">
          <div>
            <h4 className="font-semibold text-slate-300 mb-2 flex items-center"><LightbulbIcon className="w-5 h-5 mr-2 text-yellow-400"/>Rationale</h4>
            <p className="text-slate-400 bg-slate-900/50 p-3 rounded-md">{initiative.rationale}</p>
          </div>

          <div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-center">
                <div className="bg-slate-900/50 p-3 rounded-lg">
                    <p className="text-xs text-slate-400">Est. Eng. Days</p>
                    <p className="text-lg font-bold text-white flex items-center justify-center"><BriefcaseIcon className="w-4 h-4 mr-2"/>{initiative.resource_ask.engineering_days}</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded-lg">
                    <p className="text-xs text-slate-400">Budget</p>
                    <p className="text-lg font-bold text-white flex items-center justify-center"><DollarSignIcon className="w-4 h-4 mr-2"/>${initiative.resource_ask.budget.toLocaleString()}</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded-lg">
                    <p className="text-xs text-slate-400">Hiring Need</p>
                    <p className="text-lg font-bold text-white flex items-center justify-center"><UsersIcon className="w-4 h-4 mr-2"/>{initiative.resource_ask.hiring}</p>
                </div>
             </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TaskList tasks={initiative['30_day']} title="30-Day Tasks"/>
            <TaskList tasks={initiative['60_day']} title="60-Day Tasks"/>
            <TaskList tasks={initiative['90_day']} title="90-Day Tasks"/>
          </div>

          <div>
            <h4 className="font-semibold text-slate-300 mb-2">Key Performance Indicators (KPIs)</h4>
            <div className="flex flex-wrap gap-2">
              {initiative.kpis.map((kpi, index) => (
                <span key={index} className="px-3 py-1 bg-indigo-900/50 text-indigo-300 text-sm rounded-full">{kpi}</span>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-700 pt-4 flex items-center justify-between">
            <button className="flex items-center text-sm text-slate-400 hover:text-white transition">
              <MessageCircleIcon className="w-4 h-4 mr-2"/>See Supporting Signals
            </button>
            <div className="flex items-center space-x-2">
              <button onClick={() => handleActionClick('Create Jira Epic')} className="p-2 bg-slate-700 hover:bg-blue-600 rounded-md transition" title="Create Jira Epic"><JiraIcon className="w-5 h-5"/></button>
              <button onClick={() => handleActionClick('Notify Slack Channel')} className="p-2 bg-slate-700 hover:bg-pink-600 rounded-md transition" title="Notify Slack Channel"><SlackIcon className="w-5 h-5"/></button>
              <button onClick={() => handleActionClick('Commit to Plan')} className="px-4 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-500 transition">Commit</button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default PlaybookCard;
