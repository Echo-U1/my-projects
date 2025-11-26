import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiPackage, 
  FiAlertTriangle, 
  FiTruck, 
  FiDollarSign,
  FiFilter,
  FiPlus,
  FiUsers,
  FiBarChart2,
  FiEye,
  FiCalendar,
  FiTrendingUp,
  FiBell,
  FiShoppingBag
} from 'react-icons/fi';
import { 
  HiOutlineExclamationCircle,
  HiOutlineShoppingBag,
  HiOutlineCube
} from 'react-icons/hi';
import './homepage.css';

const Home = () => {
  // Mock data - will be replaced with actual API calls
  const [dashboardData] = useState({
    totalProducts: 245,
    lowStockItems: 12,
    pendingPackages: 8,
    todaysSales: 5240,
    expiringSoon: 5,
    totalCategories: 15
  });

  const [recentActivities] = useState([
    { id: 1, action: 'Product Updated', item: 'Buldok Noodles', user: 'Admin', time: '2 hours ago', icon: <HiOutlineCube className="text-blue-500" /> },
    { id: 2, action: 'Package Received', item: 'Red Shoes', user: 'Admin', time: '4 hours ago', icon: <FiTruck className="text-green-500" /> },
    { id: 3, action: 'New Product Added', item: 'Green Tea', user: 'Admin', time: '1 day ago', icon: <FiPlus className="text-amber-500" /> },
    { id: 4, action: 'Low Stock Alert', item: 'Picture Frame', user: 'System', time: '1 day ago', icon: <FiAlertTriangle className="text-red-500" /> }
  ]);

  const [systemAlerts] = useState([
    { id: 1, type: 'low-stock', message: 'Products are running low on stock', count: 5, icon: <FiAlertTriangle /> },
    { id: 2, type: 'expiry', message: 'Products expiring in 30 days', count: 3, icon: <FiCalendar /> }
  ]);

  // Stat Card Component
  const StatCard = ({ title, value, icon, trend, color, alert = false }) => {
    const colorClasses = {
      blue: 'from-blue-500 to-cyan-500',
      red: 'from-red-500 to-pink-500',
      amber: 'from-amber-500 to-orange-500',
      green: 'from-green-500 to-emerald-500'
    };

    const trendColors = {
      blue: 'text-blue-500',
      red: 'text-red-500',
      amber: 'text-amber-500',
      green: 'text-green-500'
    };

    return (
      <div className={`bg-white rounded-2xl shadow-lg border border-amber-100 p-6 transform hover:scale-105 transition-all duration-200 stat-card ${
        alert ? 'ring-2 ring-red-200' : ''
      }`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-600 text-sm font-medium">{title}</p>
            <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
            <p className={`text-sm mt-2 font-medium ${trendColors[color]}`}>
              {trend}
            </p>
          </div>
          <div className={`p-3 rounded-xl bg-linear-to-br ${colorClasses[color]} text-white shadow-md`}>
            {icon}
          </div>
        </div>
      </div>
    );
  };

  // Expiry Filter Component
  const ExpiryFilter = () => {
    return (
      <div className="relative">
        <div className="flex items-center space-x-2 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2 pr-8 text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 cursor-pointer hover:bg-amber-100 transition-colors">
          <FiFilter className="w-4 h-4" />
          <select className="appearance-none bg-transparent border-none focus:outline-none cursor-pointer">
            <option>All Expiry Dates</option>
            <option>Expiring in 7 days</option>
            <option>Expiring in 30 days</option>
            <option>Expired</option>
          </select>
        </div>
      </div>
    );
  };

  // Activity Item Component
  const ActivityItem = ({ activity }) => {
    return (
      <div className="flex items-start space-x-4 p-3 rounded-lg hover:bg-amber-50 transition-colors duration-200 group">
        <div className="shrink-0 mt-1">
          {activity.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-gray-800 font-medium truncate">{activity.action}</p>
          <p className="text-gray-600 text-sm truncate">{activity.item}</p>
          <p className="text-gray-500 text-xs mt-1">
            By {activity.user} • {activity.time}
          </p>
        </div>
      </div>
    );
  };

  // Quick Action Button Component
  const QuickActionButton = ({ icon, label, color, onClick }) => {
    const colorClasses = {
      amber: 'bg-amber-500 hover:bg-amber-600 border-amber-400',
      orange: 'bg-orange-500 hover:bg-orange-600 border-orange-400',
      red: 'bg-red-500 hover:bg-red-600 border-red-400',
      green: 'bg-green-500 hover:bg-green-600 border-green-400'
    };

    return (
      <button
        onClick={onClick}
        className={`${colorClasses[color]} text-white rounded-xl p-4 flex flex-col items-center justify-center space-y-2 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg border`}
      >
        <div className="p-2 bg-white/20 rounded-lg">
          {icon}
        </div>
        <span className="text-sm font-medium text-center">{label}</span>
      </button>
    );
  };

  // Alert Item Component
  const AlertItem = ({ alert }) => {
    return (
      <div className="flex items-center space-x-4 p-4 rounded-lg bg-red-50 border border-red-200 hover:bg-red-100 transition-colors">
        <div className="shrink-0 p-2 bg-red-100 rounded-lg text-red-600">
          {alert.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-red-800 font-medium truncate">{alert.message}</p>
          <p className="text-red-600 text-sm">Items affected: {alert.count}</p>
        </div>
        <button className="shrink-0 text-red-600 hover:text-red-500 font-semibold text-sm p-2 hover:bg-red-200 rounded-lg transition-colors">
          <FiEye className="w-4 h-4" />
        </button>
      </div>
    );
  };

  // Recent Items Section Component
  const RecentItemsSection = ({ type, icon, title }) => {
    const productItems = [
      { id: 1, name: 'Buldok Noodles', code: 'XS215067', stock: 45, status: 'In Stock' },
      { id: 2, name: 'Green Tea', code: 'GT789012', stock: 8, status: 'Low Stock' },
      { id: 3, name: 'Picture Frame', code: 'PF345678', stock: 15, status: 'In Stock' }
    ];

    const packageItems = [
      { id: 1, name: 'Red Shoes', code: 'HDSY802', status: 'Received', seller: 'Ghost' },
      { id: 2, name: 'Winter Jacket', code: 'WJ456789', status: 'Pending', seller: 'Kuja' },
      { id: 3, name: 'Smart Watch', code: 'SW123456', status: 'Received', seller: 'Raven' }
    ];

    const items = type === 'products' ? productItems : packageItems;

    return (
      <div className="bg-white rounded-2xl shadow-xl border border-amber-100 p-6">
        <div className="flex items-center space-x-3 mb-6">
          {icon}
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        </div>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-amber-50 transition-colors duration-200 group">
              <div className="flex items-center space-x-4 flex-1 min-w-0">
                <div className={`p-2 rounded-lg ${
                  type === 'products' 
                    ? item.status === 'Low Stock' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                    : item.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'
                }`}>
                  {type === 'products' ? <HiOutlineCube className="w-4 h-4" /> : <FiPackage className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 truncate">{item.name}</p>
                  <p className="text-sm text-gray-600">Code: {item.code}</p>
                  {type === 'products' ? (
                    <p className={`text-xs mt-1 font-medium ${
                      item.status === 'Low Stock' ? 'text-red-500' : 'text-green-500'
                    }`}>
                      Stock: {item.stock} • {item.status}
                    </p>
                  ) : (
                    <p className={`text-xs mt-1 font-medium ${
                      item.status === 'Pending' ? 'text-amber-500' : 'text-green-500'
                    }`}>
                      Status: {item.status} • Seller: {item.seller}
                    </p>
                  )}
                </div>
              </div>
              <button className="shrink-0 text-amber-600 hover:text-amber-500 font-semibold text-sm p-2 hover:bg-amber-100 rounded-lg transition-colors group-hover:translate-x-1">
                <FiEye className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 text-amber-600 hover:text-amber-500 font-semibold text-sm py-2 flex items-center justify-center group">
          View All {type === 'products' ? 'Products' : 'Packages'}
          <FiEye className="ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    );
  };

  return (
    
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-red-50 p-6 home-container ">
      {/* Header Section */}
      <header className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-700 to-orange-800 pb-5">
              Inventory Management Sstem
            </h1>
            <p className="text-amber-700 mt-2 text-lg">
              Welcome back! Here's what's happening with your inventory today.
            </p>
          </div>
          <div className="text-right">
            <p className="text-amber-600 font-semibold">{new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <StatCard 
            title="Total Products" 
            value={dashboardData.totalProducts} 
            icon={<FiPackage className="w-6 h-6" />}
            trend="+12%"
            color="blue"
          />
          <StatCard 
            title="Low Stock Items" 
            value={dashboardData.lowStockItems} 
            icon={<FiAlertTriangle className="w-6 h-6" />}
            trend="Attention"
            color="red"
            alert
          />
          <StatCard 
            title="Pending Packages" 
            value={dashboardData.pendingPackages} 
            icon={<FiTruck className="w-6 h-6" />}
            trend="-2"
            color="amber"
          />
          <StatCard 
            title="Today's Sales" 
            value={`₱${dashboardData.todaysSales.toLocaleString()}`} 
            icon={<FiDollarSign className="w-6 h-6" />}
            trend="+8%"
            color="green"
          />
        </div>
      </header>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        <div className="xl:col-span-2 space-y-8">
        
          <div className="bg-white rounded-2xl shadow-xl border border-amber-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-3">
                <HiOutlineCube className="w-6 h-6 text-amber-600" />
                <h2 className="text-2xl font-bold text-gray-800">Product Stock Levels</h2>
              </div>
              <ExpiryFilter />
            </div>
            <div className="h-64 bg-linear-to-br from-amber-50 to-orange-100 rounded-lg flex items-center justify-center border-2 border-dashed border-amber-200">
              <div className="text-center">
                <FiBarChart2 className="w-12 h-12 text-amber-400 mx-auto mb-3" />
                <p className="text-amber-600 text-lg font-medium">Stock Chart Visualization</p>
                <p className="text-amber-500 text-sm">Chart will be implemented here</p>
              </div>
            </div>
          </div>

          {/* Sales Overview Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-amber-100 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <FiTrendingUp className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-800">Sales Overview</h2>
            </div>
            <div className="h-48 bg-linear-to-br from-green-50 to-emerald-100 rounded-lg flex items-center justify-center border-2 border-dashed border-green-200">
              <div className="text-center">
                <FiDollarSign className="w-10 h-10 text-green-400 mx-auto mb-2" />
                <p className="text-green-600 text-lg font-medium">Sales Chart</p>
                <p className="text-green-500 text-sm">Revenue visualization</p>
              </div>
            </div>
          </div>
        </div>


        {/* Activity & Quick Actions */}

        <div className="space-y-8">
          {/* Recent Activity Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-amber-100 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <FiBell className="w-6 h-6 text-amber-600" />
              <h2 className="text-2xl font-bold text-gray-800">Recent Activity</h2>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto activity-feed">
              {recentActivities.map(activity => (
                <ActivityItem key={activity.id} activity={activity} />
              ))}
            </div>
            <button className="w-full mt-4 text-amber-600 hover:text-amber-500 font-semibold text-sm py-2 flex items-center justify-center group">
              View All Activity
              <FiEye className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-amber-100 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <HiOutlineShoppingBag className="w-6 h-6 text-amber-600" />
              <h2 className="text-2xl font-bold text-gray-800">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <QuickActionButton 
                icon={<FiPlus className="w-5 h-5" />}
                label="Add Product" 
                color="amber" 
                onClick={() => console.log('Add Product')}
              />
              <QuickActionButton 
                icon={<FiPackage className="w-5 h-5" />}
                label="Add Package" 
                color="orange" 
                onClick={() => console.log('Add Package')}
              />
              <QuickActionButton 
                icon={<FiUsers className="w-5 h-5" />}
                label="Add Seller" 
                color="red" 
                onClick={() => console.log('Add Seller')}
              />
              <QuickActionButton 
                icon={<FiBarChart2 className="w-5 h-5" />}
                label="View Reports" 
                color="green" 
                onClick={() => console.log('View Reports')}
              />
            </div>
          </div>

          {/* System Alerts Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-amber-100 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <HiOutlineExclamationCircle className="w-6 h-6 text-red-600" />
              <h2 className="text-2xl font-bold text-gray-800">System Alerts</h2>
            </div>
            <div className="space-y-4">
              {systemAlerts.map(alert => (
                <AlertItem key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <RecentItemsSection 
          type="products" 
          icon={<HiOutlineCube className="w-6 h-6" />}
          title="Recent Products"
        />
        <RecentItemsSection 
          type="packages" 
          icon={<FiTruck className="w-6 h-6" />}
          title="Recent Packages"
        />
      </div>
    </div>
  );
};

export default Home;