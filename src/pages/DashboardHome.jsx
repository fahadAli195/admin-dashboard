import { useCollection } from "../hooks/useCollection";
import { Users, ShoppingBag, Star, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

export default function DashboardHome() {
    const { data: sellers } = useCollection("sellers");
    const { data: users } = useCollection("users");
    const { data: offers } = useCollection("offers");
    const { data: allReviews } = useCollection("reviews");

    // Calculate average rating for a seller
    const getSellerRating = (sellerId) => {
        const sellerReviews = allReviews.filter(r => r.sellerId === sellerId);
        if (sellerReviews.length === 0) return { average: 0, count: 0 };
        const average = sellerReviews.reduce((sum, r) => sum + (r.rating || 0), 0) / sellerReviews.length;
        return { average, count: sellerReviews.length };
    };

    const totalSellers = sellers.length;
    const totalUsers = users.length;
    const totalOffers = offers.length;

    // Count sellers with average rating < 2
    const lowRatedSellers = sellers.filter(s => {
        const { average, count } = getSellerRating(s.id);
        return count > 0 && average < 2;
    }).length;

    const stats = [
        { label: "Total Sellers", value: totalSellers, icon: Users, color: "from-blue-500 to-blue-400" },
        { label: "Total Users", value: totalUsers, icon: Users, color: "from-green-500 to-green-400" },
        { label: "Active Offers", value: totalOffers, icon: ShoppingBag, color: "from-purple-500 to-purple-400" },
        { label: "Low Rated Sellers", value: lowRatedSellers, icon: AlertTriangle, color: "from-red-500 to-red-400" },
    ];

    return (
        <div className="p-4 md:p-8">

            <h1 className="text-3xl font-bold mb-8 text-gray-800 tracking-tight">
                Dashboard Overview
            </h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.label}
                            className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl 
                                       p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} 
                                            flex items-center justify-center text-white shadow-md mb-4`}>
                                <Icon size={26} />
                            </div>
                            <p className="text-sm text-gray-500 font-semibold tracking-wide">
                                {stat.label}
                            </p>
                            <p className="text-3xl font-bold text-gray-900 mt-1">
                                {stat.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Bottom Section - Recent Sellers & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                {/* Recent Sellers */}
                <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-200 shadow-sm p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-5 tracking-tight">
                        Recent Sellers
                    </h2>

                    <div className="space-y-4">
                        {sellers.slice(0, 5).map(seller => {
                            const { average, count } = getSellerRating(seller.id);
                            return (
                                <div
                                    key={seller.id}
                                    className="flex items-center justify-between pb-3 border-b last:border-0"
                                >
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded-full bg-indigo-50 text-indigo-700 
                                                        flex items-center justify-center font-bold shadow-inner">
                                            {seller.name ? seller.name.charAt(0) : "S"}
                                        </div>
                                        <span className="ml-3 text-sm font-semibold text-gray-800">
                                            {seller.name}
                                        </span>
                                    </div>

                                    <span
                                        className={`text-xs px-3 py-1 rounded-full font-semibold shadow-sm ${count === 0
                                                ? "bg-blue-100 text-blue-700"
                                                : average < 2
                                                    ? "bg-red-100 text-red-700"
                                                    : average >= 4
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                            }`}
                                    >
                                        {count > 0 ? average.toFixed(1) : "0"}
                                    </span>
                                </div>
                            );
                        })}

                        <Link
                            to="/sellers"
                            className="block text-center text-sm mt-3 text-indigo-600 hover:text-indigo-800 
                                       font-medium transition"
                        >
                            View All Sellers →
                        </Link>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-200 shadow-sm p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-5 tracking-tight">
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-2 gap-5">
                        <Link
                            to="/sellers"
                            className="p-5 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl 
                                       hover:shadow-md transition-all text-center"
                        >
                            <Users className="mx-auto text-indigo-700 mb-2" />
                            <span className="text-sm font-medium text-indigo-900">
                                Manage Sellers
                            </span>
                        </Link>

                        <Link
                            to="/offers"
                            className="p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl 
                                       hover:shadow-md transition-all text-center"
                        >
                            <ShoppingBag className="mx-auto text-purple-700 mb-2" />
                            <span className="text-sm font-medium text-purple-900">
                                View Offers
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
