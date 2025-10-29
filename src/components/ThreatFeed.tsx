import { useEffect, useState } from 'react';
import type { ThreatData, ThreatType } from '../types/threat';
import SummaryStats from './SummaryStats';
import ThreatItem from './ThreatItem';

const ThreatFeed = () => {
  const [data, setData] = useState<ThreatData | null>(null);
  const [filter, setFilter] = useState<'All' | ThreatType>('All');

  // ✅ Add this useEffect block here
  useEffect(() => {
    fetch('/data/mockThreatData.json')
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  if (!data) return <div className="p-4 text-center">Loading threat data...</div>;

  const filteredThreats = data.threats
    .filter((t) => filter === 'All' || t.type === filter)
    .sort((a, b) => b.risk_score - a.risk_score);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <SummaryStats summary={data.summary} />

      <div className="flex gap-2 mb-4">
        {['All', 'Phishing', 'Malware', 'Spam'].map((type) => (
          <button
            key={type}
            className={`px-3 py-1 rounded hover:bg-blue-600 hover:text-white hover:scale-105 transition-all duration-300 rounded-md p-2 hover:cursor-pointer ${filter === type ? 'bg-blue-600 text-white' : 'bg-gray-200'
              }`}
            onClick={() => setFilter(type as any)}
          >
            {type}
          </button>
        ))}
      </div>

      {filteredThreats.map((threat) => (
        <ThreatItem key={threat.id} threat={threat} onClick={(id) => console.log(id)} />
      ))}
    </div>
  );
};

export default ThreatFeed;