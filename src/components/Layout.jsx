import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  MessageSquare,
  LogOut,
  Menu,
  X,
  Star,
  User,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/sellers', label: 'Sellers', icon: Users },
    { path: '/users', label: 'Users', icon: User },
    { path: '/offers', label: 'Offers', icon: ShoppingBag },
    { path: '/ratings', label: 'Ratings', icon: Star },
    { path: '/feedback', label: 'Feedback', icon: MessageSquare },
  ];

  return (
    <div className="flex h-screen bg-pattern overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`bg-white shadow-2xl transition-all duration-500 ease-in-out ${
          isSidebarOpen ? 'w-72' : 'w-20'
        } flex flex-col fixed h-full z-20 border-r border-gray-200`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          {isSidebarOpen && (
            <div className="flex items-center space-x-3 animate-fade-in">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <ShoppingBag className="text-white" size={20} />
              </div>
              <h1 className="text-xl font-bold gradient-text">
                Fruit Carriage
              </h1>
            </div>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2.5 rounded-xl hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 
                     text-gray-600 hover:text-indigo-600 transition-all duration-300 hover-scale"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between p-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden
                  ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200'
                      : 'text-gray-600 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:text-indigo-600'
                  }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Active Indicator */}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full animate-slide-in-left"></div>
                )}

                <div className="flex items-center space-x-3 relative z-10">
                  <Icon
                    size={20}
                    className={`transition-transform duration-300 ${
                      isActive
                        ? ''
                        : 'group-hover:scale-110 group-hover:rotate-12'
                    }`}
                  />
                  {isSidebarOpen && (
                    <span className="font-medium animate-fade-in">
                      {item.label}
                    </span>
                  )}
                </div>

                {isSidebarOpen && isActive && (
                  <ChevronRight size={16} className="animate-pulse-slow" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center w-full p-3.5 text-red-600 rounded-xl 
                     hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 
                     transition-all duration-300 group hover-scale space-x-3"
          >
            <LogOut
              size={20}
              className="group-hover:rotate-12 transition-transform duration-300"
            />
            {isSidebarOpen && (
              <span className="font-medium animate-fade-in">Logout</span>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 transition-all duration-500 ${
          isSidebarOpen ? 'ml-72' : 'ml-20'
        } overflow-y-auto`}
      >
        <div className="p-8 animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
