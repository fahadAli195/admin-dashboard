import { useCollection } from "../hooks/useCollection";
import { User, Mail, Shield } from "lucide-react";

export default function UsersList() {
    const { data: users, loading } = useCollection("users");

    if (loading) return <div className="p-6 text-gray-500">Loading users...</div>;

    return (
        <div className="p-4 md:p-6">
            <h1 className="text-3xl font-bold mb-8 text-gray-800 tracking-tight">User Accounts</h1>

            <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50/80">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th>
                        </tr>
                    </thead>

                    <tbody className="bg-white/90 divide-y divide-gray-200">
                        {users.map((user) => (
                            <tr
                                key={user.id}
                                className="hover:bg-indigo-50 transition-all duration-200 cursor-pointer"
                            >
                                {/* User */}
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 shadow-inner">
                                            <User size={18} />
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-semibold text-gray-900">
                                                {user.fullName || "Anonymous"}
                                            </div>
                                        </div>
                                    </div>
                                </td>

                                {/* Email */}
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center text-sm text-gray-500">
                                        <Mail size={14} className="mr-2 text-gray-400" />
                                        {user.email}
                                    </div>
                                </td>

                                {/* Role */}
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full 
                                        ${user.role === "admin" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"}`}>
                                        {user.role || "User"}
                                    </span>
                                </td>

                                {/* Joined */}
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {user.createdAt?.toDate().toLocaleDateString() || "N/A"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Empty State */}
                {users.length === 0 && (
                    <div className="p-12 text-center text-gray-400">
                        <Shield size={48} className="mx-auto mb-4 text-gray-300" />
                        <h3 className="text-lg font-semibold text-gray-700">No users found</h3>
                        <p className="text-gray-500 mt-1">All registered users will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
