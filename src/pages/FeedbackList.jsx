import { useCollection } from '../hooks/useCollection';
import { MessageSquare, Calendar, User } from 'lucide-react';

export default function FeedbackList() {
  const { data: feedbackList, loading: loadingFeedback } =
    useCollection('supports');
  const { data: users, loading: loadingUsers } = useCollection('users');

  // If either is loading
  if (loadingFeedback || loadingUsers) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
      </div>
    );
  }

  const getUserName = (userId) => {
    if (!users) return 'Loading...';

    const user = users.find((u) => u.id === userId);
    return user?.fullName || 'Unknown User';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between animate-slide-down">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">
            User Feedback
          </h1>
          <p className="text-gray-600">
            Customer support and feedback messages
          </p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl shadow-lg">
          <MessageSquare className="animate-pulse-slow" size={20} />
          <span className="font-bold">{feedbackList.length}</span>
        </div>
      </div>

      {/* Feedback List */}
      <div className="space-y-4">
        {feedbackList.map((item, index) => (
          <div
            key={item.id}
            className="card-modern p-6 hover-lift stagger-item"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-start space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center text-blue-600 shadow-md">
                  <User size={26} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {getUserName(item.userId)}
                  </h3>
                  <div className="flex items-center text-xs text-gray-400 mt-1">
                    <Calendar size={12} className="mr-1" />
                    {item.timestamp?.toDate().toLocaleDateString() || 'N/A'}
                  </div>
                </div>
              </div>
            </div>

            <div className="pl-18">
              <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                <MessageSquare size={16} className="text-gray-400 mb-2" />
                <p className="text-gray-700 leading-relaxed">{item.feedback}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {feedbackList.length === 0 && (
        <div className="card-modern p-16 text-center animate-scale-in">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center">
            <MessageSquare size={40} className="text-blue-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-700 mb-2">
            No feedback yet
          </h3>
          <p className="text-gray-500">User feedback will appear here</p>
        </div>
      )}
    </div>
  );
}
