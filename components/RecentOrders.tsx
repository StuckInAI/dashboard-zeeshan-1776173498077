import { Eye, MoreHorizontal } from 'lucide-react';

type Order = {
  id: string;
  customer: string;
  product: string;
  date: string;
  amount: string;
  status: 'completed' | 'pending' | 'processing' | 'cancelled';
  avatar: string;
};

const orders: Order[] = [
  {
    id: '#ORD-001',
    customer: 'Alice Johnson',
    product: 'Pro Plan',
    date: 'Jul 15, 2024',
    amount: '$299',
    status: 'completed',
    avatar: 'AJ',
  },
  {
    id: '#ORD-002',
    customer: 'Bob Martinez',
    product: 'Enterprise',
    date: 'Jul 14, 2024',
    amount: '$1,499',
    status: 'processing',
    avatar: 'BM',
  },
  {
    id: '#ORD-003',
    customer: 'Carol White',
    product: 'Starter Kit',
    date: 'Jul 14, 2024',
    amount: '$49',
    status: 'pending',
    avatar: 'CW',
  },
  {
    id: '#ORD-004',
    customer: 'David Lee',
    product: 'Consulting',
    date: 'Jul 13, 2024',
    amount: '$799',
    status: 'completed',
    avatar: 'DL',
  },
  {
    id: '#ORD-005',
    customer: 'Eva Brown',
    product: 'Add-ons',
    date: 'Jul 12, 2024',
    amount: '$39',
    status: 'cancelled',
    avatar: 'EB',
  },
];

const statusStyles = {
  completed: 'bg-green-100 text-green-700',
  processing: 'bg-blue-100 text-blue-700',
  pending: 'bg-yellow-100 text-yellow-700',
  cancelled: 'bg-red-100 text-red-700',
};

const avatarColors = [
  'from-blue-400 to-cyan-400',
  'from-purple-400 to-pink-400',
  'from-green-400 to-teal-400',
  'from-orange-400 to-red-400',
  'from-indigo-400 to-purple-400',
];

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
          <p className="text-sm text-gray-500">Latest 5 transactions</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3">Order</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3">Customer</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3 hidden md:table-cell">Product</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3 hidden lg:table-cell">Date</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3">Amount</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3">Status</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pb-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {orders.map((order, idx) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-3.5 pr-4">
                  <span className="text-sm font-mono text-gray-600">{order.id}</span>
                </td>
                <td className="py-3.5 pr-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center flex-shrink-0`}
                    >
                      <span className="text-white text-xs font-bold">{order.avatar}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-700 whitespace-nowrap">{order.customer}</span>
                  </div>
                </td>
                <td className="py-3.5 pr-4 hidden md:table-cell">
                  <span className="text-sm text-gray-600">{order.product}</span>
                </td>
                <td className="py-3.5 pr-4 hidden lg:table-cell">
                  <span className="text-sm text-gray-500">{order.date}</span>
                </td>
                <td className="py-3.5 pr-4">
                  <span className="text-sm font-semibold text-gray-800">{order.amount}</span>
                </td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[order.status]}`}
                  >
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </td>
                <td className="py-3.5">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-md hover:bg-gray-100 transition-colors">
                      <Eye size={14} className="text-gray-400" />
                    </button>
                    <button className="p-1.5 rounded-md hover:bg-gray-100 transition-colors">
                      <MoreHorizontal size={14} className="text-gray-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
