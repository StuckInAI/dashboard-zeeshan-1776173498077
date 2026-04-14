import { CheckCircle, ShoppingCart, UserPlus, AlertCircle, Star } from 'lucide-react';

type Activity = {
  id: number;
  type: 'order' | 'user' | 'alert' | 'review' | 'success';
  message: string;
  time: string;
  detail?: string;
};

const activities: Activity[] = [
  {
    id: 1,
    type: 'order',
    message: 'New order received',
    detail: '#ORD-006 from Sarah K.',
    time: '2 min ago',
  },
  {
    id: 2,
    type: 'user',
    message: 'New user registered',
    detail: 'mark.wilson@email.com',
    time: '15 min ago',
  },
  {
    id: 3,
    type: 'success',
    message: 'Payment successful',
    detail: '$1,499 from Bob M.',
    time: '1 hr ago',
  },
  {
    id: 4,
    type: 'review',
    message: 'New 5-star review',
    detail: 'Pro Plan — excellent!',
    time: '2 hr ago',
  },
  {
    id: 5,
    type: 'alert',
    message: 'Server usage high',
    detail: 'CPU at 85% capacity',
    time: '3 hr ago',
  },
  {
    id: 6,
    type: 'order',
    message: 'Order completed',
    detail: '#ORD-004 delivered',
    time: '5 hr ago',
  },
  {
    id: 7,
    type: 'user',
    message: 'User upgraded plan',
    detail: 'Starter → Pro Plan',
    time: '6 hr ago',
  },
];

const iconConfig = {
  order: { icon: ShoppingCart, bg: 'bg-blue-100', color: 'text-blue-600' },
  user: { icon: UserPlus, bg: 'bg-purple-100', color: 'text-purple-600' },
  success: { icon: CheckCircle, bg: 'bg-green-100', color: 'text-green-600' },
  review: { icon: Star, bg: 'bg-yellow-100', color: 'text-yellow-600' },
  alert: { icon: AlertCircle, bg: 'bg-red-100', color: 'text-red-600' },
};

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Activity Feed</h2>
          <p className="text-sm text-gray-500">Real-time updates</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, idx) => {
          const config = iconConfig[activity.type];
          const IconComponent = config.icon;
          return (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={`${config.bg} p-2 rounded-lg flex-shrink-0 mt-0.5`}>
                <IconComponent size={14} className={config.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700">{activity.message}</p>
                {activity.detail && (
                  <p className="text-xs text-gray-500 truncate">{activity.detail}</p>
                )}
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap flex-shrink-0">{activity.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
