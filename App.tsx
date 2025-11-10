
import React, { useState, useCallback } from 'react';
import { Initiative } from './types';
import { generatePlaybook } from './services/geminiService';
import Header from './components/Header';
import InputForm from './components/InputForm';
import PlaybookView from './components/PlaybookView';
import { BrainCircuitIcon } from './components/icons';

// Mock data for initial view and testing
const mockPlaybookData: Initiative[] = [
  {
    "initiative": "Reduce churn in SME segment",
    "objective": "Decrease monthly churn from 6.5% to 4.0% in 90 days",
    "30_day": [
      {"task":"Run churn cohort analysis and list top 3 cause categories","owner":"data_analyst","est_days":5},
      {"task":"Contact 20 churned customers for qualitative interviews","owner":"customer_success","est_days":7}
    ],
    "60_day": [
      {"task":"Ship retention email + discount flow A/B test","owner":"growth_engineer","est_days":10}
    ],
    "90_day": [
      {"task":"Roll out top retention flow and measure 30d churn for cohorts","owner":"product_manager","est_days":8}
    ],
    "kpis":["monthly_churn","30d_retention","LTV"],
    "resource_ask":{"engineering_days":25,"budget":4000,"hiring":"1 data analyst (contract)"},
    "confidence":78,
    "rationale":"Multiple support tickets and a 12% churn spike in last 3 months point to onboarding issues"
  },
  {
    "initiative": "Expand into the European market",
    "objective": "Achieve $50k MRR from EU customers within 6 months",
    "30_day": [
      {"task":"Research GDPR compliance requirements and create action plan","owner":"legal","est_days":10},
      {"task":"Identify top 3 target countries based on market research","owner":"product_marketing","est_days":8}
    ],
    "60_day": [
      {"task":"Launch localized marketing campaigns in German and French","owner":"marketing","est_days":15},
      {"task":"Integrate with a European payment gateway (e.g., Stripe EU)","owner":"engineering","est_days":12}
    ],
    "90_day": [
      {"task":"Onboard first 10 EU customers and gather feedback","owner":"sales","est_days":20}
    ],
    "kpis":["EU_MRR","New_EU_Trials","Website_Traffic_EU"],
    "resource_ask":{"engineering_days":30,"budget":25000,"hiring":"1 EU Sales Manager"},
    "confidence":65,
    "rationale":"High organic traffic from Germany and UK indicates untapped demand. Competitors are not yet dominant in the region."
  }
];


const App: React.FC = () => {
  const [playbook, setPlaybook] = useState<Initiative[] | null>(mockPlaybookData);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePlaybook = useCallback(async (businessSignals: string) => {
    setIsLoading(true);
    setError(null);
    setPlaybook(null);

    try {
      const jsonString = await generatePlaybook(businessSignals);
      const playbookData = JSON.parse(jsonString);
      setPlaybook(playbookData);
    } catch (e) {
      console.error(e);
      setError('Failed to generate playbook. Please check your input and API key, and try again.');
      setPlaybook(mockPlaybookData); // Show mock data on error for demo purposes
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <InputForm onGenerate={handleGeneratePlaybook} isLoading={isLoading} />
        
        {isLoading && (
          <div className="flex flex-col items-center justify-center text-center p-12 bg-slate-800/50 rounded-lg mt-8">
            <BrainCircuitIcon className="w-16 h-16 text-indigo-400 animate-pulse" />
            <p className="mt-4 text-lg font-semibold text-slate-300">Synthesizing strategy...</p>
            <p className="text-slate-400">The AI is analyzing your data to generate a prioritized playbook.</p>
          </div>
        )}

        {error && (
          <div className="mt-8 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg">
            <p className="font-bold">An Error Occurred</p>
            <p>{error}</p>
          </div>
        )}

        {!isLoading && playbook && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-slate-100 mb-4">Recommended Strategic Playbook</h2>
            <PlaybookView initiatives={playbook} />
          </div>
        )}
        
        {!isLoading && !playbook && !error && (
            <div className="text-center p-12 bg-slate-800/50 rounded-lg mt-8">
                <h2 className="text-2xl font-bold text-slate-100">Welcome to the AGI Founder Dashboard</h2>
                <p className="text-slate-400 mt-2">Enter your company's latest signals, metrics, and challenges above to generate your AI-powered strategic playbook.</p>
            </div>
        )}
      </main>
      <footer className="text-center py-4 text-slate-500 text-sm">
        <p>AGI Founder Dashboard | Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
