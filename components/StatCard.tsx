import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Activity } from 'lucide-react';

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: 'dollar' | 'shopping' | 'users' | 'trending';
  color: 'blue' | 'purple' | 'green' | 'red';
};

const iconMap = {
  dollar: DollarSign,
  shopping: ShoppingBag,
  users: Users,
  trending: Activity,
};

const colorMap = {
  blue: {
    bg: 'bg-blue-50',
    icon: 'bg-blue-500',
    text: 'text-blue-600',
  },
  purple: {
    bg: 'bg-purple-50',
    icon: 'bg-purple-500',
    text: 'text-purple-600',
  },
  green: {
    bg: 'bg-green-50',
    icon: 'bg-green-500',
    text: 'text-green-600',
  },
  red: {
    bg: 'bg-red-50',
    icon: 'bg-red-500',
    text: 'text-red-600',
  },
};

export default function StatCard({ title, value, change, positive, icon, color }: StatCardProps) {
  const IconComponent = iconMap[icon];
  const colors = colorMap[color];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`${colors.icon} p-3 rounded-lg`}>
          <IconComponent size={20} className="text-white" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1">
        {positive ? (
          <TrendingUp size={14} className="text-green-500" />
        ) : (
          <TrendingDown size={14} className="text-red-500" />
        )}
        <span className={`text-sm font-medium ${positive ? 'text-green-600' : 'text-red-600'}`}>
          {change}
        </span>
        <span className="text-sm text-gray-400 ml-1">vs last month</span>
      </div>
    </div>
  );
}
