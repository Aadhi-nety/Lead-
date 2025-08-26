import React from "react";

function LeadForm() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-100 to-purple-300">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center text-purple-700 mb-6">
          Lead Form
        </h2>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400" />
          <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400" />
          <input type="text" placeholder="Phone" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400" />
          <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
            Save Lead
          </button>
        </form>
      </div>
    </div>
  );
}

export default LeadForm;
