import { useCollection } from '../hooks/useCollection';
import {
  Users,
  ShoppingBag,
  Star,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardHome() {
  const { data: sellers } = useCollection('sellers');
  const { data: users } = useCollection('users');
  const { data: offers } = useCollection('offers');
  const { data: allReviews } = useCollection('reviews');

  // Calculate average rating for a seller
  const getSellerRating = (sellerId) => {
    const sellerReviews = allReviews.filter((r) => r.sellerId === sellerId);
    if (sellerReviews.length === 0) return { average: 0, count: 0 };
    const average =
      sellerReviews.reduce((sum, r) => sum + (r.rating || 0), 0) /
      sellerReviews.length;
    return { average, count: sellerReviews.length };
  };

  const totalSellers = sellers.length;
  const totalUsers = users.length;
  const totalOffers = offers.length;

  // Count sellers with average rating < 2
  const lowRatedSellers = sellers.filter((s) => {
    const { average, count } = getSellerRating(s.id);
    return count > 0 && average < 2;
  }).length;

  const stats = [
    {
      label: 'Total Sellers',
      value: totalSellers,
      icon: Users,
      gradient: 'from-blue-500 via-blue-600 to-indigo-600',
      iconBg: 'from-blue-100 to-indigo-100',
      iconColor: 'text-blue-600',
      trend: '+12%',
    },
    {
      label: 'Total Users',
      value: totalUsers,
      icon: Users,
      gradient: 'from-emerald-500 via-green-600 to-teal-600',
      iconBg: 'from-emerald-100 to-teal-100',
      iconColor: 'text-emerald-600',
      trend: '+8%',
    },
    {
      label: 'Active Offers',
      value: totalOffers,
      icon: ShoppingBag,
      gradient: 'from-purple-500 via-purple-600 to-pink-600',
      iconBg: 'from-purple-100 to-pink-100',
      iconColor: 'text-purple-600',
      trend: '+23%',
    },
    {
      label: 'Low Rated Sellers',
      value: lowRatedSellers,
      icon: AlertTriangle,
      gradient: 'from-red-500 via-rose-600 to-pink-600',
      iconBg: 'from-red-100 to-pink-100',
      iconColor: 'text-red-600',
      trend: '-5%',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-slide-down">
        <h1 className="text-4xl font-bold gradient-text mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-600">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="stagger-item group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card-modern p-6 hover-lift hover-glow relative overflow-hidden">
                {/* Background Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                ></div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.iconBg} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                    >
                      <Icon className={stat.iconColor} size={28} />
                    </div>
                    <div className="flex items-center space-x-1 text-sm font-semibold text-emerald-600">
                      <TrendingUp size={14} />
                      <span>{stat.trend}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 font-semibold tracking-wide uppercase mb-2">
                    {stat.label}
                  </p>
                  <p className="text-4xl font-bold text-gray-900 group-hover:scale-105 transition-transform duration-300">
                    {stat.value}
                  </p>
                </div>

                {/* Decorative Element */}
                <div
                  className={`absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br ${stat.gradient} rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Sellers */}
        <div className="card-modern p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Recent Sellers</h2>
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
              <Users className="text-indigo-600" size={20} />
            </div>
          </div>

          <div className="space-y-3">
            {sellers.slice(0, 5).map((seller, index) => {
              const { average, count } = getSellerRating(seller.id);
              return (
                <div
                  key={seller.id}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all duration-300 group cursor-pointer border border-transparent hover:border-indigo-100"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center font-bold text-indigo-700 shadow-md group-hover:scale-110 transition-transform duration-300">
                      {seller.name ? seller.name.charAt(0) : 'S'}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                        {seller.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {count} {count === 1 ? 'review' : 'reviews'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Star
                      className={`${
                        count === 0
                          ? 'text-gray-300'
                          : average < 2
                          ? 'text-red-500'
                          : average >= 4
                          ? 'text-yellow-500'
                          : 'text-yellow-400'
                      }`}
                      size={16}
                      fill="currentColor"
                    />
                    <span
                      className={`text-sm font-bold ${
                        count === 0
                          ? 'text-gray-400'
                          : average < 2
                          ? 'text-red-600'
                          : average >= 4
                          ? 'text-green-600'
                          : 'text-yellow-600'
                      }`}
                    >
                      {count > 0 ? average.toFixed(1) : 'N/A'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            to="/sellers"
            className="block text-center mt-6 py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:-translate-y-0.5 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View All Sellers →
          </Link>
        </div>

        {/* Quick Actions */}
        <div
          className="card-modern p-6 animate-slide-up"
          style={{ animationDelay: '100ms' }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Quick Actions</h2>
            <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
              <ShoppingBag className="text-purple-600" size={20} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Link
              to="/sellers"
              className="group p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl hover:from-indigo-100 hover:to-indigo-200 transition-all duration-300 hover-lift text-center border border-indigo-200/50"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Users className="text-white" size={24} />
              </div>
              <span className="text-sm font-bold text-indigo-900">
                Manage Sellers
              </span>
            </Link>

            <Link
              to="/offers"
              className="group p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl hover:from-purple-100 hover:to-purple-200 transition-all duration-300 hover-lift text-center border border-purple-200/50"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <ShoppingBag className="text-white" size={24} />
              </div>
              <span className="text-sm font-bold text-purple-900">
                View Offers
              </span>
            </Link>

            <Link
              to="/users"
              className="group p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl hover:from-emerald-100 hover:to-emerald-200 transition-all duration-300 hover-lift text-center border border-emerald-200/50"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Users className="text-white" size={24} />
              </div>
              <span className="text-sm font-bold text-emerald-900">
                View Users
              </span>
            </Link>

            <Link
              to="/ratings"
              className="group p-6 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl hover:from-amber-100 hover:to-amber-200 transition-all duration-300 hover-lift text-center border border-amber-200/50"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Star className="text-white" size={24} />
              </div>
              <span className="text-sm font-bold text-amber-900">
                View Ratings
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
