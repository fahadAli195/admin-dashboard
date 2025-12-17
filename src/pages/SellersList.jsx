import { useCollection } from "../hooks/useCollection";
import { Link } from "react-router-dom";
import { Eye, Trash2, Ban, CheckCircle } from "lucide-react";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import toast from "react-hot-toast";

export default function SellersList() {
    const { data: sellers, loading } = useCollection("sellers");
    const { data: allReviews } = useCollection("reviews");

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this seller?")) {
            try {
                await deleteDoc(doc(db, "sellers", id));
                toast.success("Seller deleted successfully");
            } catch (error) {
                toast.error("Failed to delete seller");
            }
        }
    };

    const toggleBlock = async (seller) => {
        try {
            await updateDoc(doc(db, "sellers", seller.id), {
                isBlocked: !seller.isBlocked,
            });
            toast.success(seller.isBlocked ? "Seller unblocked" : "Seller blocked");
        } catch (error) {
            toast.error("Failed to update seller status");
        }
    };

    // Calculate average rating for a seller
    const getSellerRating = (sellerId) => {
        const sellerReviews = allReviews.filter(r => r.sellerId === sellerId);
        if (sellerReviews.length === 0) return { average: 0, count: 0 };
        const average = sellerReviews.reduce((sum, r) => sum + (r.rating || 0), 0) / sellerReviews.length;
        return { average, count: sellerReviews.length };
    };

    // Get row background color based on rating
    const getRowColor = (rating, reviewCount) => {
        if (reviewCount === 0) return "bg-blue-50";
        if (rating < 2) return "bg-red-50";
        if (rating >= 4) return "bg-green-50";
        return "bg-yellow-50";
    };

    if (loading) return <div className="p-6">Loading sellers...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Sellers Management</h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {sellers.map((seller) => {
                            const { average, count } = getSellerRating(seller.id);
                            return (
                                <tr key={seller.id} className={`hover:opacity-80 ${getRowColor(average, count)}`}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                                {seller.name ? seller.name.charAt(0).toUpperCase() : "S"}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{seller.name || "Unknown"}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{seller.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{seller.phone || "N/A"}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${seller.isBlocked ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
                                            }`}>
                                            {seller.isBlocked ? "Blocked" : "Active"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end space-x-3">
                                            <Link to={`/sellers/${seller.id}`} className="text-indigo-600 hover:text-indigo-900" title="View Details">
                                                <Eye size={18} />
                                            </Link>
                                            <button
                                                onClick={() => toggleBlock(seller)}
                                                className={`${seller.isBlocked ? "text-green-600 hover:text-green-900" : "text-orange-600 hover:text-orange-900"}`}
                                                title={seller.isBlocked ? "Unblock" : "Block"}
                                            >
                                                {seller.isBlocked ? <CheckCircle size={18} /> : <Ban size={18} />}
                                            </button>
                                            <button
                                                onClick={() => handleDelete(seller.id)}
                                                className="text-red-600 hover:text-red-900"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {sellers.length === 0 && (
                    <div className="p-6 text-center text-gray-500">No sellers found.</div>
                )}
            </div>
        </div>
    );
}
