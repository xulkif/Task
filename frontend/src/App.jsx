import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, ArrowUpCircle, ArrowDownCircle, ChevronLeft, ChevronRight } from 'lucide-react';

// The base URL for your backend server.
const BACKEND_URL = 'http://localhost:5000';

// Main component for the transaction dashboard
const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [accountName, setAccountName] = useState('');
  const [currentUser, setCurrentUser] = useState(''); // Store the server's default user
  const [totalPages, setTotalPages] = useState(1);

  // --- Data Fetching Logic ---
  useEffect(() => {
    const fetchTransactions = async () => {
      // Fetch data automatically using server's default user (YAYA_CURRENT_USER)
      // or use the provided account name if specified

      setLoading(true);
      setError(null);

      try {
        let response;
        if (searchQuery) {
          // If a search query is present, use the backend's POST search endpoint.
          const searchData = {
            search: searchQuery,
            page: currentPage,
            account_name: accountName,
          };
          response = await axios.post(`${BACKEND_URL}/api/transactions/search`, searchData);
        } else {
          // If no search query, use the backend's GET find-by-user endpoint.
          // Note: This endpoint is assumed to not support pagination based on the backend code.
          // If accountName is empty, the server will use YAYA_CURRENT_USER as default
          const params = accountName ? { account_name: accountName } : {};
          response = await axios.get(`${BACKEND_URL}/api/transactions/find-by-user`, {
            params
          });
        }
        
        // The backend's find-by-user endpoint returns a simple array.
        // The search endpoint is assumed to return a structured object.
        if (searchQuery) {
          setTransactions(response.data.transactions || []);
          setTotalPages(response.data.total_pages || 1);
        } else {
          setTransactions(response.data || []);
          setTotalPages(1); // Set to 1 as there's no pagination with this endpoint.
        }

      } catch (err) {
        console.error('Error fetching transactions:', err);
        const errorMessage = err.response?.data?.error || 'Failed to load transactions. Please check the account name and try again.';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [currentPage, searchQuery, accountName]); // Re-fetch data whenever these values change.

  // Initial data load on component mount
  useEffect(() => {
    const initialSetup = async () => {
      setLoading(true);
      setError(null);
      try {
        // First, get the current user from server
        const userResponse = await axios.get(`${BACKEND_URL}/api/current-user`);
        const defaultUser = userResponse.data.currentUser;
        setCurrentUser(defaultUser);

        // Then fetch transactions using the default user
        const transactionsResponse = await axios.get(`${BACKEND_URL}/api/transactions/find-by-user`);
        setTransactions(transactionsResponse.data || []);
        setTotalPages(1);
      } catch (err) {
        console.error('Error during initial setup:', err);
        const errorMessage = err.response?.data?.error || 'Failed to load initial data.';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    initialSetup();
  }, []); // Run only once on component mount

  // --- Event Handlers ---
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to the first page on a new search
  };

  const handleAccountNameChange = (e) => {
    setAccountName(e.target.value);
    setCurrentPage(1); // Reset to the first page on a new account name change
  };

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };
console.log("transactions", transactions)
console.log("accountName", accountName)

  return (
    <div className="flex items-center justify-center min-h-screen bg-green-600 w-[100vw] p-4 font-inter">
      <div className="w-full max-w-6xl bg-white shadow-lg rounded-3xl p-6 md:p-10 transition-all duration-300">

        {/* --- Header & Search --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 space-y-4 md:space-y-0">
          <h1 className="text-3xl font-bold text-gray-800">
            YaYa Wallet Transactions
          </h1>
          <div className="flex flex-col md:flex-row space-y-4 md:space-x-4 md:space-y-0 w-full md:w-auto">
            <div className="relative w-full md:max-w-xs">
              <input
                type="text"
                placeholder="Enter Account Name (optional)"
                value={accountName}
                onChange={handleAccountNameChange}
                className="w-full pl-3 pr-4 py-2 text-sm text-gray-700 placeholder-gray-400 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              />
            </div>
            <div className="relative w-full md:max-w-xs">
              <input
                type="text"
                placeholder="Search by ID, sender, or receiver"
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2 text-sm text-gray-700 placeholder-gray-400 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>
        </div>

        {/* --- Loading and Error States --- */}
        {loading && <div className="text-center py-8 text-blue-500">Loading...</div>}
        {error && <div className="text-center py-8 text-red-500">{error}</div>}

        {/* --- Transactions Table --- */}
        {!loading && !error && (
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Direction
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Transaction ID
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Sender
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Receiver
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Cause
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {transactions.length > 0 ? (
                  transactions.map((tx) => {
                    // Determine if the transaction is incoming or outgoing based on the account name.
                    // Use accountName if provided, otherwise use the server's currentUser
                    const activeUser = accountName || currentUser;
                    const isIncoming = tx.receiver_account === activeUser;
                    const rowStyle = isIncoming ? 'bg-green-50' : 'bg-red-50';
                    const amountStyle = isIncoming ? 'text-green-600 font-bold' : 'text-red-600 font-bold';
                    const icon = isIncoming ? <ArrowDownCircle size={18} /> : <ArrowUpCircle size={18} />;

                    return (
                      <tr key={tx.id} className={`${rowStyle} transition-colors duration-200 hover:bg-gray-100`}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div className={`flex items-center space-x-2 ${isIncoming ? 'text-green-500' : 'text-red-500'}`}>
                            {icon}
                            <span>{isIncoming ? 'Incoming' : 'Outgoing'}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {tx.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {tx.sender_account}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {tx.receiver_account}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${amountStyle}`}>
                          {isIncoming ? '+' : '-'} {tx.amount.toFixed(2)} {tx.currency}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {tx.cause}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(tx.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-10 text-center text-gray-500">
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* --- Pagination --- */}
        {!loading && !error && transactions.length > 0 && searchQuery && (
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={16} className="mr-2" /> Previous
            </button>
            <span className="text-sm font-medium text-gray-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage >= totalPages}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Next <ChevronRight size={16} className="ml-2" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;
