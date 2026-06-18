import { Outlet, Link, useLocation } from "react-router-dom";

export default function AdminLayout() {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path) => currentPath === path;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans text-gray-900">
      {/* SaaS Sidebar (Dark Theme) */}
      <aside className="w-64 bg-gray-900 flex-shrink-0 flex flex-col transition-all duration-300 z-20 shadow-xl">
        <div className="h-20 flex items-center px-8 border-b border-gray-800">
          <Link to="/" className="text-2xl font-black text-white tracking-tight flex items-center gap-2 hover:opacity-90 transition-opacity">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-sm">S</span>
            AdminPro
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto py-8 px-4 custom-scrollbar">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-4">Menu</div>
          <nav className="space-y-1">
            <Link to="/admin" className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${isActive('/admin') ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <svg className={`mr-3 h-5 w-5 ${isActive('/admin') ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </Link>
            <Link to="/admin/users" className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${isActive('/admin/users') ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <svg className={`mr-3 h-5 w-5 ${isActive('/admin/users') ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Users
            </Link>
            <Link to="/admin/products" className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${isActive('/admin/products') ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <svg className={`mr-3 h-5 w-5 ${isActive('/admin/products') ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              Products
            </Link>
            <Link to="/admin/orders" className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${isActive('/admin/orders') ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <svg className={`mr-3 h-5 w-5 ${isActive('/admin/orders') ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Orders
            </Link>
          </nav>
        </div>
        
        <div className="p-4 border-t border-gray-800">
            <Link to="/" className="flex items-center px-4 py-3 text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl transition-colors">
                <svg className="mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Store
            </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-50">
        {/* Top Header */}
        <header className="h-20 flex items-center justify-between px-8 bg-white border-b border-gray-100 shadow-sm z-10 sticky top-0">
            <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-800 capitalize">
                    {currentPath === '/admin' ? 'Dashboard Overview' : currentPath.split('/').pop().replace('-', ' ')}
                </h1>
            </div>
            <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-indigo-50">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                </button>
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold border-2 border-white shadow-sm ring-2 ring-indigo-50 cursor-pointer hover:opacity-90 transition-opacity">
                    A
                </div>
            </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                <Outlet />
            </div>
        </main>
      </div>
    </div>
  );
}
