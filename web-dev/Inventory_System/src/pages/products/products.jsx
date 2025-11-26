import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiPackage, 
  FiSearch, 
  FiFilter, 
  FiEdit2, 
  FiEye,
  FiPlus,
  FiX,
  FiSave,
  FiHome,
  FiUsers,
  FiTruck,
  FiArchive,
  FiShoppingBag,
  FiCalendar,
  FiDollarSign,
  FiShoppingCart
} from 'react-icons/fi';
import './products.css';

const Products = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [viewingProduct, setViewingProduct] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showArchiveConfirm, setShowArchiveConfirm] = useState(null);
  const [showUnarchiveConfirm, setShowUnarchiveConfirm] = useState(null);

  // Mock data - will be replaced with API calls
  const [products, setProducts] = useState([
    { 
      product_code: 'XS215067', 
      product_name: 'Buldok Noodles', 
      category: 'Instant Pack', 
      retail_price: 74.00, 
      buying_price: 90.00, 
      stock: 45, 
      status: 'In Stock',
      expiry_date: '2025-10-05',
      description: 'Korean Spicy Noodles',
      is_archived: false
    },
    { 
      product_code: 'GT789012', 
      product_name: 'Green Tea', 
      category: 'Beverages', 
      retail_price: 120.00, 
      buying_price: 85.00, 
      stock: 8, 
      status: 'Low Stock',
      expiry_date: '2024-12-15',
      description: 'Premium Japanese Green Tea',
      is_archived: false
    },
    { 
      product_code: 'PF345678', 
      product_name: 'Picture Frame', 
      category: 'Home Decor', 
      retail_price: 250.00, 
      buying_price: 180.00, 
      stock: 15, 
      status: 'In Stock',
      expiry_date: null,
      description: 'Wooden Picture Frame 8x10',
      is_archived: false
    },
    { 
      product_code: 'C2130XC', 
      product_name: 'Expired Medicine', 
      category: 'Medicine', 
      retail_price: 45.00, 
      buying_price: 30.00, 
      stock: 0, 
      status: 'Out of Stock',
      expiry_date: '2023-05-20',
      description: 'Pain Relief Tablets',
      is_archived: true
    }
  ]);

  const [formData, setFormData] = useState({
    product_name: '',
    category: '',
    retail_price: '',
    buying_price: '',
    stock: '',
    expiry_date: '',
    description: ''
  });

  const categories = ['All', 'Instant Pack', 'Beverages', 'Medicine', 'Home Decor', 'Electronics', 'Clothing'];

  // Filter products based on active tab, search term, and category
  const filteredProducts = products.filter(product => {
    const matchesTab = activeTab === 'active' ? !product.is_archived : product.is_archived;
    const matchesSearch = product.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.product_code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    return matchesTab && matchesSearch && matchesCategory;
  });

  const activeProducts = products.filter(p => !p.is_archived);
  const archivedProducts = products.filter(p => p.is_archived);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Open form for adding new product
  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormData({
      product_name: '',
      category: '',
      retail_price: '',
      buying_price: '',
      stock: '',
      expiry_date: '',
      description: ''
    });
    setIsFormOpen(true);
  };

  // Open form for editing product
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      product_name: product.product_name,
      category: product.category,
      retail_price: product.retail_price,
      buying_price: product.buying_price,
      stock: product.stock,
      expiry_date: product.expiry_date || '',
      description: product.description
    });
    setIsFormOpen(true);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingProduct) {
      // Update existing product
      setProducts(prev => prev.map(product =>
        product.product_code === editingProduct.product_code
          ? { ...product, ...formData }
          : product
      ));
    } else {
      // Add new product
      const newProduct = {
        product_code: `PRD${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        ...formData,
        status: formData.stock > 10 ? 'In Stock' : formData.stock > 0 ? 'Low Stock' : 'Out of Stock',
        is_archived: false
      };
      setProducts(prev => [...prev, newProduct]);
    }
    
    setIsFormOpen(false);
    setFormData({
      product_name: '',
      category: '',
      retail_price: '',
      buying_price: '',
      stock: '',
      expiry_date: '',
      description: ''
    });
  };

  // Handle archive product
  const handleArchiveProduct = (productCode) => {
    setProducts(prev => prev.map(product =>
      product.product_code === productCode
        ? { ...product, is_archived: true }
        : product
    ));
    setShowArchiveConfirm(null);
    setSelectedProducts(prev => prev.filter(id => id !== productCode));
  };

  // Handle unarchive product
  const handleUnarchiveProduct = (productCode) => {
    setProducts(prev => prev.map(product =>
      product.product_code === productCode
        ? { ...product, is_archived: false }
        : product
    ));
    setShowUnarchiveConfirm(null);
    setSelectedProducts(prev => prev.filter(id => id !== productCode));
  };

  // Handle bulk archive
  const handleBulkArchive = () => {
    setProducts(prev => prev.map(product =>
      selectedProducts.includes(product.product_code)
        ? { ...product, is_archived: true }
        : product
    ));
    setSelectedProducts([]);
  };

  // Handle bulk unarchive
  const handleBulkUnarchive = () => {
    setProducts(prev => prev.map(product =>
      selectedProducts.includes(product.product_code)
        ? { ...product, is_archived: false }
        : product
    ));
    setSelectedProducts([]);
  };

  // Toggle product selection
  const toggleProductSelection = (productCode) => {
    setSelectedProducts(prev =>
      prev.includes(productCode)
        ? prev.filter(id => id !== productCode)
        : [...prev, productCode]
    );
  };

  // Select all products
  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.product_code));
    }
  };

  // Reset form
  const handleCancel = () => {
    setIsFormOpen(false);
    setViewingProduct(null);
    setFormData({
      product_name: '',
      category: '',
      retail_price: '',
      buying_price: '',
      stock: '',
      expiry_date: '',
      description: ''
    });
    setEditingProduct(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Stock': return 'text-green-600 bg-green-100';
      case 'Low Stock': return 'text-amber-600 bg-amber-100';
      case 'Out of Stock': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-red-50 p-4 sm:p-6 products-container">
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
            className="flex items-center space-x-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-lg font-semibold"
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
            className="flex items-center space-x-2 px-4 py-2 text-amber-700 hover:bg-amber-50 rounded-lg transition-colors duration-200"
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
            <h1 className="text-2xl pb-5 sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-700 to-orange-800">
              Product Management
            </h1>
            <p className="text-amber-700 mt-1 sm:mt-2 text-sm sm:text-lg">
              Manage your inventory and product listings
            </p>
          </div>
          
          {/* Add Product Button */}
          <button
            onClick={handleAddProduct}
            className="bg-linear-to-r from-amber-500 to-orange-600 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:from-amber-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl w-full sm:w-auto"
          >
            <FiPlus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">Add New Product</span>
          </button>
        </div>
      </div>

      

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-4 mb-6">
        <div className="flex space-x-4">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${
              activeTab === 'active'
                ? 'bg-amber-500 text-white'
                : 'text-amber-700 hover:bg-amber-50'
            }`}
          >
            Active Products ({activeProducts.length})
          </button>
          <button
            onClick={() => setActiveTab('archived')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${
              activeTab === 'archived'
                ? 'bg-amber-500 text-white'
                : 'text-amber-700 hover:bg-amber-50'
            }`}
          >
            Archived ({archivedProducts.length})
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
              placeholder="Search products by name or code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 sm:pl-12 pr-3 py-2 sm:py-3 border border-amber-200 rounded-xl bg-amber-50 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
            />
          </div>
          <div className="flex space-x-2 sm:space-x-3 w-full sm:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl bg-white text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base w-full sm:w-auto"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedProducts.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-amber-800 font-semibold">
              {selectedProducts.length} product(s) selected
            </p>
            <div className="flex space-x-2">
              {activeTab === 'active' ? (
                <button
                  onClick={handleBulkArchive}
                  className="px-4 py-2 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition-colors duration-200 flex items-center space-x-2"
                >
                  <FiArchive className="w-4 h-4" />
                  <span>Archive Selected</span>
                </button>
              ) : (
                <button
                  onClick={handleBulkUnarchive}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors duration-200 flex items-center space-x-2"
                >
                  <FiArchive className="w-4 h-4" />
                  <span>Unarchive Selected</span>
                </button>
              )}
              <button
                onClick={() => setSelectedProducts([])}
                className="px-4 py-2 border border-amber-300 text-amber-700 rounded-lg font-semibold hover:bg-amber-50 transition-colors duration-200"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-xl border border-amber-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-amber-50 to-orange-50 border-b border-amber-100">
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                  />
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Product Code
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Retail Price
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Stock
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
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr 
                    key={product.product_code}
                    className="hover:bg-amber-50 transition-colors duration-150"
                  >
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.product_code)}
                        onChange={() => toggleProductSelection(product.product_code)}
                        className="rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                      />
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-medium text-gray-900 bg-amber-100 px-2 sm:px-3 py-1 rounded-full">
                        {product.product_code}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-linear-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm mr-2 sm:mr-3">
                          <FiPackage className="w-3 h-3 sm:w-4 sm:h-4" />
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-gray-900 truncate max-w-[100px] sm:max-w-none">
                          {product.product_name}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm text-gray-600">{product.category}</span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-semibold text-green-600">
                        ₱{product.retail_price}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className="text-xs sm:text-sm text-gray-600">{product.stock}</span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(product.status)}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <button
                          onClick={() => setViewingProduct(product)}
                          className="p-1 sm:p-2 text-blue-600 hover:text-blue-500 hover:bg-blue-100 rounded-lg transition-colors duration-200"
                          title="View Details"
                        >
                          <FiEye className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="p-1 sm:p-2 text-amber-600 hover:text-amber-500 hover:bg-amber-100 rounded-lg transition-colors duration-200"
                          title="Edit Product"
                        >
                          <FiEdit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        {activeTab === 'active' ? (
                          <button
                            onClick={() => setShowArchiveConfirm(product.product_code)}
                            className="p-1 sm:p-2 text-amber-600 hover:text-amber-500 hover:bg-amber-100 rounded-lg transition-colors duration-200"
                            title="Archive Product"
                          >
                            <FiArchive className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => setShowUnarchiveConfirm(product.product_code)}
                            className="p-1 sm:p-2 text-green-600 hover:text-green-500 hover:bg-green-100 rounded-lg transition-colors duration-200"
                            title="Unarchive Product"
                          >
                            <FiArchive className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-8 sm:py-12 text-center">
                    <div className="text-amber-500">
                      <FiPackage className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 opacity-50" />
                      <p className="text-base sm:text-lg font-medium">No products found</p>
                      <p className="text-xs sm:text-sm">Try adjusting your search terms or filters</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all">
            <div className="p-4 sm:p-6 border-b border-amber-100 sticky top-0 bg-white">
              <div className="flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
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
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="product_name"
                    value={formData.product_name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter product name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                  >
                    <option value="">Select Category</option>
                    {categories.filter(cat => cat !== 'All').map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Retail Price *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₱</span>
                    <input
                      type="number"
                      name="retail_price"
                      value={formData.retail_price}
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
                    Buying Price *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₱</span>
                    <input
                      type="number"
                      name="buying_price"
                      value={formData.buying_price}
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
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter stock quantity"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    name="expiry_date"
                    value={formData.expiry_date}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                  />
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
                  placeholder="Enter product description"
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
                  <span>{editingProduct ? 'Update' : 'Save'} Product</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Product Details Modal */}
      {viewingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-4 sm:p-6 border-b border-amber-100">
              <div className="flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Product Details</h2>
                <button
                  onClick={() => setViewingProduct(null)}
                  className="p-1 sm:p-2 hover:bg-amber-100 rounded-lg transition-colors duration-200"
                >
                  <FiX className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-linear-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold">
                  <FiPackage className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{viewingProduct.product_name}</h3>
                  <p className="text-amber-600 font-medium">#{viewingProduct.product_code}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Category</p>
                  <p className="font-semibold">{viewingProduct.category}</p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(viewingProduct.status)}`}>
                    {viewingProduct.status}
                  </span>
                </div>
                <div>
                  <p className="text-gray-500">Retail Price</p>
                  <p className="font-semibold text-green-600">₱{viewingProduct.retail_price}</p>
                </div>
                <div>
                  <p className="text-gray-500">Buying Price</p>
                  <p className="font-semibold text-amber-600">₱{viewingProduct.buying_price}</p>
                </div>
                <div>
                  <p className="text-gray-500">Stock</p>
                  <p className="font-semibold">{viewingProduct.stock} units</p>
                </div>
                {viewingProduct.expiry_date && (
                  <div>
                    <p className="text-gray-500">Expiry Date</p>
                    <p className="font-semibold">{viewingProduct.expiry_date}</p>
                  </div>
                )}
              </div>

              {viewingProduct.description && (
                <div>
                  <p className="text-gray-500 mb-2">Description</p>
                  <p className="text-sm text-gray-700 bg-amber-50 p-3 rounded-lg">{viewingProduct.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Archive Confirmation Modal */}
      {showArchiveConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-4 sm:p-6 border-b border-amber-100">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center space-x-2">
                <FiArchive className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />
                <span>Archive Product</span>
              </h2>
            </div>

            <div className="p-4 sm:p-6">
              <p className="text-gray-600 mb-4 text-sm sm:text-base">
                Are you sure you want to archive this product? Archived products can be restored later.
              </p>
              <div className="flex space-x-2 sm:space-x-3">
                <button
                  onClick={() => setShowArchiveConfirm(null)}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-200 text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleArchiveProduct(showArchiveConfirm)}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-linear-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 text-sm sm:text-base"
                >
                  Archive
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Unarchive Confirmation Modal */}
      {showUnarchiveConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-4 sm:p-6 border-b border-green-100">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center space-x-2">
                <FiArchive className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
                <span>Unarchive Product</span>
              </h2>
            </div>

            <div className="p-4 sm:p-6">
              <p className="text-gray-600 mb-4 text-sm sm:text-base">
                Are you sure you want to unarchive this product? It will be moved back to active products.
              </p>
              <div className="flex space-x-2 sm:space-x-3">
                <button
                  onClick={() => setShowUnarchiveConfirm(null)}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-200 text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleUnarchiveProduct(showUnarchiveConfirm)}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-linear-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 text-sm sm:text-base"
                >
                  Unarchive
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;