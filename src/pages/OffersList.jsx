import { useCollection } from "../hooks/useCollection";
import { Tag, Calendar, Heart, DollarSign } from "lucide-react";

export default function OffersList() {
    const { data: offers, loading } = useCollection("offers");

    if (loading) return <div className="p-6">Loading offers...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Global Offers</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {offers.map((offer) => (
                    <div
  key={offer.id}
  className="relative bg-white/90 backdrop-blur-lg rounded-2xl border border-gray-200 
             shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-6 transition-all duration-300 
             hover:shadow-[0_8px_28px_rgba(0,0,0,0.10)] hover:-translate-y-1"
>

  {/* Gradient Top Border */}
  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-t-2xl"></div>

  {/* Header */}
  <div className="flex justify-between items-start mb-5">
    <div className="p-3 bg-indigo-100 rounded-xl text-indigo-600 shadow-inner">
      <Tag size={22} />
    </div>

    {/* Status Badge */}
    <span
      className={`px-3 py-1 text-xs font-semibold rounded-full shadow-sm
      ${
        offer.status === "active"
          ? "bg-green-100 text-green-700"
          : "bg-gray-100 text-gray-700"
      }`}
    >
      {offer.status || "N/A"}
    </span>
  </div>

  {/* Title */}
  <h3 className="text-xl font-semibold text-gray-900 mb-1 leading-tight">
    {offer.name}
  </h3>

  {/* Description */}
  <p className="text-gray-500 text-sm mb-4 leading-relaxed">
    {offer.description}
  </p>

  {/* Items Included */}
  {offer.items && (
    <div className="mb-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
      <p className="text-[11px] font-bold text-gray-500 mb-2 tracking-wider uppercase">
        Items Included
      </p>

      <div className="space-y-2">
        {Object.entries(offer.items).map(([itemName, quantity]) => (
          <div
            key={itemName}
            className="flex justify-between text-sm text-gray-700"
          >
            <span>{itemName}</span>
            <span className="text-gray-500">{quantity}</span>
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
        className="mr-1 text-red-400 hover:scale-110 transition-transform"
      />
      <span>{offer.likes || 0} likes</span>
    </div>

    {/* Price */}
    <div className="flex items-center text-emerald-600 font-bold text-lg">
      <DollarSign size={18} className="mr-1" />
      <span>PKR {offer.price}</span>
    </div>
  </div>

  {/* Date */}
  <div className="mt-4 text-xs text-gray-400 flex items-center">
    <Calendar size={12} className="mr-1" />
    {offer.createdAt?.toDate().toLocaleDateString() || "N/A"}
  </div>
</div>

                ))}
            </div>

            {offers.length === 0 && (
                <div className="text-center p-12 bg-white rounded-lg shadow">
                    <Tag size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No active offers</h3>
                    <p className="text-gray-500">Offers created by sellers will appear here.</p>
                </div>
            )}
        </div>
    );
}
