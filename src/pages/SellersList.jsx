import { useCollection } from '../hooks/useCollection';
import { Link } from 'react-router-dom';
import {
  Eye,
  Trash2,
  Ban,
  CheckCircle,
  Users,
  Star,
  Search,
  Phone,
  Mail,
} from 'lucide-react';
import { deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function SellersList() {
  const { data: sellers, loading } = useCollection('sellers');
  const { data: allReviews } = useCollection('reviews');
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this seller?')) {
      try {
        await deleteDoc(doc(db, 'sellers', id));
        toast.success('Seller deleted successfully');
      } catch (error) {
        toast.error('Failed to delete seller');
      }
    }
  };

  const toggleBlock = async (seller) => {
    try {
      await updateDoc(doc(db, 'sellers', seller.id), {
        isBlocked: !seller.isBlocked,
      });
      toast.success(seller.isBlocked ? 'Seller unblocked' : 'Seller blocked');
    } catch (error) {
      toast.error('Failed to update seller status');
    }
  };

  // Calculate average rating for a seller
  const getSellerRating = (sellerId) => {
    const sellerReviews = allReviews.filter((r) => r.sellerId === sellerId);
    if (sellerReviews.length === 0) return { average: 0, count: 0 };
    const average =
      sellerReviews.reduce((sum, r) => sum + (r.rating || 0), 0) /
      sellerReviews.length;
    return { average, count: sellerReviews.length };
  };

  const filteredSellers = sellers.filter(
    (seller) =>
      seller.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.email?.toLowerCase().includes(searchTerm.toLowerCase()),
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
            Sellers Management
          </h1>
          <p className="text-gray-600">Manage and monitor all sellers</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg">
          <Users className="animate-pulse-slow" size={20} />
          <span className="font-bold">{sellers.length}</span>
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
            placeholder="Search sellers by name or email..."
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
                  Seller
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {filteredSellers.map((seller, index) => {
                const { average, count } = getSellerRating(seller.id);
                return (
                  <tr
                    key={seller.id}
                    className="stagger-item hover:bg-gradient-to-r hover:from-indigo-50/50 hover:to-purple-50/50 transition-all duration-300 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Seller */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center font-bold text-indigo-700 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                          {seller.name
                            ? seller.name.charAt(0).toUpperCase()
                            : 'S'}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                            {seller.name || 'Unknown'}
                          </div>
                          <div className="text-xs text-gray-500">
                            ID: {seller.id.slice(0, 8)}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Mail size={14} className="text-gray-400" />
                          <span>{seller.email}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Phone size={14} className="text-gray-400" />
                          <span>{seller.phone || 'N/A'}</span>
                        </div>
                      </div>
                    </td>

                    {/* Rating */}
                    <td className="px-6 py-4 whitespace-nowrap">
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
                          size={18}
                          fill="currentColor"
                        />
                        <div>
                          <div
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
                          </div>
                          <div className="text-xs text-gray-500">
                            {count} {count === 1 ? 'review' : 'reviews'}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1.5 inline-flex text-xs font-bold rounded-lg shadow-sm ${
                          seller.isBlocked
                            ? 'bg-gradient-to-r from-red-100 to-pink-100 text-red-800'
                            : 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800'
                        }`}
                      >
                        {seller.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex justify-end space-x-2">
                        <Link
                          to={`/sellers/${seller.id}`}
                          className="p-2 rounded-lg bg-indigo-100 text-indigo-600 hover:bg-indigo-200 transition-all duration-300 hover-scale"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </Link>
                        <button
                          onClick={() => toggleBlock(seller)}
                          className={`p-2 rounded-lg transition-all duration-300 hover-scale ${
                            seller.isBlocked
                              ? 'bg-green-100 text-green-600 hover:bg-green-200'
                              : 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                          }`}
                          title={seller.isBlocked ? 'Unblock' : 'Block'}
                        >
                          {seller.isBlocked ? (
                            <CheckCircle size={16} />
                          ) : (
                            <Ban size={16} />
                          )}
                        </button>
                        <button
                          onClick={() => handleDelete(seller.id)}
                          className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-all duration-300 hover-scale"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredSellers.length === 0 && (
          <div className="p-16 text-center animate-scale-in">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
              <Users size={40} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No sellers found
            </h3>
            <p className="text-gray-500">
              {searchTerm
                ? 'Try adjusting your search criteria'
                : 'All sellers will appear here'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
