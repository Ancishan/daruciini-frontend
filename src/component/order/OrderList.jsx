"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
<<<<<<< HEAD
import toast from "react-hot-toast";
=======
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
<<<<<<< HEAD
      const res = await axios.get("https://daruserver.vercel.app/orders");
=======
      const res = await axios.get("https://dk-server.vercel.app/orders");
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
      if (Array.isArray(res.data)) {
        setOrders(res.data);
      } else if (Array.isArray(res.data.orders)) {
        setOrders(res.data.orders);
      } else {
        setError("Invalid data format from API");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch orders");
    }
  };

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleString();
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
<<<<<<< HEAD
      await axios.patch(`https://daruserver.vercel.app/orders/${orderId}`, {
=======
      await axios.patch(`https://dk-server.vercel.app/orders/${orderId}`, {
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
        status: newStatus,
      });

      // update local state
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
<<<<<<< HEAD
      toast.success("Order status updated successfully!");
    } catch (err) {
      console.error("Failed to update status:", err);
      toast.error("Status update failed");
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await axios.delete(`https://daruserver.vercel.app/orders/${orderId}`);
=======
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Status update failed");
    }
  };
  // New function to handle order deletion
  const handleDeleteOrder = async (orderId) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await axios.delete(`https://dk-server.vercel.app/orders/${orderId}`);
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd

        // Update the local state to remove the deleted order
        setOrders((prevOrders) =>
          prevOrders.filter((order) => order._id !== orderId)
        );
<<<<<<< HEAD
        toast.success("Order deleted successfully!");
      } catch (err) {
        console.error("Failed to delete order:", err);
        toast.error("Order deletion failed");
=======
      } catch (err) {
        console.error("Failed to delete order:", err);
        alert("Order deletion failed");
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
      }
    }
  };

  const statusOptions = ["pending", "processing", "shipped", "delivered"];

  return (
<<<<<<< HEAD
    <div className="overflow-x-auto p-4 md:p-8 bg-white dark:bg-gray-800 shadow rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">All Orders</h2>
        <button 
          onClick={fetchOrders} 
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Refresh Orders
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400">No orders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Buyer</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Address</th>
                <th className="px-6 py-3 text-center font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Quantity</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Update Status</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-gray-200">{order.productName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-gray-200">{order.buyerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-gray-200">{order.buyerEmail || "N/A"}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-gray-200">{order.phone}</td>
                  <td className="px-6 py-4 max-w-xs overflow-hidden truncate text-gray-900 dark:text-gray-200">{order.address}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-gray-900 dark:text-gray-200">{order.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-gray-200">৳ {order.totalPrice}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-gray-200">{formatDate(order.createdAt)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-gray-200">{order.transactionId || "N/A"}</td>
                  <td className="px-6 py-4 whitespace-nowrap capitalize text-gray-900 dark:text-gray-200">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status || 'pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={order.status || "pending"}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className="border border-gray-300 rounded-md shadow-sm text-gray-700 dark:text-gray-200 dark:bg-gray-700 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleDeleteOrder(order._id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded-md transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
=======
    <div className="overflow-x-auto">
      <h2 className="text-lg font-bold mb-4">All Orders</h2>
      {error && <p className="text-red-500">{error}</p>}

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table className="min-w-full border border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700">
              <th className="border px-4 py-2">Product</th>
              <th className="border px-4 py-2">Buyer</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Phone</th>
              <th className="border px-4 py-2">Address</th>
              <th className="border px-4 py-2">Quantity</th>
              <th className="border px-4 py-2">Total</th>
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Transaction ID</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Action</th>
              <th className="border px-4 py-2">Ordered By</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td className="border px-4 py-2">{order.productName}</td>
                <td className="border px-4 py-2">{order.buyerName}</td>
                <td className="border px-4 py-2">{order.buyerEmail}</td>
                <td className="border px-4 py-2">{order.phone}</td>
                <td className="border px-4 py-2">{order.address}</td>
                <td className="border px-4 py-2 text-center">
                  {order.quantity}
                </td>
                <td className="border px-4 py-2">৳ {order.totalPrice}</td>
                <td className="border px-4 py-2">
                  {formatDate(order.createdAt)}
                </td>
                <td className="border px-4 py-2">
                  {order.transactionId || "Not Provided"}
                </td>
                <td className="border px-4 py-2 capitalize">
                  {order.status || "pending"}
                </td>
                <td className="border px-4 py-2">
                  <select
                    value={order.status || "pending"}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                    className="border rounded px-2 py-1 text-black" // Apply text-black class here
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="border px-4 py-2">
                  {order.orderedBy === "website"
                    ? "Website"
                    : order.orderedBy === "bkash"
                    ? "bKash"
                    : "Unknown"}
                </td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => handleDeleteOrder(order._id)}
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
      )}
    </div>
  );
};

<<<<<<< HEAD
export default OrderList;
=======
export default OrderList;
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
