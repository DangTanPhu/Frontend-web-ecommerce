import axios from "./axios.customize";

// ======================== USER ADMIN ========================

// Create user (Option 1 - gửi FormData chứa avatar)
export const createUserAPI = (fullName, username, password, fileAvatar) => {
    const URL = "/api/admin/users";

    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("username", username);
    formData.append("password", password);

    if (fileAvatar) {
        formData.append("avatar", fileAvatar);
    }

    return axios.post(URL, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

// Update user
export const updateUserAPI = (id, fullName, address, phone, fileAvatar) => {
    const URL = `/api/admin/users/${id}`;

    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("address", address);
    formData.append("phone", phone);

    if (fileAvatar) {
        formData.append("avatar", fileAvatar);
    }

    return axios.put(URL, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

// Delete user
export const deleteUserAPI = (id) => {
    const URL = `/api/admin/users/${id}`;
    return axios.delete(URL);
};

// Fetch users with pagination
export const fetchAllUserAPI = (current, pageSize) => {
    const URL = `/api/admin/users?current=${current}&pageSize=${pageSize}`;
    return axios.get(URL);
};

// ======================== BRANDS ==========================
export const fetchAllBrandAPI = (current, pageSize) => {
    const URL = `/api/brands?current=${current}&pageSize=${pageSize}`;
    return axios.get(URL);
};
export const fetchBrandByIdAPI = async (id) => {
    const URL = `/api/brands/${id}`;
    return axios.get(URL)
};

export const createBrandAPI = async (name, description, logo) => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description || "");

    if (logo) {
        formData.append("logo", logo); // key phải trùng fileUploadMiddleware("logo",...)
    }

    return axios.post(`/api/admin/brands`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};
export const updateBrandAPI = async (id, name, description, logo) => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description || "");

    // Chỉ append logo nếu có chọn file mới
    if (logo) {
        formData.append("logo", logo);
    }

    return axios.put(`/api/admin/brands/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};
export const deleteBrandAPI = async (id) => {
    return axios.delete(`/api/admin/brands/${id}`);
};

//=================New============================================
// Lấy tất cả News (có phân trang)
export const fetchAllNewsAPI = (current, pageSize) => {
    const URL = `/api/news?current=${current}&pageSize=${pageSize}`;
    return axios.get(URL);
};

// Lấy News theo ID
export const fetchNewsByIdAPI = (id) => {
    const URL = `/api/news/${id}`;
    return axios.get(URL);
};

// Tạo mới News
export const createNewsAPI = async (title, slug, summary, content, authorId, categoryId, published, coverImage) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", slug);
    formData.append("summary", summary || "");
    formData.append("content", content);
    formData.append("authorId", authorId || "");
    formData.append("categoryId", categoryId || "");
    formData.append("published", published);        

    // Ảnh bìa
    if (coverImage) {
        formData.append("coverImage", coverImage);
    }

    return axios.post(`/api/admin/news`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};

// Cập nhật News
export const updateNewsAPI = async (id, data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("slug", data.slug);
    formData.append("summary", data.summary || "");
    formData.append("content", data.content);
    formData.append("authorId", data.authorId || "");
    formData.append("categoryId", data.categoryId || "");
    formData.append("published", data.published ? "true" : "false");

    // Chỉ gửi nếu người dùng chọn ảnh mới
    if (data.coverImage) {
        formData.append("coverImage", data.coverImage);
    }

    return axios.put(`/api/admin/news/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};

// Xóa News
export const deleteNewsAPI = async (id) => {
    return axios.delete(`/api/admin/news/${id}`);
};

// ======================== USER AUTH ========================

// Register user (client register)
export const registerUserAPI = (fullName, username, password, confirmPassword) => {
    const URL = "/api/register";
    const data = { fullName, username, password, confirmPassword };
    return axios.post(URL, data);
};


// Login
export const loginUserAPI = (email, password) => {
    const URL = "/api/login";
    const data = { username: email, password };
    return axios.post(URL, data);
};

// Get account info
export const getAccountAPI = () => {
    const URL = "/api/user/account";
    return axios.get(URL);
};
export const getDashboardStats = async () => {
    const token = localStorage.getItem("access_token");
    const res = await axios.get("/api/admin/dashboard", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return res.data;
};
// Logout
export const logoutAPI = () => {
    const URL = "/api/logout";
    return axios.post(URL);
};
