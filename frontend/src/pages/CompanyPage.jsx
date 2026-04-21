import React, { useState } from "react";

function CompanyName() {
  const [companies, setCompanies] = useState([
    { id: 1, name: "Example Company" },
  ]);
  const [companyName, setCompanyName] = useState("");
  const [editingCompany, setEditingCompany] = useState(null);

  const handleAddCompany = (e) => {
    e.preventDefault();
    if (companyName) {
      const newCompany = {
        id: companies.length + 1,
        name: companyName,
      };
      setCompanies([...companies, newCompany]);
      setCompanyName("");
    }
  };

  const handleEditCompany = (company) => {
    setEditingCompany(company);
    setCompanyName(company.name);
  };

  const handleUpdateCompany = (e) => {
    e.preventDefault();
    if (companyName) {
      setCompanies(
        companies.map((company) =>
          company.id === editingCompany.id
            ? { ...company, name: companyName }
            : company
        )
      );
      setEditingCompany(null);
      setCompanyName("");
    }
  };

  const handleDeleteCompany = (id) => {
    setCompanies(companies.filter((company) => company.id !== id));
  };

  return (
    <div className="container mx-auto p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Company Management</h1>
      </div>

      {/* Add/Edit Company Form */}
      <div className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          {editingCompany ? "Edit Company" : "Add Company"}
        </h2>
        <form onSubmit={editingCompany ? handleUpdateCompany : handleAddCompany}>
          <div className="mb-4">
            <label
              htmlFor="companyName"
              className="block text-gray-700 font-bold mb-2"
            >
              Company Name
            </label>
            <input
              type="text"
              id="companyName"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            {editingCompany ? "Update Company" : "Add Company"}
          </button>
        </form>
      </div>

      {/* Company List */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Company List</h2>
        <table className="min-w-full bg-white border">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-2 px-4 border">ID</th>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company) => (
              <tr key={company.id}>
                <td className="py-2 px-4 border">{company.id}</td>
                <td className="py-2 px-4 border">{company.name}</td>
                <td className="py-2 px-4 border">
                  <button
                    onClick={() => handleEditCompany(company)}
                    className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-3 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteCompany(company.id)}
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded ml-2"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CompanyName;