import React from "react";
import { Link } from "react-router-dom";

function Leads() {
  const leads = [
    { id: 1, name: "Ragul Raja", email: "ragul@example.com" },
    { id: 2, name: "Aadhi M", email: "aadhi@example.com" },
  ];

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-700 mb-6">Leads</h1>

      {/* Add New Lead Button */}
      <Link
        to="/lead/new"
        className="mb-6 inline-block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
      >
        + Add New Lead
      </Link>

      {/* Leads List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        {leads.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {leads.map((lead) => (
              <li
                key={lead.id}
                className="py-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{lead.name}</p>
                  <p className="text-sm text-gray-500">{lead.email}</p>
                </div>
                <Link
                  to={`/lead/${lead.id}`}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No leads available.</p>
        )}
      </div>
    </div>
  );
}

export default Leads;
