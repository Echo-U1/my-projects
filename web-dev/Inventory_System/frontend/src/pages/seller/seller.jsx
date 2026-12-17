import React, { useState } from 'react';
import { 
  FiSearch, 
  FiEdit2, 
  FiPlus,
  FiX,
  FiSave,
  FiTrash2,
  FiMail,
  FiPhone,
  FiUsers,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import PageLayout from '../components/pageLayout';

const Sellers = () => {
  // Mock data - will be replaced with API calls
  const [sellers, setSellers] = useState([
    { seller_code: 809123, seller_name: 'Ghost of Sparta', email: 'godofwar@gmail.com', contact_number: '+69696967123' },
    { seller_code: 809124, seller_name: 'Raven', email: 'raven@test.com', contact_number: '+63995445526' },
    { seller_code: 809125, seller_name: 'Kuja Kim', email: 'kujakim@example.com', contact_number: '+63991234567' },
    { seller_code: 809126, seller_name: 'Tony Stark', email: 'tony@stark.com', contact_number: '+63998877665' },
    { seller_code: 809127, seller_name: 'Bruce Wayne', email: 'bruce@wayne.com', contact_number: '+63991122334' },
    { seller_code: 809128, seller_name: 'Peter Parker', email: 'peter@parker.com', contact_number: '+63992233445' },
    { seller_code: 809129, seller_name: 'Clark Kent', email: 'clark@kent.com', contact_number: '+63993344556' },
    { seller_code: 809130, seller_name: 'Diana Prince', email: 'diana@prince.com', contact_number: '+63994455667' },
    { seller_code: 809131, seller_name: 'Barry Allen', email: 'barry@allen.com', contact_number: '+63995566778' },
    { seller_code: 809132, seller_name: 'Arthur Curry', email: 'arthur@curry.com', contact_number: '+63996677889' },
    { seller_code: 809133, seller_name: 'Victor Stone', email: 'victor@stone.com', contact_number: '+63997788990' },
    { seller_code: 809134, seller_name: 'Hal Jordan', email: 'hal@jordan.com', contact_number: '+63998899001' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSeller, setEditingSeller] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [formData, setFormData] = useState({
    seller_name: '',
    email: '',
    contact_number: ''
  });
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock user data - replace with actual user data from your auth system
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
  };

  // Filter sellers based on search term
  const filteredSellers = sellers.filter(seller =>
    seller.seller_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    seller.seller_code.toString().includes(searchTerm) ||
    seller.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalPages = Math.ceil(filteredSellers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSellers = filteredSellers.slice(startIndex, startIndex + itemsPerPage);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Open form for adding new seller
  const handleAddSeller = () => {
    setEditingSeller(null);
    setFormData({
      seller_name: '',
      email: '',
      contact_number: ''
    });
    setIsFormOpen(true);
  };

  // Open form for editing seller
  const handleEditSeller = (seller) => {
    setEditingSeller(seller);
    setFormData({
      seller_name: seller.seller_name,
      email: seller.email,
      contact_number: seller.contact_number
    });
    setIsFormOpen(true);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingSeller) {
      // Update existing seller
      setSellers(prev => prev.map(seller =>
        seller.seller_code === editingSeller.seller_code
          ? { ...seller, ...formData }
          : seller
      ));
    } else {
      // Add new seller
      const newSeller = {
        seller_code: Math.max(...sellers.map(s => s.seller_code)) + 1,
        ...formData
      };
      setSellers(prev => [...prev, newSeller]);
    }
    
    setIsFormOpen(false);
    setFormData({ seller_name: '', email: '', contact_number: '' });
    setCurrentPage(1); // Reset to first page after adding/editing
  };

  // Handle delete seller
  const handleDeleteSeller = (sellerCode) => {
    setSellers(prev => prev.filter(seller => seller.seller_code !== sellerCode));
    setShowDeleteConfirm(null);
    // Adjust current page if needed after deletion
    if (currentSellers.length === 1 && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Reset form
  const handleCancel = () => {
    setIsFormOpen(false);
    setFormData({ seller_name: '', email: '', contact_number: '' });
    setEditingSeller(null);
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const startPage = Math.max(1, currentPage - 2);
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  };

  return (
    <PageLayout user={user} cartItemsCount={0}>
      {/* Header Section - Mobile Optimized */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl pb-5 sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-700 to-orange-800">
              Seller Management
            </h1>
            <p className="text-amber-700 mt-1 sm:mt-2 text-sm sm:text-lg">
              Manage all your sellers and their contact information
            </p>
          </div>
          
          {/* Mobile-optimized Add Seller Button */}
          <button
            onClick={handleAddSeller}
            className="bg-linear-to-r from-amber-500 to-orange-600 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:from-amber-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl w-full sm:w-auto"
          >
            <FiPlus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">
              Add Seller
            </span>
          </button>
        </div>
      </div>

      {/* Search and Filter Bar*/}
      <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-4 sm:p-6 mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-center">
          <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" />
            </div>
            <input
              type="text"
              placeholder="Search sellers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 sm:pl-12 pr-3 py-2 sm:py-3 border border-amber-200 rounded-xl bg-amber-50 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
            />
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-2xl shadow-xl border border-amber-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-amber-50 to-orange-50 border-b border-amber-100">
                <th className="px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Seller Code
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Seller Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100">
              {currentSellers.length > 0 ? (
                currentSellers.map((seller) => (
                  <tr 
                    key={seller.seller_code}
                    className="hover:bg-amber-50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900 bg-amber-100 px-3 py-1 rounded-full">
                        #{seller.seller_code}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-linear-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                          {seller.seller_name.charAt(0)}
                        </div>
                        <div>
                          <span className="text-sm font-medium text-gray-900 block">
                            {seller.seller_name}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FiMail className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-600">
                          {seller.email}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FiPhone className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-600">{seller.contact_number}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditSeller(seller)}
                          className="p-2 text-amber-600 hover:text-amber-500 hover:bg-amber-100 rounded-lg transition-colors duration-200"
                          title="Edit Seller"
                        >
                          <FiEdit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(seller.seller_code)}
                          className="p-2 text-red-600 hover:text-red-500 hover:bg-red-100 rounded-lg transition-colors duration-200"
                          title="Delete Seller"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="text-amber-500">
                      <FiUsers className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p className="text-lg font-medium">No sellers found</p>
                      <p className="text-sm">Try adjusting your search terms</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4">
        {currentSellers.length > 0 ? (
          currentSellers.map((seller) => (
            <div 
              key={seller.seller_code}
              className="bg-white rounded-2xl shadow-lg border border-amber-100 p-4 hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-linear-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {seller.seller_name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm">{seller.seller_name}</h3>
                    <span className="text-xs text-amber-600 bg-amber-100 px-2 py-1 rounded-full">
                      #{seller.seller_code}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleEditSeller(seller)}
                    className="p-1 text-amber-600 hover:text-amber-500 hover:bg-amber-100 rounded-lg transition-colors duration-200"
                    title="Edit Seller"
                  >
                    <FiEdit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(seller.seller_code)}
                    className="p-1 text-red-600 hover:text-red-500 hover:bg-red-100 rounded-lg transition-colors duration-200"
                    title="Delete Seller"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <FiMail className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                  <span className="truncate">{seller.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FiPhone className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                  <span>{seller.contact_number}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-8 text-center">
            <div className="text-amber-500">
              <FiUsers className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-lg font-medium">No sellers found</p>
              <p className="text-sm">Try adjusting your search terms</p>
            </div>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredSellers.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg border border-amber-100 p-4 sm:p-6 mt-4 sm:mt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredSellers.length)} of {filteredSellers.length} sellers
            </div>
            
            <div className="flex items-center space-x-1">
              {/* Previous Button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  currentPage === 1 
                    ? 'text-gray-400 cursor-not-allowed' 
                    : 'text-gray-600 hover:bg-amber-50 hover:text-amber-600'
                }`}
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>

              {/* Page Numbers */}
              {getPageNumbers().map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-10 h-10 rounded-lg transition-all duration-200 font-medium ${
                    currentPage === page
                      ? 'bg-amber-500 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-amber-50 hover:text-amber-600'
                  }`}
                >
                  {page}
                </button>
              ))}

              {/* Next Button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  currentPage === totalPages 
                    ? 'text-gray-400 cursor-not-allowed' 
                    : 'text-gray-600 hover:bg-amber-50 hover:text-amber-600'
                }`}
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Seller Form Modal - Mobile Optimized */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto transform transition-all">
            <div className="p-4 sm:p-6 border-b border-amber-100 sticky top-0 bg-white">
              <div className="flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  {editingSeller ? 'Edit Seller' : 'Add New Seller'}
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
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seller Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="seller_name"
                    value={formData.seller_name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter seller name"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <FiUsers className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter email address"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <FiMail className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Number
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    name="contact_number"
                    value={formData.contact_number}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-sm sm:text-base"
                    placeholder="Enter contact number"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <FiPhone className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" />
                  </div>
                </div>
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
                  <span>{editingSeller ? 'Update' : 'Save'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal - Mobile Optimized */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
            <div className="p-4 sm:p-6 border-b border-red-100">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center space-x-2">
                <FiTrash2 className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                <span>Delete Seller</span>
              </h2>
            </div>

            <div className="p-4 sm:p-6">
              <p className="text-gray-600 mb-4 text-sm sm:text-base">
                Are you sure you want to delete this seller? This action cannot be undone and all seller data will be permanently removed.
              </p>
              <div className="flex space-x-2 sm:space-x-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-200 text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteSeller(showDeleteConfirm)}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-linear-to-r from-red-500 to-pink-600 text-white rounded-xl font-semibold hover:from-red-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 text-sm sm:text-base"
                >
                  Delete Seller
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default Sellers;