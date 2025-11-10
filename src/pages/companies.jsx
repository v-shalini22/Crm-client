// src/pages/companies.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ActiveCompanies({ search = "" }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Get role + username from localStorage
  const role = localStorage.getItem("role") || "user";
  const username = localStorage.getItem("username") || "";

  // ✅ Fetch contacts (Admin → all, User → only their company)
  const fetchContacts = async () => {
    try {
      let url = "http://localhost:3001/api/contacts";
      if (role !== "admin") {
        url += `?user=${username}`;
      }

      const res = await axios.get(url);
      setContacts(res.data || []);
      setError(null);
    } catch (err) {
      console.error("❌ Fetch error:", err.message);
      setContacts([]);
      setError("Backend not connected. No contacts loaded.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
    const interval = setInterval(fetchContacts, 3000); // refresh every 3s
    return () => clearInterval(interval);
  }, [role, username]);

  // ✅ Group contacts by company (treat N/A as "Unknown Company")
  const groupedCompanies = contacts.reduce((acc, contact) => {
    let companyName = contact.company?.trim() || contact.company_name?.trim();
    if (!companyName || companyName === "N/A") {
      companyName = "company";
    }
    if (!acc[companyName]) acc[companyName] = [];
    acc[companyName].push(contact);
    return acc;
  }, {});

  // ✅ Convert grouped object → array and filter by search
  const companies = Object.entries(groupedCompanies)
    .map(([companyName, contacts]) => ({
      companyName,
      contacts,
      industry: contacts[0]?.industry || "IT TECH",
    }))
    .filter((c) =>
      c.companyName.toLowerCase().includes(search.toLowerCase())
    );

  const [expandedCard, setExpandedCard] = useState(null);
  const toggleExpand = (name) => {
    setExpandedCard(expandedCard === name ? null : name);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#232946]/80 to-[#0f2027]/90 p-8 text-white">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-cyan-400 tracking-wide mb-8">
          🌐 Active Companies
        </h1>

        {loading && <p className="text-gray-400">Loading companies...</p>}
        {error && <p className="text-red-400 mb-4">{error}</p>}

        {companies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {companies.map((company) => (
              <div
                key={company.companyName}
                className="glass-card p-6 rounded-2xl cursor-pointer"
                onClick={() => toggleExpand(company.companyName)}
              >
                <h2 className="text-2xl font-bold text-pink-400 mb-2">
                  {company.companyName}
                </h2>
                <p className="text-sm text-gray-200 mb-4">
                  {company.industry}
                </p>
                <p className="text-xs text-gray-300 mb-4">
                  ✅ Contacts submitted:{" "}
                  <span className="font-semibold text-green-400">
                    {company.contacts.length}
                  </span>
                </p>

                {/* Expand to show contacts */}
                {expandedCard === company.companyName && (
                  <div className="bg-white p-4 rounded-xl shadow-md">
                    {company.contacts.map((contact) => (
                      <div
                        key={contact.id || contact.email}
                        className="mb-3 border-b pb-2 last:border-none last:pb-0"
                      >
                        <h3 className="text-lg font-semibold text-pink-600">
                          {contact.name}
                        </h3>
                        <p className="text-gray-600">{contact.email}</p>
                        <p className="text-sm text-gray-500">
                          {contact.designation || "N/A"}
                        </p>
                        {contact.linkedin && (
                          <a
                            href={contact.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-500 text-sm underline"
                          >
                            LinkedIn
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          !loading && (
            <p className="text-gray-400">No active companies with contacts.</p>
          )
        )}
      </div>

      <style>{`
        .glass-card {
          background: rgba(36, 36, 62, 0.7);
          border-radius: 1.5rem;
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.18);
          transition: box-shadow 0.3s, transform 0.3s;
        }
        .glass-card:hover {
          box-shadow: 0 12px 40px 0 rgba(255, 0, 128, 0.25), 
                      0 8px 32px 0 rgba(31, 38, 135, 0.37);
          transform: translateY(-4px) scale(1.02);
        }
      `}</style>
    </div>
  );
}
