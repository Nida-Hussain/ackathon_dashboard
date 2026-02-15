import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  User, 
  AlertTriangle, 
  Package, 
  LogOut, 
  Menu, 
  X,
  Users,
  MessageSquare
} from 'lucide-react';
import { toast } from 'sonner';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Volunteer', href: '/dashboard/volunteer', icon: Users },
    { name: 'Complaints', href: '/dashboard/complaints', icon: AlertTriangle },
    { name: 'Lost & Found', href: '/dashboard/lost-found', icon: Package },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Failed to log out');
    }
  };

  return (
    <div className="flex h-screen">
      {/* Mobile sidebar */}
      <div className={`${sidebarOpen ? 'fixed inset-0 z-40' : 'hidden'}`}>
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
        <div className="relative flex-1 flex flex-col max-w-xs w-full pt-16 bg-gray-900">
          <div className="h-0 flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 flex items-center px-4">
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Hackathon Dashboard
              </h1>
            </div>
            <nav className="mt-5 px-2 space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-2 py-2 text-base font-medium rounded-md ${
                    window.location.pathname === item.href ? 'bg-gray-800 text-white' : ''
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href);
                    setSidebarOpen(false);
                  }}
                >
                  <item.icon className="mr-4 h-6 w-6" />
                  {item.name}
                </a>
              ))}
              <button
                onClick={handleLogout}
                className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-2 py-2 text-base font-medium rounded-md w-full text-left"
              >
                <LogOut className="mr-4 h-6 w-6" />
                Logout
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Static sidebar for desktop */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64 pt-16 bg-gray-900">
          <div className="h-0 flex-1 flex flex-col overflow-y-auto">
            <div className="flex-shrink-0 flex items-center px-4">
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Hackathon Dashboard
              </h1>
            </div>
            <nav className="mt-5 flex-1 px-2 bg-gray-900 space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    window.location.pathname === item.href ? 'bg-gray-800 text-white' : ''
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href);
                  }}
                >
                  <item.icon className="mr-3 h-6 w-6" />
                  {item.name}
                </a>
              ))}
              <button
                onClick={handleLogout}
                className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-2 py-2 text-sm font-medium rounded-md w-full mt-4"
              >
                <LogOut className="mr-3 h-6 w-6" />
                Logout
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navigation */}
        <header className="bg-gray-800/50 backdrop-blur-lg border-b border-white/10">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center">
              <button
                type="button"
                className="lg:hidden text-gray-400 hover:text-gray-500"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </button>
              <h1 className="ml-4 text-lg font-semibold text-white hidden lg:block">
                {window.location.pathname.includes('dashboard') && !window.location.pathname.includes('volunteer') && !window.location.pathname.includes('complaints') && !window.location.pathname.includes('lost-found')
                  ? 'Overview'
                  : window.location.pathname.includes('volunteer')
                  ? 'Volunteer Registration'
                  : window.location.pathname.includes('complaints')
                  ? 'Complaints'
                  : window.location.pathname.includes('lost-found')
                  ? 'Lost & Found'
                  : 'Dashboard'}
              </h1>
            </div>
            
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{currentUser?.displayName || 'User'}</p>
                  <p className="text-xs text-gray-400">{currentUser?.email}</p>
                </div>
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                  {currentUser?.displayName?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 bg-gradient-to-br from-gray-900 to-gray-800">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}