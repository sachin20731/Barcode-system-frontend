import React, { useState } from "react";
import axios from "axios";
import ViewUserDetailsModal from "./ViewUserDetailsModal";

const ViewUser = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewOpen, setViewOpen] = useState(false);

  // Fetch user by ID from backend and open modal
  const openUserDetails = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/users/${userId}`);
      setSelectedUser(response.data);
      setViewOpen(true);
    } catch (error) {
      console.error("Failed to fetch user details:", error);
      alert("Error fetching user details");
    }
  };

  return (
    <div>
      {/* Example button to open user ID 5 */}
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => openUserDetails(5)}
      >
        View User 5 Details
      </button>

      {/* Your existing modal */}
      <ViewUserDetailsModal
        open={viewOpen}
        user={selectedUser}
        onClose={() => setViewOpen(false)}
      />
    </div>
  );
};

export default ViewUser;
