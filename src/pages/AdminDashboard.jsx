import { useEffect, useState } from "react";
import { getStats, getRevenue } from "../api/admin.api";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [revenue, setRevenue] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const s = await getStats();
      const r = await getRevenue();

      setStats(s.stats);
      setRevenue(r.data);
    };

    fetchData();
  }, []);

  if (!stats) return (
      <div className="flex justify-center items-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600"></div>
      </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
        {/* Stats grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Orders Card */}
            <div className="bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow rounded-2xl border border-gray-100 relative group">
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-indigo-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                <div className="p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 bg-indigo-50 rounded-xl p-4">
                            <svg className="h-7 w-7 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-semibold text-gray-500 uppercase tracking-wider truncate">Total Orders</dt>
                                <dd className="text-3xl font-black text-gray-900 mt-1">{stats.totalOrders}</dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>

            {/* Users Card */}
            <div className="bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow rounded-2xl border border-gray-100 relative group">
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-500 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                <div className="p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 bg-purple-50 rounded-xl p-4">
                            <svg className="h-7 w-7 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-semibold text-gray-500 uppercase tracking-wider truncate">Total Users</dt>
                                <dd className="text-3xl font-black text-gray-900 mt-1">{stats.totalUsers}</dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Card */}
            <div className="bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow rounded-2xl border border-gray-100 relative group">
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-green-500 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                <div className="p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 bg-green-50 rounded-xl p-4">
                            <svg className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-semibold text-gray-500 uppercase tracking-wider truncate">Products</dt>
                                <dd className="text-3xl font-black text-gray-900 mt-1">{stats.totalProducts}</dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>

            {/* Revenue Card */}
            <div className="bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow rounded-2xl border border-gray-100 relative group">
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-500 to-emerald-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                <div className="p-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 bg-emerald-50 rounded-xl p-4">
                            <svg className="h-7 w-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-semibold text-gray-500 uppercase tracking-wider truncate">Total Revenue</dt>
                                <dd className="text-3xl font-black text-gray-900 mt-1">₹{stats.totalRevenue?.toLocaleString('en-IN') || stats.totalRevenue}</dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Revenue Details */}
        <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-bold text-gray-900">Monthly Revenue</h2>
            </div>
            <div className="p-6">
                <div className="space-y-4">
                    {Object.keys(revenue).length > 0 ? (
                        Object.keys(revenue).map((month) => (
                            <div key={month} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 rounded-lg px-4 transition-colors -mx-4">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm shadow-sm mr-4">
                                        {month}
                                    </div>
                                    <span className="text-gray-700 font-medium">Month {month}</span>
                                </div>
                                <span className="text-lg font-bold text-gray-900 bg-green-50 px-3 py-1 rounded-lg text-green-700">
                                    ₹{revenue[month]?.toLocaleString('en-IN') || revenue[month]}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No revenue data</h3>
                            <p className="mt-1 text-sm text-gray-500">Wait for orders to start coming in.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
}

export default AdminDashboard;