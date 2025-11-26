import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiTruck, 
  FiSearch, 
  FiFilter, 
  FiEdit2, 
  FiEye,
  FiPlus,
  FiX,
  FiSave,
  FiTrash2,
  FiHome,
  FiUsers,
  FiPackage,
  FiUser,
  FiCalendar,
  FiDollarSign,
  FiBox
} from 'react-icons/fi';
import './package.css';

const Packages = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [viewingPackage, setViewingPackage] = useState(null);
  const [editingPackage, setEditingPackage] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  // Mock data - will be replaced with API calls
  const [packages, setPackages] = useState([
    { 
      package_code: 'HDSY802', 
      seller_code: 809123,
      seller_name: 'Ghost of Sparta',
      package_name: 'Red Shoes', 
      buyer_name: 'Tony Stark',
      description: 'Red Shoes for ladies',
      dropoff_date: '2025-11-23',
      price: 200.00,
      package_size: 'Small',
      status: 'Not Received'
    },
    { 
      package_code: 'WJ456789', 
      seller_code: 809124,
      seller_name: 'Raven',
      package_name: 'Winter Jacket', 
      buyer_name: 'Bruce Wayne',
      description: 'Heavy winter jacket size M',
      dropoff_date: '2025-12-01',
      price: 1500.00,
      package_size: 'Medium',
      status: 'Not Received'
    },
    { 
      package_code: 'SW123456', 
      seller_code: 809125,
      seller_name: 'Kuja Kim',
      package_name: 'Smart Watch', 
      buyer_name: 'Peter Parker',
      description: 'Latest smartwatch with health tracking',
      dropoff_date: '2025-10-15',
      price: 3500.00,
      package_size: 'Small',
      status: 'Received'
    },
    { 
      package_code: 'LP789012', 
      seller_code: 809126,
      seller_name: 'Tony Stark',
      package_name: 'Laptop', 
      buyer_name: 'Steve Rogers',
      description: 'Gaming laptop 16GB RAM',
      dropoff_date: '2025-09-30',
      price: 45000.00,
      package_size: 'Large',
      status: 'Received'
    }
  ]);

  const [formData, setFormData] = useState({
    seller_code: '',
    package_name: '',
    buyer_name: '',
    description: '',
    dropoff_date: '',
    price: '',
    package_size: 'Small',
    status: 'Not Received'
  });

  const statusOptions = ['All', 'Received', 'Not Received'];
  const sizeOptions = ['All', 'Small', 'Medium', 'Large'];

  // Filter packages based on search term, status, and size
  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.package_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.package_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.seller_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.buyer_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || pkg.status === selectedStatus;
    const matchesSize = selectedSize === 'all' || pkg.package_size === selectedSize;
    
    return matchesSearch && matchesStatus && matchesSize;
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Open form for adding new package
  const handleAddPackage = () => {
    setEditingPackage(null);
    setFormData({
      seller_code: '',
      package_name: '',
      buyer_name: '',
      description: '',
      dropoff_date: '',
      price: '',
      package_size: 'Small',
      status: 'Not Received'
    });
    setIsFormOpen(true);
  };

  // Open form for editing package
  const handleEditPackage = (pkg) => {
    setEditingPackage(pkg);
    setFormData({
      seller_code: pkg.seller_code,
      package_name: pkg.package_name,
      buyer_name: pkg.buyer_name,
      description: pkg.description,
      dropoff_date: pkg.dropoff_date,
      price: pkg.price,
      package_size: pkg.package_size,
      status: pkg.status
    });
    setIsFormOpen(true);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingPackage) {
      // Update existing package
      setPackages(prev => prev.map(pkg =>
        pkg.package_code === editingPackage.package_code
          ? { 
              ...pkg, 
              ...formData,
              seller_name: getSellerName(formData.seller_code) // Update seller name if code changes
            }
          : pkg
      ));
    } else {
      // Add new package
      const newPackage = {
        package_code: `PKG${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        ...formData,
        seller_name: getSellerName(formData.seller_code)
      };
      setPackages(prev => [...prev, newPackage]);
    }
    
    setIsFormOpen(false);
    setFormData({
      seller_code: '',
      package_name: '',
      buyer_name: '',
      description: '',
      dropoff_date: '',
      price: '',
      package_size: 'Small',
      status: 'Not Received'
    });
  };

  // Helper function to get seller name from code (mock implementation)
  const getSellerName = (sellerCode) => {
    const sellers = {
      809123: 'Ghost of Sparta',
      809124: 'Raven',
      809125: 'Kuja Kim',
      809126: 'Tony Stark'
    };
    return sellers[sellerCode] || 'Unknown Seller';
  };

  // Handle delete package
  const handleDeletePackage = (packageCode) => {
    setPackages(prev => prev.filter(pkg => pkg.package_code !== packageCode));
    setShowDeleteConfirm(null);
  };

  // Reset form
  const handleCancel = () => {
    setIsFormOpen(false);
    setViewingPackage(null);
    setFormData({
      seller_code: '',
      package_name: '',
      buyer_name: '',
      description: '',
      dropoff_date: '',
      price: '',
      package_size: 'Small',
      status: 'Not Received'
    });
    setEditingPackage(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Received': return 'text-green-600 bg-green-100 border-green-200';
      case 'Not Received': return 'text-amber-600 bg-amber-100 border-amber-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getSizeColor = (size) => {
    switch (size) {
      case 'Small': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'Medium': return 'text-purple-600 bg-purple-100 border-purple-200';
      case 'Large': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-red-50 p-4 sm:p-6 packages-container">
      {/* Navigation Bar */}
      <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-4 mb-6">
        <div className="flex flex-wrap gap-2 sm:gap-4 justify-center sm:justify-start">
          <Link
            to="/home"
            className="flex items-center space-x-2 px-4 py-2 text-amber-700 hover:bg-amber-50 rounded-lg transition-colors duration-200"
          >
            <FiHome className="w-4 h-4" />
            <span>Dashboard</span>
          </Link>
          <Link
            to="/products"
            className="flex items-center space-x-2 px-4 py-2 text-amber-700 hover:bg-amber-50 rounded-lg transition-colors duration-200"
          >
            <FiPackage className="w-4 h-4" />
            <span>Products</span>
          </Link>
          <Link
            to="/sellers"
            className="flex items-center space-x-2 px-4 py-2 text-amber-700 hover:bg-amber-50 rounded-lg transition-colors duration-200"
          >
            <FiUsers className="w-4 h-4" />
            <span>Sellers</span>
          </Link>
          <Link
            to="/packages"
            className="flex items-center space-x-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-lg font-semibold"
          >
            <FiTruck className="w-4 h-4" />
            <span>Packages</span>
          </Link>
        </div>
      </div>
      {/* Header Section */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r pb-5 from-amber-700 to-orange-800">
              Package Management
            </h1>
            <p className="text-amber-700 mt-1 sm:mt-2 text-sm sm:text-lg">
              Manage package drop-offs and tracking
            </p>
          </div>
          
          {/* Add Package Button */}
          <button
            onClick={handleAddPackage}
            className="bg-linear-to-r from-amber-500 to-orange-600 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:from-amber-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl w-full sm:w-auto"
          >
            <FiPlus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">Add New Package</span>
          </button>
        </div>
      </div>

      

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-4 sm:p-6 mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-center">
          <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" />
            </div>
            <input
              type="text"
              placeholder="Search packages by ID, seller, or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 sm:pl-12 pr-3 py-2 sm:py-3 border border-amber-200 rounded-xl bg-amber-50 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
            />
          </div>
          <div className="flex space-x-2 sm:space-x-3 w-full sm:w-auto">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl bg-white text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base w-full sm:w-auto"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl bg-white text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base w-full sm:w-auto"
            >
              {sizeOptions.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Packages Table */}
      <div className="bg-white rounded-2xl shadow-xl border border-amber-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-amber-50 to-orange-50 border-b border-amber-100">
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Package Code
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Seller
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Package Name
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Buyer
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Drop-off Date
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100">
              {filteredPackages.length > 0 ? (
                filteredPackages.map((pkg) => (
                  <tr 
                    key={pkg.package_code}
                    className="hover:bg-amber-50 transition-colors duration-150"
                  >
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-medium text-gray-900 bg-amber-100 px-2 sm:px-3 py-1 rounded-full">
                        {pkg.package_code}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-linear-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm mr-2 sm:mr-3">
                          <FiUser className="w-3 h-3 sm:w-4 sm:h-4" />
                        </div>
                        <div>
                          <span className="text-xs sm:text-sm font-medium text-gray-900 block">
                            {pkg.seller_name}
                          </span>
                          <span className="text-xs text-gray-500">
                            #{pkg.seller_code}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-medium text-gray-900">
                        {pkg.package_name}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm text-gray-600">{pkg.buyer_name}</span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm text-gray-600">
                        {formatDate(pkg.dropoff_date)}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-semibold text-green-600">
                        ₱{pkg.price.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${getSizeColor(pkg.package_size)}`}>
                        {pkg.package_size}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${getStatusColor(pkg.status)}`}>
                        {pkg.status}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <button
                          onClick={() => setViewingPackage(pkg)}
                          className="p-1 sm:p-2 text-blue-600 hover:text-blue-500 hover:bg-blue-100 rounded-lg transition-colors duration-200"
                          title="View Details"
                        >
                          <FiEye className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => handleEditPackage(pkg)}
                          className="p-1 sm:p-2 text-amber-600 hover:text-amber-500 hover:bg-amber-100 rounded-lg transition-colors duration-200"
                          title="Edit Package"
                        >
                          <FiEdit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(pkg.package_code)}
                          className="p-1 sm:p-2 text-red-600 hover:text-red-500 hover:bg-red-100 rounded-lg transition-colors duration-200"
                          title="Delete Package"
                        >
                          <FiTrash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="px-6 py-8 sm:py-12 text-center">
                    <div className="text-amber-500">
                      <FiTruck className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 opacity-50" />
                      <p className="text-base sm:text-lg font-medium">No packages found</p>
                      <p className="text-xs sm:text-sm">Try adjusting your search terms or filters</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Package Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all">
            <div className="p-4 sm:p-6 border-b border-amber-100 sticky top-0 bg-white">
              <div className="flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  {editingPackage ? 'Edit Package' : 'Add New Package'}
                </h2>
                <button
                  onClick={handleCancel}
                  className="p-1 sm:p-2 hover:bg-amber-100 rounded-lg transition-colors duration-200"
                >
                  <FiX className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Seller Code *
                  </label>
                  <input
                    type="number"
                    name="seller_code"
                    value={formData.seller_code}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter seller code"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Package Name *
                  </label>
                  <input
                    type="text"
                    name="package_name"
                    value={formData.package_name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter package name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Buyer Name *
                  </label>
                  <input
                    type="text"
                    name="buyer_name"
                    value={formData.buyer_name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter buyer name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₱</span>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-8 pr-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Drop-off Date *
                  </label>
                  <input
                    type="date"
                    name="dropoff_date"
                    value={formData.dropoff_date}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Package Size *
                  </label>
                  <select
                    name="package_size"
                    value={formData.package_size}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                  >
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                  >
                    <option value="Not Received">Not Received</option>
                    <option value="Received">Received</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base resize-none"
                  placeholder="Enter package description"
                />
              </div>

              <div className="flex space-x-2 sm:space-x-3 pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-amber-300 text-amber-700 rounded-xl font-semibold hover:bg-amber-50 transition-colors duration-200 text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-linear-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 text-sm sm:text-base"
                >
                  <FiSave className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{editingPackage ? 'Update' : 'Save'} Package</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Package Details Modal */}
      {viewingPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-4 sm:p-6 border-b border-amber-100">
              <div className="flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Package Details</h2>
                <button
                  onClick={() => setViewingPackage(null)}
                  className="p-1 sm:p-2 hover:bg-amber-100 rounded-lg transition-colors duration-200"
                >
                  <FiX className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-linear-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold">
                  <FiTruck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{viewingPackage.package_name}</h3>
                  <p className="text-amber-600 font-medium">#{viewingPackage.package_code}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Seller</p>
                  <p className="font-semibold">{viewingPackage.seller_name}</p>
                  <p className="text-xs text-gray-500">#{viewingPackage.seller_code}</p>
                </div>
                <div>
                  <p className="text-gray-500">Buyer</p>
                  <p className="font-semibold">{viewingPackage.buyer_name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Drop-off Date</p>
                  <p className="font-semibold">{formatDate(viewingPackage.dropoff_date)}</p>
                </div>
                <div>
                  <p className="text-gray-500">Price</p>
                  <p className="font-semibold text-green-600">₱{viewingPackage.price.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Package Size</p>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${getSizeColor(viewingPackage.package_size)}`}>
                    {viewingPackage.package_size}
                  </span>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${getStatusColor(viewingPackage.status)}`}>
                    {viewingPackage.status}
                  </span>
                </div>
              </div>

              {viewingPackage.description && (
                <div>
                  <p className="text-gray-500 mb-2">Description</p>
                  <p className="text-sm text-gray-700 bg-amber-50 p-3 rounded-lg">{viewingPackage.description}</p>
                </div>
              )}

              {/* QR Code Placeholder */}
              <div className="border-2 border-dashed border-amber-200 rounded-xl p-4 text-center">
                <FiBox className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <p className="text-sm text-amber-600">QR Code Display Area</p>
                <p className="text-xs text-amber-500 mt-1">Package Code: {viewingPackage.package_code}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-4 sm:p-6 border-b border-red-100">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center space-x-2">
                <FiTrash2 className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                <span>Delete Package</span>
              </h2>
            </div>

            <div className="p-4 sm:p-6">
              <p className="text-gray-600 mb-4 text-sm sm:text-base">
                Are you sure you want to delete this package? This action cannot be undone and all package data will be permanently removed.
              </p>
              <div className="flex space-x-2 sm:space-x-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-200 text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeletePackage(showDeleteConfirm)}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-linear-to-r from-red-500 to-pink-600 text-white rounded-xl font-semibold hover:from-red-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 text-sm sm:text-base"
                >
                  Delete Package
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Packages;