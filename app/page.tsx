import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import StatCard from '@/components/StatCard';
import RevenueChart from '@/components/RevenueChart';
import TopProducts from '@/components/TopProducts';
import RecentOrders from '@/components/RecentOrders';
import ActivityFeed from '@/components/ActivityFeed';

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              title="Total Revenue"
              value="$84,254"
              change="+12.5%"
              positive={true}
              icon="dollar"
              color="blue"
            />
            <StatCard
              title="Total Orders"
              value="3,842"
              change="+8.2%"
              positive={true}
              icon="shopping"
              color="purple"
            />
            <StatCard
              title="Active Users"
              value="12,741"
              change="+3.1%"
              positive={true}
              icon="users"
              color="green"
            />
            <StatCard
              title="Churn Rate"
              value="2.4%"
              change="-0.5%"
              positive={false}
              icon="trending"
              color="red"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <RevenueChart />
            </div>
            <div>
              <TopProducts />
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RecentOrders />
            </div>
            <div>
              <ActivityFeed />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
