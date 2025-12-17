import { useCollection } from "../hooks/useCollection";
import { Star, Calendar } from "lucide-react";

export default function RatingsList() {
    const { data: reviews, loading } = useCollection("reviews");
    const { data: users } = useCollection("users");
    const { data: sellers } = useCollection("sellers");

    // Get user name from userId
    const getUserName = (userId) => {
        const user = users.find(u => u.id === userId);
        return user?.fullName || "Unknown User";
    };

    // Get seller name from sellerId
    const getSellerName = (sellerId) => {
        const seller = sellers.find(s => s.id === sellerId);
        return seller?.name || "Unknown Seller";
    };

    if (loading) return <div className="p-6">Loading reviews...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Global Reviews</h1>

            <div className="space-y-4">
                {reviews.map((review) => (
                    <div
                        key={review.id}
                        className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-gray-200 
                                   shadow-sm hover:shadow-md transition-all duration-200"
                    >
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center">
                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                                    {getUserName(review.userId).charAt(0).toUpperCase()}
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm font-semibold text-gray-900">
                                        {getUserName(review.userId)}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        rated <span className="font-medium text-indigo-600">{getSellerName(review.sellerId)}</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <div className="flex text-yellow-400 mr-2">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={16}
                                            fill={i < review.rating ? "currentColor" : "none"}
                                            className={i < review.rating ? "text-yellow-400" : "text-gray-300"}
                                        />
                                    ))}
                                </div>
                                <span className="text-lg font-bold text-gray-700">{review.rating}</span>
                            </div>
                        </div>

                        {review.review && (
                            <p className="text-gray-600 mb-3 pl-13">{review.review}</p>
                        )}

                        <div className="text-xs text-gray-400 flex items-center pl-13">
                            <Calendar size={12} className="mr-1" />
                            {review.timestamp?.toDate().toLocaleDateString() || "N/A"}
                        </div>
                    </div>
                ))}
            </div>

            {reviews.length === 0 && (
                <div className="text-center p-12 bg-white rounded-lg shadow">
                    <Star size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No reviews yet</h3>
                    <p className="text-gray-500">User reviews will appear here.</p>
                </div>
            )}
        </div>
    );
}
