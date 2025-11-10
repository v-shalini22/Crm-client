import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  const [newContact, setNewContact] = useState({
    name: "",
    email: "",
    company: "",   // ✅ manual entry
    designation: "",
    linkedin: ""
  });

  // ✅ Added role + username
  const role = localStorage.getItem("role") || "user";
  const username = localStorage.getItem("username") || "";

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    const fetchContactsWithRole = async () => {
      try {
        let url = "http://localhost:3001/api/contacts";
        if (role !== "admin") {
          url += `?user=${username}`;
        }
        const res = await axios.get(url);
        setContacts(res.data);
      } catch (err) {
        console.error("Error fetching contacts:", err);
      }
    };
    fetchContactsWithRole();
  }, [role, username]);

  const fetchContacts = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/contacts");
      console.log("Fetched contacts:", res.data);  // 👈 add this
      setContacts(res.data || []);
    } catch (err) {
      console.error("Error fetching contacts:", err);
      setContacts([]);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      if (editingContact) {
        // Update
        const res = await axios.put(
          `http://localhost:3001/api/contacts/${editingContact.id}`,
          { ...newContact }
        );
        setContacts(
          contacts.map((c) => (c.id === editingContact.id ? res.data : c))
        );
        setEditingContact(null);
      } else {
        // Add
        const res = await axios.post("http://localhost:3001/api/contacts", {
          ...newContact
        });
        setContacts([...contacts, res.data]);
      }

      setNewContact({
        name: "",
        email: "",
        company: "",
        designation: "",
        linkedin: ""
      });
      setShowForm(false);
    } catch (err) {
      console.error("Error saving contact:", err.response?.data || err.message);
    }
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setNewContact({
      name: contact.name,
      email: contact.email,
      company: contact.company || "",
      designation: contact.designation,
      linkedin: contact.linkedin
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    try {
      await axios.delete(`http://localhost:3001/api/contacts/${id}`);
      setContacts(contacts.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Error deleting contact:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#232946]/80 to-[#0f2027]/90 p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Contacts</h1>

      <button
        onClick={() => {
          setShowForm(true);
          setEditingContact(null);
        }}
        className="bg-pink-500 px-4 py-2 rounded text-white mb-8"
      >
        Add Contact
      </button>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative">
            <h2 className="text-xl font-bold mb-4 text-black">
              {editingContact ? "Edit Contact" : "Add Contact"}
            </h2>

            <form onSubmit={handleAdd} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Name"
                value={newContact.name}
                onChange={(e) =>
                  setNewContact({ ...newContact, name: e.target.value })
                }
                className="border px-3 py-2 rounded text-black"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={newContact.email}
                onChange={(e) =>
                  setNewContact({ ...newContact, email: e.target.value })
                }
                className="border px-3 py-2 rounded text-black"
                required
              />
              <input
                type="text"
                placeholder="Company"
                value={newContact.company}
                onChange={(e) =>
                  setNewContact({ ...newContact, company: e.target.value })
                }
                className="border px-3 py-2 rounded text-black"
                required
              />
              <input
                type="text"
                placeholder="Designation"
                value={newContact.designation}
                onChange={(e) =>
                  setNewContact({ ...newContact, designation: e.target.value })
                }
                className="border px-3 py-2 rounded text-black"
              />
              <input
                type="url"
                placeholder="LinkedIn (optional)"
                value={newContact.linkedin}
                onChange={(e) =>
                  setNewContact({ ...newContact, linkedin: e.target.value })
                }
                className="border px-3 py-2 rounded text-black"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingContact(null);
                  }}
                  className="bg-gray-500 px-4 py-2 rounded text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-600 px-4 py-2 rounded text-white"
                >
                  {editingContact ? "Update" : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Contacts Table */}
      <table className="min-w-full text-sm mb-8">
        <thead>
          <tr className="bg-[#232946]/40 text-black/80">
            <th className="py-2 px-4 text-left">Name</th>
            <th className="py-2 px-4 text-left">Email</th>
            <th className="py-2 px-4 text-left">Company</th>
            <th className="py-2 px-4 text-left">Designation</th>
            <th className="py-2 px-4 text-left">LinkedIn</th>
            <th className="py-2 px-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="py-2 px-4 text-black">{c.name}</td>
              <td className="py-2 px-4 text-black">{c.email}</td>
              <td className="py-2 px-4 text-black">{c.company || "N/A"}</td>
              <td className="py-2 px-4 text-black">{c.designation}</td>
              <td className="py-2 px-4 text-black">
                {c.linkedin ? (
                  <a
                    href={c.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    LinkedIn
                  </a>
                ) : (
                  "N/A"
                )}
              </td>
              <td className="py-2 px-4 text-black flex gap-2">
                <button
                  onClick={() => handleEdit(c)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
