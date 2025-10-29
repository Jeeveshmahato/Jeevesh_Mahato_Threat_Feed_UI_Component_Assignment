import type { ThreatSummary } from '../types/threat';

interface Props {
  summary: ThreatSummary;
}

const SummaryStats = ({ summary }: Props) => (
  <div className="flex flex-col md:flex-row justify-around bg-gray-100 p-4 rounded-md mb-4">
    <div className='flex flex-col items-center'> <p>📨 Emails </p><p> Scanned: {summary.emails_scanned}</p></div>
    <div className='flex flex-col items-center'> <p>🚨 Threats </p><p> Detected: {summary.threats_detected}</p>  </div>
    <div className='flex flex-col items-center'> <p>🛑 Quarantined Items </p><p> {summary.quarantined_items}</p></div>
  </div>
);

export default SummaryStats;