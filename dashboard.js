import Sidebar from './Sidebar';
import DashboardCard from './DashboardCard';

export default function Dashboard() {
  return (
    <div className="flex bg-gray-100 min-h-screen font-inter">
      <Sidebar />
      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">Dashboard</h1>
        <div className="grid grid-cols-3 gap-8">
          <DashboardCard title="Tax Filings" count="3 Pending" />
          <DashboardCard title="Payroll Reports" count="1 Due" />
          <DashboardCard title="Social Security" count="2 Submitted" />
        </div>
      </div>
    </div>
  );
}