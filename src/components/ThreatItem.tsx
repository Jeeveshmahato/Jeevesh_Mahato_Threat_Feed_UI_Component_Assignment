import type { Threat } from '../types/threat';
import { formatTimestamp } from '../utils/formatTimestamp';

interface Props {
  threat: Threat;
  onClick: (id: string) => void;
}

const getRiskColor = (score: number) => {
  if (score >= 90) return 'bg-red-600';
  if (score >= 70) return 'bg-yellow-500';
  if (score >= 40) return 'bg-green-400';
  return 'bg-gray-300';
};

const ThreatItem = ({ threat, onClick }: Props) => (
  <div
    className="border p-4 mb-2 rounded-md cursor-pointer hover:bg-gray-50 hover:scale-105 transition-all duration-300"
    onClick={() => onClick(threat.id)}
  >
    <div className="flex flex-col md:flex-row gap-2 md:gap-0 justify-between items-start md:items-center">
      <div>
        <div className="font-semibold flex items-center"> <p>{threat.details.subject}</p></div>
        <div className="text-sm text-gray-600 flex items-center"> <p>Sender: </p><p>{threat.details.sender}</p></div>
        <div className="text-xs text-gray-500 flex items-center"> <p>Timestamp: </p><p>{formatTimestamp(threat.timestamp)}</p></div>
      </div>
      <div className="flex flex-col md:items-end">
        <span className={`text-white px-2 py-1 rounded ${getRiskColor(threat.risk_score)}`}>
          {threat.risk_score} / {getSeverityLabel(threat.risk_score)}
        </span>
        <span className="text-xs mt-1">{threat.type}</span>
      </div>
    </div>
  </div>
);

const getSeverityLabel = (score: number): string => {
  if (score >= 90) return 'Critical';
  if (score >= 70) return 'High';
  if (score >= 40) return 'Medium';
  return 'Low';
};

export default ThreatItem;