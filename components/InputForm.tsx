
import React, { useState } from 'react';
import { SparklesIcon } from './icons';

interface InputFormProps {
  onGenerate: (signals: string) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onGenerate, isLoading }) => {
  const [signals, setSignals] = useState<string>(
`MRR: $55,000
Monthly Churn: 6.5%
Active Users: 1200
Recent Customer Feedback: 
- "The new reporting feature is confusing."
- "Love the speed improvements!"
- "Why can't I integrate with HubSpot?"
Competitor News: 'CompeteCo' just raised $20M to expand into enterprise.`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (signals.trim()) {
      onGenerate(signals.trim());
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700">
      <form onSubmit={handleSubmit}>
        <label htmlFor="business-signals" className="block text-lg font-semibold mb-2 text-slate-200">
          Enter Your Company's Latest Signals
        </label>
        <p className="text-sm text-slate-400 mb-4">
          Provide key metrics, recent customer feedback, competitor news, and any other relevant data.
        </p>
        <textarea
          id="business-signals"
          value={signals}
          onChange={(e) => setSignals(e.target.value)}
          className="w-full h-48 p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 text-slate-300 resize-y"
          placeholder="e.g., MRR: $50k, Churn: 5%, Feedback: 'UI is slow', Competitor X launched feature Y..."
          disabled={isLoading}
        />
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100"
          >
            <SparklesIcon className="w-5 h-5 mr-2" />
            {isLoading ? 'Generating...' : 'Generate Playbook'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
