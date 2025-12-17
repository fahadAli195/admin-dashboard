import { useCollection } from '../hooks/useCollection';
import { Tag, Calendar, Heart, DollarSign, ShoppingBag } from 'lucide-react';

export default function OffersList() {
  const { data: offers, loading } = useCollection('offers');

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
            Global Offers
          </h1>
          <p className="text-gray-600">Special deals and promotions</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl shadow-lg">
          <ShoppingBag className="animate-pulse-slow" size={20} />
          <span className="font-bold">{offers.length}</span>
        </div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map((offer, index) => (
          <div
            key={offer.id}
            className="card-modern p-6 hover-lift group stagger-item relative overflow-hidden"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Gradient Top Border */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-t-2xl"></div>

            {/* Header */}
            <div className="flex justify-between items-start mb-5">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center text-purple-600 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Tag size={24} />
              </div>

              {/* Status Badge */}
              <span
                className={`px-3 py-1.5 text-xs font-bold rounded-lg shadow-sm ${
                  offer.status === 'active'
                    ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700'
                    : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700'
                }`}
              >
                {offer.status || 'N/A'}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-purple-600 transition-colors">
              {offer.name}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              {offer.description}
            </p>

            {/* Items Included */}
            {offer.items && (
              <div className="mb-4 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                <p className="text-xs font-bold text-gray-500 mb-3 tracking-wider uppercase">
                  Items Included
                </p>

                <div className="space-y-2">
                  {Object.entries(offer.items).map(([itemName, quantity]) => (
                    <div
                      key={itemName}
                      className="flex justify-between text-sm text-gray-700"
                    >
                      <span className="font-medium">{itemName}</span>
                      <span className="text-gray-500 font-semibold">
                        {quantity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              {/* Likes */}
              <div className="flex items-center text-gray-500 text-sm">
                <Heart
                  size={16}
                  className="mr-1.5 text-red-400 group-hover:scale-110 transition-transform"
                  fill={offer.likes > 0 ? 'currentColor' : 'none'}
                />
                <span className="font-semibold">{offer.likes || 0} likes</span>
              </div>

              {/* Price */}
              <div className="flex items-center text-emerald-600 font-bold text-lg">
                <DollarSign size={18} className="mr-0.5" />
                <span>PKR {offer.price}</span>
              </div>
            </div>

            {/* Date */}
            <div className="mt-4 text-xs text-gray-400 flex items-center">
              <Calendar size={12} className="mr-1" />
              {offer.createdAt?.toDate().toLocaleDateString() || 'N/A'}
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {offers.length === 0 && (
        <div className="card-modern p-16 text-center animate-scale-in">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
            <Tag size={40} className="text-purple-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-700 mb-2">
            No active offers
          </h3>
          <p className="text-gray-500">
            Offers created by sellers will appear here
          </p>
        </div>
      )}
    </div>
  );
}
