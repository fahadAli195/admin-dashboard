import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, ShoppingBag, MessageSquare, LogOut, Menu, X, Star, User } from "lucide-react";
import { useState } from "react";
import { auth } from "../lib/firebase";
import { signOut } from "firebase/auth";

export default function Layout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/login");
    };

    const navItems = [
        { path: "/", label: "Dashboard", icon: LayoutDashboard },
        { path: "/sellers", label: "Sellers", icon: Users },
        { path: "/users", label: "Users", icon: User },
        { path: "/offers", label: "Offers", icon: ShoppingBag },
        { path: "/ratings", label: "Ratings", icon: Star },
        { path: "/feedback", label: "Feedback", icon: MessageSquare },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside
                className={`bg-white shadow-lg transition-all duration-300 ease-in-out ${isSidebarOpen ? "w-64" : "w-20"
                    } flex flex-col fixed h-full z-10`}
            >
                <div className="flex items-center justify-between p-4 border-b">
                    {isSidebarOpen && <h1 className="text-xl font-bold text-indigo-600">Fruit Carriage</h1>}
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center p-3 rounded-lg transition-colors ${isActive
                                        ? "bg-indigo-50 text-indigo-600"
                                        : "text-gray-600 hover:bg-gray-50"
                                    }`}
                            >
                                <Icon size={20} />
                                {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full p-3 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                        <LogOut size={20} />
                        {isSidebarOpen && <span className="ml-3 font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main
                className={`flex-1 transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-20"
                    }`}
            >
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
