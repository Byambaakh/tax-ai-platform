import Sidebar from './Sidebar';
import CompanyInfoCard, { InfoRow } from './CompanyInfoCard';
import DashboardCard from './DashboardCard';

export default function CompanyOverview() {
  return (
    <div className="flex bg-gray-100 min-h-screen font-inter">
      <Sidebar />
      <div className="flex-1 p-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-800">Company Overview</h1>
          <p className="text-gray-600 mt-2">Manage your company information and settings</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-8 mb-8">
          <DashboardCard title="Employees" count="42" />
          <DashboardCard title="Active Since" count="Jan 2020" />
          <DashboardCard title="Locations" count="3" />
        </div>

        {/* Company Information Grid */}
        <div className="grid grid-cols-2 gap-8">
          {/* Basic Information */}
          <CompanyInfoCard title="Basic Information">
            <InfoRow label="Company Name" value="Tax AI Platform Inc." />
            <InfoRow label="Legal Entity" value="C Corporation" />
            <InfoRow label="Registration Number" value="123-456-7890" />
            <InfoRow label="Tax ID (EIN)" value="XX-XXXXXXX" />
            <InfoRow label="Incorporation Date" value="January 15, 2020" />
            <InfoRow label="Fiscal Year End" value="December 31" />
          </CompanyInfoCard>

          {/* Contact Information */}
          <CompanyInfoCard title="Contact Information">
            <InfoRow label="Primary Email" value="contact@taxai.com" />
            <InfoRow label="Phone" value="+1 (555) 123-4567" />
            <InfoRow label="Website" value="www.taxai.com" />
            <InfoRow label="Support Email" value="support@taxai.com" />
            <div className="pt-2 border-t border-gray-100">
              <p className="text-sm font-medium text-gray-600 mb-2">Address</p>
              <p className="text-sm text-gray-800">
                123 Business Street<br />
                Suite 456<br />
                San Francisco, CA 94105<br />
                United States
              </p>
            </div>
          </CompanyInfoCard>

          {/* Business Details */}
          <CompanyInfoCard title="Business Details">
            <InfoRow label="Industry" value="Financial Technology" />
            <InfoRow label="Sub-Industry" value="Tax Software" />
            <InfoRow label="Business Type" value="SaaS Platform" />
            <InfoRow label="Employee Count" value="42 Full-time" />
            <InfoRow label="Annual Revenue" value="$2.5M - $5M" />
            <InfoRow label="NAICS Code" value="541213" />
          </CompanyInfoCard>

          {/* Tax & Compliance */}
          <CompanyInfoCard title="Tax & Compliance">
            <InfoRow label="Tax Status" value="Active" />
            <InfoRow label="State Tax ID" value="CA-12345678" />
            <InfoRow label="Sales Tax Permit" value="SP-9876543" />
            <InfoRow label="Unemployment ID" value="UI-1234567-8" />
            <InfoRow label="Worker's Comp Policy" value="WC-987654321" />
            <div className="pt-2 border-t border-gray-100">
              <p className="text-sm font-medium text-gray-600 mb-2">Next Filing Dates</p>
              <p className="text-sm text-gray-800">
                <span className="font-semibold">Quarterly 941:</span> Jan 31, 2026<br />
                <span className="font-semibold">Annual W-2:</span> Jan 31, 2026<br />
                <span className="font-semibold">State Return:</span> Apr 15, 2026
              </p>
            </div>
          </CompanyInfoCard>

          {/* Banking Information */}
          <CompanyInfoCard title="Banking Information">
            <InfoRow label="Primary Bank" value="First National Bank" />
            <InfoRow label="Account Type" value="Business Checking" />
            <InfoRow label="Routing Number" value="****1234" />
            <InfoRow label="Account Number" value="****5678" />
            <InfoRow label="SWIFT Code" value="FNBXUS33" />
          </CompanyInfoCard>

          {/* Officers & Directors */}
          <CompanyInfoCard title="Officers & Directors">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-800">John Smith</p>
                <p className="text-xs text-gray-600">Chief Executive Officer (CEO)</p>
                <p className="text-xs text-gray-500">john.smith@taxai.com</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Sarah Johnson</p>
                <p className="text-xs text-gray-600">Chief Financial Officer (CFO)</p>
                <p className="text-xs text-gray-500">sarah.johnson@taxai.com</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Michael Chen</p>
                <p className="text-xs text-gray-600">Chief Technology Officer (CTO)</p>
                <p className="text-xs text-gray-500">michael.chen@taxai.com</p>
              </div>
            </div>
          </CompanyInfoCard>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Edit Company Information
          </button>
          <button className="bg-white text-gray-700 px-6 py-3 rounded-lg font-semibold border border-gray-300 hover:bg-gray-50 transition-colors">
            Download Company Report
          </button>
          <button className="bg-white text-gray-700 px-6 py-3 rounded-lg font-semibold border border-gray-300 hover:bg-gray-50 transition-colors">
            View Audit Trail
          </button>
        </div>
      </div>
    </div>
  );
}
