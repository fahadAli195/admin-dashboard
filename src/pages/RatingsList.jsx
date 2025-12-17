import { useCollection } from '../hooks/useCollection';
import { Star, Calendar, User, MessageCircle } from 'lucide-react';

export default function RatingsList() {
  const { data: reviews, loading } = useCollection('reviews');
  const { data: users } = useCollection('users');
  const { data: sellers } = useCollection('sellers');

  // Get user name from userId
  const getUserName = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user?.fullName || 'Unknown User';
  };

  // Get seller name from sellerId
  const getSellerName = (sellerId) => {
    const seller = sellers.find((s) => s.id === sellerId);
    return seller?.name || 'Unknown Seller';
  };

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
            Global Reviews
          </h1>
          <p className="text-gray-600">All customer reviews and ratings</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-xl shadow-lg">
          <Star className="animate-pulse-slow" size={20} fill="currentColor" />
          <span className="font-bold">{reviews.length}</span>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <div
            key={review.id}
            className="card-modern p-6 hover-lift stagger-item"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-blue-700 font-bold shadow-md">
                  {getUserName(review.userId).charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    {getUserName(review.userId)}
                  </p>
                  <p className="text-xs text-gray-500">
                    rated{' '}
                    <span className="font-semibold text-indigo-600">
                      {getSellerName(review.sellerId)}
                    </span>
                  </p>
                </div>
              </div>

              {/* Rating Stars */}
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={i < review.rating ? 'currentColor' : 'none'}
                      className={`transition-all duration-300 ${
                        i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-bold text-gray-700">
                  {review.rating}
                </span>
              </div>
            </div>

            {/* Review Text */}
            {review.review && (
              <div className="mb-4 pl-16">
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <MessageCircle size={16} className="text-gray-400 mb-2" />
                  <p className="text-gray-700 leading-relaxed">
                    {review.review}
                  </p>
                </div>
              </div>
            )}

            {/* Date */}
            <div className="text-xs text-gray-400 flex items-center pl-16">
              <Calendar size={12} className="mr-1" />
              {review.timestamp?.toDate().toLocaleDateString() || 'N/A'}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {reviews.length === 0 && (
        <div className="card-modern p-16 text-center animate-scale-in">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full flex items-center justify-center">
            <Star size={40} className="text-yellow-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-700 mb-2">
            No reviews yet
          </h3>
          <p className="text-gray-500">User reviews will appear here</p>
        </div>
      )}
    </div>
  );
}
