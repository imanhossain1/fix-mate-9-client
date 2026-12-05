import { authClient } from "./auth-client";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");
// ========================================
// COMMON JWT AUTHENTICATION
// ========================================

// BetterAuth থেকে JWT Token নিয়ে Header তৈরি করবে
const getAuthHeaders = async () => {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("JWT token not found. Please login first.");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${data.token}`,
  };
};

// ========================================
// COMMON JSON RESPONSE
// ========================================

async function parseJsonSafe(res) {
  const text = await res.text();

  if (!text) return {};

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

// ========================================
// 1. PUBLIC / COMMON APIs
// ========================================

// Get All Services
export const getServices = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.category && filters.category !== "All") {
    params.set("category", filters.category);
  }

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.serviceMode) {
    params.set("serviceMode", filters.serviceMode);
  }

  if (filters.sort) {
    params.set("sort", filters.sort);
  }

  const queryString = params.toString();

  const url = `${API_URL}/services${
    queryString ? `?${queryString}` : ""
  }`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch services");
  }

  return data;
};

// Get Single Service by ID
export const getSingleService = async (id) => {
  const res = await fetch(`${API_URL}/services/${id}`, {
    cache: "no-store",
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch service details");
  }

  return data;
};

// ========================================
// 2. CUSTOMER APIs
// ========================================

// Customer: Create New Booking
export const createBooking = async (bookingData) => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers,
    body: JSON.stringify(bookingData),
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to create booking");
  }

  return data;
};

// Customer: Get My Bookings
// export const getCustomerBookings = async (email) => {
//   const headers = await getAuthHeaders();

//   const res = await fetch(
//     `${API_URL}/bookings/customer/${encodeURIComponent(email)}`,
//     {
//       headers,
//       cache: "no-store",
//     }
//   );

//   const data = await parseJsonSafe(res);

//   if (!res.ok) {
//     throw new Error(data?.message || "Failed to load your bookings");
//   }

//   return data;
// };


// Customer: Get My Bookings
export const getCustomerBookings = async (email) => {
  try {
    // JWT Token Header তৈরি
    const headers = await getAuthHeaders();

    // Server API-তে request পাঠানো
    const res = await fetch(
      `${API_URL}/bookings/customer/${encodeURIComponent(email)}`,
      {
        method: "GET",
        headers,
        cache: "no-store",
      }
    );

    // Response আগে Text হিসেবে নেওয়া
    const text = await res.text();

    let data;

    // JSON কিনা পরীক্ষা
    try {
      data = text ? JSON.parse(text) : {};
    } catch (error) {
      console.error("Booking API JSON Error:", text);

      throw new Error(
        "Server থেকে JSON আসেনি। API URL অথবা Server Route পরীক্ষা করো।"
      );
    }

    // Server Error পরীক্ষা
    if (!res.ok) {
      throw new Error(
        data?.message || `Booking API Error: ${res.status}`
      );
    }

    return data;

  } catch (error) {
    console.error("Get Customer Bookings Error:", error);
    throw error;
  }
};



// ========================================
// 3. TECHNICIAN APIs
// ========================================

// Technician: Add New Service
export const apiAddServiceFunction = async (serviceData) => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/add-service`, {
    method: "POST",
    headers,
    body: JSON.stringify(serviceData),
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to add service");
  }

  return data;
};

// Technician: Get My Services
export const getTechnicianServices = async (email) => {
  const headers = await getAuthHeaders();

  const res = await fetch(
    `${API_URL}/services/technician/${encodeURIComponent(email)}`,
    {
      headers,
      cache: "no-store",
    }
  );

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to load my services");
  }

  return data;
};

// Technician: Update My Service
export const updateServiceById = async (id, updatedData) => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/services/${id}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify(updatedData),
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to update service");
  }

  return data;
};

// Technician: Delete My Service
export const deleteServiceById = async (id) => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/services/${id}`, {
    method: "DELETE",
    headers,
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to delete service");
  }

  return data;
};

// Technician: Get Assigned Booking Requests
export const getTechnicianBookings = async (email) => {
  const headers = await getAuthHeaders();

  const res = await fetch(
    `${API_URL}/bookings/technician/${encodeURIComponent(email)}`,
    {
      headers,
      cache: "no-store",
    }
  );

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to load booking requests");
  }

  return data;
};

// Technician: Update Booking Status
export const updateBookingStatus = async (id, status, extra = {}) => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/bookings/${id}/status`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ status, ...extra }),
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to update booking status");
  }

  return data;
};


// ========================================
// 4. ADMIN APIs
// ========================================

// Admin: Get All Users
export const getAllUsers = async () => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/users`, {
    headers,
    cache: "no-store",
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to get users");
  }

  return data;
};

// Admin: Get All Services
export const getAdminServices = async () => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/admin/services`, {
    headers,
    cache: "no-store",
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to get services");
  }

  return data;
};

// Admin: Approve or Reject Service
export const updateServiceApproval = async (id, approvalStatus) => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/admin/services/${id}/status`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ approvalStatus }),
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to update service status");
  }

  return data;
};

// Admin: Get All Bookings
export const getAdminBookings = async () => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/admin/bookings`, {
    headers,
    cache: "no-store",
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to get bookings");
  }

  return data;
};

// Admin: Update User Role
export const updateUserRole = async (userId, role, adminEmail) => {
  const headers = await getAuthHeaders();

  // Admin-এর পরিচয় Server JWT Token থেকে যাচাই করবে
  // তাই adminEmail পাঠানোর প্রয়োজন নেই
  const res = await fetch(`${API_URL}/admin/users/${userId}/role`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ role }),
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to update user role");
  }

  return data;
};

// ========================================
// 5. USER PROFILE API
// ========================================

// Update Logged-in User Profile
export const updateUserProfile = async (profileData) => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/users/profile`, {
    method: "PATCH",
    headers,
    body: JSON.stringify(profileData),
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data?.message || "Failed to update profile");
  }

  return data;
};

// ========================================
// 6. JWT AUTHENTICATION TEST API
// ========================================

// Test JWT Token Verification
export const testTokenAPI = async () => {
  console.log("Step 1: Getting JWT token...");

  const { data, error } = await authClient.token();

  console.log("Step 2: Token response:", data);

  if (error || !data?.token) {
    throw new Error("JWT token not found. Please login first.");
  }

  console.log("Step 3: Sending JWT to Express...");

  const res = await fetch(`${API_URL}/test-token`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${data.token}`,
    },
    cache: "no-store",

    // 10 seconds timeout
    signal: AbortSignal.timeout(10000),
  });

  console.log("Step 4: Server response received:", res.status);

  const result = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(result.message || "JWT verification failed");
  }

  console.log("Step 5: JWT verified:", result);

  return result;
};

// ========================================
// 7. CUSTOMER ROLE TEST API
// ========================================

export const testCustomerAPI = async () => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/test-customer`, {
    method: "GET",
    headers,
    cache: "no-store",
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data.message || "Customer verification failed");
  }

  return data;
};

// ========================================
// 8. TECHNICIAN ROLE TEST API
// ========================================

export const testTechnicianAPI = async () => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/test-technician`, {
    method: "GET",
    headers,
    cache: "no-store",
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data.message || "Technician verification failed");
  }

  return data;
};

// ========================================
// 9. ADMIN ROLE TEST API
// ========================================

export const testAdminAPI = async () => {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_URL}/test-admin`, {
    method: "GET",
    headers,
    cache: "no-store",
  });

  const data = await parseJsonSafe(res);

  if (!res.ok) {
    throw new Error(data.message || "Admin verification failed");
  }

  return data;
};