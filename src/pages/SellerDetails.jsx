import { useParams, Link, useNavigate } from "react-router-dom";
import { useCollection } from "../hooks/useCollection";
import { useState, useEffect } from "react";
import { doc, getDoc, updateDoc, deleteDoc, addDoc, collection, serverTimestamp, where } from "firebase/firestore";
import { db } from "../lib/firebase";
import { ArrowLeft, Plus, Trash2, Edit2, Save, X, Star, Tag } from "lucide-react";
import toast from "react-hot-toast";

export default function SellerDetails() {
    const { sellerId } = useParams();
    const navigate = useNavigate();
    const [seller, setSeller] = useState(null);
    const { data: inventory, loading: inventoryLoading } = useCollection("inventory", [where("sellerId", "==", sellerId)]);
    const { data: reviews } = useCollection("reviews", [where("sellerId", "==", sellerId)]);
    const { data: offers } = useCollection("offers", [where("sellerId", "==", sellerId)]);
    const { data: users } = useCollection("users");
    const [isAdding, setIsAdding] = useState(false);
    const [newItem, setNewItem] = useState({ name: "", price: "", unit: "kg" });
    const [editingId, setEditingId] = useState(null);
    const [editItem, setEditItem] = useState({});

    useEffect(() => {
        const fetchSeller = async () => {
            const docRef = doc(db, "sellers", sellerId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setSeller({ id: docSnap.id, ...docSnap.data() });
            }
        };
        fetchSeller();
    }, [sellerId]);

    const handleAddItem = async (e) => {
        e.preventDefault();
        try {
            await addDoc(collection(db, "inventory"), {
                ...newItem,
                price: Number(newItem.price),
                sellerId: sellerId,
                createdAt: serverTimestamp(),
                image: "" // Default empty for now
            });
            setIsAdding(false);
            setNewItem({ name: "", price: "", unit: "kg" });
            toast.success("Item added");
        } catch (error) {
            toast.error("Failed to add item");
        }
    };

    const handleDeleteItem = async (itemId) => {
        if (window.confirm("Delete this item?")) {
            try {
                await deleteDoc(doc(db, "inventory", itemId));
                toast.success("Item deleted");
            } catch (error) {
                toast.error("Failed to delete item");
            }
        }
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditItem(item);
    };

    const saveEdit = async () => {
        try {
            await updateDoc(doc(db, "inventory", editingId), {
                ...editItem,
                price: Number(editItem.price)
            });
            setEditingId(null);
            toast.success("Item updated");
        } catch (error) {
            toast.error("Failed to update item");
        }
    };

    const handleDeleteSeller = async () => {
        if (window.confirm("Are you sure you want to delete this seller? This action cannot be undone.")) {
            try {
                await deleteDoc(doc(db, "sellers", sellerId));
                toast.success("Seller deleted successfully");
                navigate("/sellers");
            } catch (error) {
                toast.error("Failed to delete seller");
            }
        }
    };

    const handleDeleteOffer = async (offerId) => {
        if (window.confirm("Delete this offer?")) {
            try {
                await deleteDoc(doc(db, "offers", offerId));
                toast.success("Offer deleted");
            } catch (error) {
                toast.error("Failed to delete offer");
            }
        }
    };

    const handleDeleteReview = async (reviewId) => {
        if (window.confirm("Delete this review?")) {
            try {
                await deleteDoc(doc(db, "reviews", reviewId));
                toast.success("Review deleted");
            } catch (error) {
                toast.error("Failed to delete review");
            }
        }
    };

    // Calculate average rating
    const averageRating = reviews.length > 0
        ? reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length
        : 0;

    // Get rating color
    const getRatingColor = (rating, reviewCount) => {
        if (reviewCount === 0) return "bg-blue-50 border-blue-500 text-blue-800";
        if (rating < 2) return "bg-red-50 border-red-500 text-red-800";
        if (rating >= 4) return "bg-green-50 border-green-500 text-green-800";
        return "bg-yellow-50 border-yellow-500 text-yellow-800";
    };

    // Get user name from userId
    const getUserName = (userId) => {
        const user = users.find(u => u.id === userId);
        return user?.fullName || "Unknown User";
    };

    if (!seller) return <div className="p-6">Loading seller details...</div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                    <Link to="/sellers" className="mr-4 text-gray-600 hover:text-gray-900">
                        <ArrowLeft size={24} />
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-800">{seller.name}'s Profile</h1>
                </div>
                <button
                    onClick={handleDeleteSeller}
                    className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                    <Trash2 size={18} className="mr-2" />
                    Delete Seller
                </button>
            </div>

            <div className={`rounded-lg shadow p-6 mb-6 border-l-4 ${getRatingColor(averageRating, reviews.length)}`}>
                <h2 className="text-lg font-semibold mb-4">Seller Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-medium">{seller.email}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="font-medium">{seller.phone || "N/A"}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Average Rating</p>
                        <div className="flex items-center">
                            <Star size={20} fill="currentColor" className="text-yellow-400 mr-1" />
                            <p className="font-bold text-lg">{averageRating.toFixed(1)}</p>
                            <span className="text-sm text-gray-500 ml-2">({reviews.length} reviews)</span>
                        </div>
                    </div>
                </div>
            </div>

            {seller.location && (
                <div className="bg-white rounded-lg shadow p-6 mb-6">
                    <h2 className="text-lg font-semibold mb-4">Seller Location</h2>
                    <div className="w-full h-64 bg-gray-100 rounded-lg overflow-hidden">
                        <iframe
                            title="Seller Location"
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            src={`https://maps.google.com/maps?q=${seller.location.lat},${seller.location.lng}&z=18&output=embed`}
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}

            {/* Inventory Table */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Inventory Items</h2>
                    <button
                        onClick={() => setIsAdding(true)}
                        className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                        <Plus size={18} className="mr-2" />
                        Add Item
                    </button>
                </div>

                {isAdding && (
                    <form onSubmit={handleAddItem} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input
                                type="text"
                                placeholder="Item Name"
                                value={newItem.name}
                                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                className="p-2 border rounded"
                                required
                            />
                            <input
                                type="number"
                                placeholder="Price"
                                value={newItem.price}
                                onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                                className="p-2 border rounded"
                                required
                            />
                            <div className="flex space-x-2">
                                <input
                                    type="text"
                                    placeholder="Unit (e.g. kg)"
                                    value={newItem.unit}
                                    onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                                    className="p-2 border rounded flex-1"
                                    required
                                />
                                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Save</button>
                                <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400">Cancel</button>
                            </div>
                        </div>
                    </form>
                )}

                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {inventory.map((item) => (
                            <tr key={item.id}>
                                <td className="px-6 py-4">
                                    {item.image ? (
                                        <img src={item.image} alt={item.name} className="h-10 w-10 rounded object-cover" />
                                    ) : (
                                        <div className="h-10 w-10 rounded bg-gray-200 flex items-center justify-center text-gray-400 text-xs">No Img</div>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    {editingId === item.id ? (
                                        <input
                                            value={editItem.name}
                                            onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
                                            className="border p-1 rounded w-full"
                                        />
                                    ) : (
                                        item.name
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    {editingId === item.id ? (
                                        <input
                                            type="number"
                                            value={editItem.price}
                                            onChange={(e) => setEditItem({ ...editItem, price: e.target.value })}
                                            className="border p-1 rounded w-24"
                                        />
                                    ) : (
                                        `PKR ${item.price}`
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    {editingId === item.id ? (
                                        <input
                                            value={editItem.unit}
                                            onChange={(e) => setEditItem({ ...editItem, unit: e.target.value })}
                                            className="border p-1 rounded w-20"
                                        />
                                    ) : (
                                        item.unit
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    {editingId === item.id ? (
                                        <div className="flex justify-end space-x-2">
                                            <button onClick={saveEdit} className="text-green-600"><Save size={18} /></button>
                                            <button onClick={() => setEditingId(null)} className="text-gray-600"><X size={18} /></button>
                                        </div>
                                    ) : (
                                        <div className="flex justify-end space-x-2">
                                            <button onClick={() => startEdit(item)} className="text-blue-600"><Edit2 size={18} /></button>
                                            <button onClick={() => handleDeleteItem(item.id)} className="text-red-600"><Trash2 size={18} /></button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {inventory.length === 0 && !inventoryLoading && (
                    <div className="text-center p-4 text-gray-500">No inventory items found.</div>
                )}
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-lg font-semibold mb-4">Reviews ({reviews.length})</h2>
                {reviews.length > 0 ? (
                    <div className="space-y-4">
                        {reviews.map((review) => (
                            <div
                                key={review.id}
                                className="bg-white/90 backdrop-blur-sm rounded-xl p-5 mb-4 border border-gray-200 
             shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                            >

                                {/* Top Section */}
                                <div className="flex justify-between items-start mb-3">
                                    {/* Stars + Rating */}
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                size={18}
                                                fill={i < review.rating ? "currentColor" : "none"}
                                                className={i < review.rating ? "text-yellow-400" : "text-gray-300"}
                                            />
                                        ))}
                                        <span className="ml-2 text-gray-700 font-semibold text-sm">
                                            {review.rating.toFixed(1)}
                                        </span>
                                    </div>

                                    {/* Delete Button */}
                                    <button
                                        onClick={() => handleDeleteReview(review.id)}
                                        className="text-red-500 hover:text-red-700 bg-white shadow p-1.5 rounded-full 
                 transition hover:scale-110"
                                        title="Delete Review"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>

                                {/* Review Text */}
                                {review.review && (
                                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                                        {review.review}
                                    </p>
                                )}

                                {/* User + Date */}
                                <p className="text-[11px] text-gray-400 flex items-center gap-2 tracking-wide">
                                    <span>User: {getUserName(review.userId)}</span>
                                    <span>•</span>
                                    <span>{review.timestamp?.toDate().toLocaleDateString()}</span>
                                </p>
                            </div>

                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 text-center py-4">No reviews yet</p>
                )}
            </div>

            {/* Offers Section */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-lg font-semibold mb-4">Offers ({offers.length})</h2>
                {offers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {offers.map((offer) => (
                            <div
                                key={offer.id}
                                className="relative bg-white/90 backdrop-blur-lg rounded-2xl border border-gray-200 
             shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-6 transition-all duration-300 
             hover:shadow-[0_8px_28px_rgba(0,0,0,0.12)] hover:-translate-y-1"
                            >

                                {/* Gradient Accent Line */}
                                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-t-2xl"></div>

                                {/* Delete Button */}
                                <button
                                    onClick={() => handleDeleteOffer(offer.id)}
                                    className="absolute top-3 right-3 text-red-500 hover:text-red-700 
               bg-white shadow rounded-full p-1.5 transition hover:scale-110"
                                    title="Delete Offer"
                                >
                                    <Trash2 size={16} />
                                </button>

                                {/* Header */}
                                <div className="flex items-start gap-3 mb-3">
                                    <div className="p-3 bg-indigo-100 rounded-xl text-indigo-600 shadow-inner">
                                        <Tag size={20} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-gray-900 text-lg">{offer.name}</h3>
                                        <p className="text-sm text-gray-500">{offer.description}</p>
                                    </div>
                                </div>

                                {/* Items */}
                                {offer.items && (
                                    <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                                        <p className="text-[11px] font-bold text-gray-500 mb-2 uppercase tracking-wide">
                                            Items Included
                                        </p>
                                        {Object.entries(offer.items).map(([item, qty]) => (
                                            <div key={item} className="flex justify-between text-sm text-gray-700 mb-1">
                                                <span>{item}</span>
                                                <span className="text-gray-500">{qty}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Footer */}
                                <div className="mt-4 flex justify-between items-center">
                                    <span className="font-bold text-emerald-600 text-lg">
                                        PKR {offer.price}
                                    </span>

                                    <span
                                        className={`text-xs font-semibold px-3 py-1 rounded-full shadow-sm
      ${offer.status === "active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-100 text-gray-700"
                                            }`}
                                    >
                                        {offer.status}
                                    </span>
                                </div>
                            </div>

                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 text-center py-4">No offers yet</p>
                )}
            </div>
        </div>
    );
}
