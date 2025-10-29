import type { ThreatSummary } from '../types/threat';

interface Props {
  summary: ThreatSummary;
}

const SummaryStats = ({ summary }: Props) => (
  <div className="flex flex-col md:flex-row justify-around bg-gray-100 p-4 rounded-md mb-4">
    <div>📨 Emails Scanned: {summary.emails_scanned}</div>
    <div>🚨 Threats Detected: {summary.threats_detected}</div>
    <div>🛑 Quarantined Items: {summary.quarantined_items}</div>
  </div>
);

export default SummaryStats;