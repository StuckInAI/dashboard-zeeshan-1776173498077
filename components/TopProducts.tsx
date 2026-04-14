import { Package, TrendingUp } from 'lucide-react';

type Product = {
  name: string;
  sales: number;
  revenue: string;
  growth: string;
  positive: boolean;
  color: string;
};

const products: Product[] = [
  { name: 'Pro Plan', sales: 1240, revenue: '$31,200', growth: '+18%', positive: true, color: 'bg-blue-500' },
  { name: 'Enterprise', sales: 420, revenue: '$84,000', growth: '+12%', positive: true, color: 'bg-purple-500' },
  { name: 'Starter Kit', sales: 890, revenue: '$8,900', growth: '+5%', positive: true, color: 'bg-green-500' },
  { name: 'Add-ons', sales: 340, revenue: '$3,400', growth: '-2%', positive: false, color: 'bg-orange-500' },
  { name: 'Consulting', sales: 65, revenue: '$32,500', growth: '+9%', positive: true, color: 'bg-pink-500' },
];

export default function TopProducts() {
  const maxSales = Math.max(...products.map((p) => p.sales));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Top Products</h2>
          <p className="text-sm text-gray-500">By sales volume</p>
        </div>
        <div className="p-2 bg-blue-50 rounded-lg">
          <Package size={18} className="text-blue-500" />
        </div>
      </div>

      <div className="space-y-4">
        {products.map((product) => (
          <div key={product.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-gray-700">{product.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{product.sales} sales</span>
                <span
                  className={`text-xs font-medium flex items-center gap-0.5 ${
                    product.positive ? 'text-green-600' : 'text-red-500'
                  }`}
                >
                  <TrendingUp size={10} />
                  {product.growth}
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`${product.color} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${(product.sales / maxSales) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">{product.revenue} revenue</p>
          </div>
        ))}
      </div>
    </div>
  );
}
