import { useCollection } from '../hooks/useCollection';
import { User, Mail, Shield, Calendar, Search, Users } from 'lucide-react';
import { useState } from 'react';

export default function UsersList() {
  const { data: users, loading } = useCollection('users');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(
    (user) =>
      user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
      </div>
    );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between animate-slide-down">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">
            User Accounts
          </h1>
          <p className="text-gray-600">Manage and monitor all user accounts</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg">
          <Users className="animate-pulse-slow" size={20} />
          <span className="font-bold">{users.length}</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card-modern p-4 animate-slide-up">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
          />
        </div>
      </div>

      {/* Table */}
      <div
        className="card-modern overflow-hidden animate-slide-up"
        style={{ animationDelay: '100ms' }}
      >
        <div className="overflow-x-auto">
          <table className="min-w-full table-modern">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Joined
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {filteredUsers.map((user, index) => (
                <tr
                  key={user.id}
                  className="stagger-item hover:bg-gradient-to-r hover:from-indigo-50/50 hover:to-purple-50/50 transition-all duration-300 cursor-pointer group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* User */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-700 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        <User size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                          {user.fullName || 'Anonymous'}
                        </div>
                        <div className="text-xs text-gray-500">
                          ID: {user.id.slice(0, 8)}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Mail size={16} className="text-gray-400" />
                      <span>{user.email}</span>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1.5 inline-flex items-center space-x-1 text-xs font-bold rounded-lg shadow-sm ${
                        user.role === 'admin'
                          ? 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800'
                          : 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800'
                      }`}
                    >
                      <Shield size={12} />
                      <span>{user.role || 'User'}</span>
                    </span>
                  </td>

                  {/* Joined */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar size={16} className="text-gray-400" />
                      <span>
                        {user.createdAt?.toDate().toLocaleDateString() || 'N/A'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="p-16 text-center animate-scale-in">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
              <Shield size={40} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No users found
            </h3>
            <p className="text-gray-500">
              {searchTerm
                ? 'Try adjusting your search criteria'
                : 'All registered users will appear here'}
            </p>
          </div>
        )}
      </div>

      {/* Stats Footer */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-slide-up"
        style={{ animationDelay: '200ms' }}
      >
        <div className="card-modern p-4 text-center hover-lift">
          <p className="text-2xl font-bold gradient-text">{users.length}</p>
          <p className="text-sm text-gray-600">Total Users</p>
        </div>
        <div className="card-modern p-4 text-center hover-lift">
          <p className="text-2xl font-bold gradient-text">
            {users.filter((u) => u.role === 'admin').length}
          </p>
          <p className="text-sm text-gray-600">Admins</p>
        </div>
        <div className="card-modern p-4 text-center hover-lift">
          <p className="text-2xl font-bold gradient-text">
            {users.filter((u) => !u.role || u.role === 'user').length}
          </p>
          <p className="text-sm text-gray-600">Regular Users</p>
        </div>
      </div>
    </div>
  );
}
