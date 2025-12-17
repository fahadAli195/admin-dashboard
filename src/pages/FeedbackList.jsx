import { useCollection } from "../hooks/useCollection";
import { MessageSquare, Calendar, User } from "lucide-react";

export default function FeedbackList() {
    const { data: feedbackList, loading: loadingFeedback } = useCollection("supports");
    const { data: users, loading: loadingUsers } = useCollection("users");

    // If either is loading
    if (loadingFeedback || loadingUsers) {
        return <div className="p-6">Loading data...</div>;
    }

    const getUserName = (userId) => {
        if (!users) return "Loading...";

        const user = users.find((u) => u.id === userId);
        return user?.fullName || "Unknown User";
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-800">User Feedback</h1>

            <div className="space-y-4">
                {feedbackList.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-gray-200 
                                   shadow-sm hover:shadow-md transition-all duration-200"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-start space-x-4">
                                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                    <User size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {getUserName(item.userId)}
                                    </h3>
                                </div>
                            </div>
                            <div className="text-xs text-gray-400 flex items-center">
                                <Calendar size={12} className="mr-1" />
                                {item.timestamp?.toDate().toLocaleDateString() || "N/A"}
                            </div>
                        </div>

                        <div className="pl-16">
                            <p className="text-gray-700 leading-relaxed">{item.feedback}</p>
                        </div>
                    </div>
                ))}
            </div>

            {feedbackList.length === 0 && (
                <div className="text-center p-12 bg-white rounded-lg shadow">
                    <MessageSquare size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No feedback yet</h3>
                    <p className="text-gray-500">User feedback will appear here.</p>
                </div>
            )}
        </div>
    );
}
