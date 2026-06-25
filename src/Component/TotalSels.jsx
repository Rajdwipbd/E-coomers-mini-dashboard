import React, { useState } from "react";

const TotalSels = ({ mySells }) => {
  
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 15;

  // বর্তমান পেজের জন্য ডাটা বের করা
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const currentData = mySells.slice(startIndex, endIndex);

  // মোট কতগুলো পেজ লাগবে
  const totalPages = Math.ceil(mySells.length / itemsPerPage);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg overflow-x-auto">
      <h2 className="text-2xl font-bold mb-4">Total Sales</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Product Name</th>
            <th className="p-3 text-left">Product Price</th>
            <th className="p-3 text-left">Quantity</th>
          </tr>
        </thead>

        <tbody>
          {currentData.map((soldProduct) => (
            <tr
              key={soldProduct.id}
              className="border-b hover:bg-gray-100 transition duration-200"
            >
              <td className="p-3">{soldProduct.id}</td>
              <td className="p-3 font-medium">
                {soldProduct.productName}
              </td>
              <td className="p-3">৳{soldProduct.productPrice}</td>
              <td className="p-3">{soldProduct.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Buttons */}
      <div className="flex gap-2 mt-5 justify-center">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 rounded border ${
              currentPage === index + 1
                ? "bg-blue-600 text-white"
                : "bg-white"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TotalSels;