import Link from 'next/link';

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 p-5">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">Tax AI</h1>
      <nav className="flex flex-col space-y-4 font-medium text-gray-700">
        <Link href="/dashboard">
          <span className="hover:text-blue-600 cursor-pointer">Dashboard</span>
        </Link>
        <Link href="/company">
          <span className="hover:text-blue-600 cursor-pointer">Company Overview</span>
        </Link>
      </nav>
    </div>
  );
}