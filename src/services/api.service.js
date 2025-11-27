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
        headers: {
            "Content-Type": "multipart/form-data"
        },
    });
};

// Cập nhật News
export const updateNewsAPI = async (id, title, slug, summary, content, authorId, categoryId, published, coverImage) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", slug);
    formData.append("summary", summary || "");
    formData.append("content", content);
    formData.append("authorId", authorId || "");
    formData.append("categoryId", categoryId || "");
    formData.append("published", published);
    // Chỉ gửi nếu người dùng chọn ảnh mới
    if (coverImage) {
        formData.append("coverImage", coverImage);
    }

    return axios.put(`/api/admin/news/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};

// Xóa News
export const deleteNewsAPI = async (id) => {
    return axios.delete(`/api/admin/news/${id}`, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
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
    const token = localStorage.getItem("access_token");
    return axios.get(URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

export const updateProfileAPI = async ({ fullName, address, phone, avatar }) => {
    const URL = "/api/user/update-profile";
    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("address", address);
    formData.append("phone", phone);
    if (avatar) formData.append("avatar", avatar);

    return axios.patch(URL, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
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


//=======================Product========================================
export const fetchAllProductsAPI = (current, pageSize) => {
    const URL = `/api/products?current=${current}&pageSize=${pageSize}`;
    return axios.get(URL);
};
export const fetchProductByIdAPI = (id) => {
    return axios.get(`/api/products/${id}`);
};
export const searchProductsAPI = (keyword, current = 1, pageSize = 10) => {
    const URL = `/api/products/search?keyword=${keyword}&current=${current}&pageSize=${pageSize}`;
    return axios.get(URL);
};
export const createProductAPI = async (data, mainImage) => {
    const formData = new FormData();
    const token = localStorage.getItem("token");
    Object.keys(data).forEach((key) => formData.append(key, data[key]));

    if (mainImage) formData.append("mainImage", mainImage);

    return axios.post(`/api/admin/products`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
        },
    });
};
export const updateProductAPI = async (id, data, mainImage) => {
    const formData = new FormData();
    const token = localStorage.getItem("token");
    Object.keys(data).forEach((key) => formData.append(key, data[key]));

    if (mainImage) formData.append("mainImage", mainImage);

    return axios.put(`/api/admin/products/${id}`, formData, {
        headers: {
            Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data"
        },
    });
};
export const deleteProductAPI = (id) => {
    const token = localStorage.getItem("token");
    return axios.delete(`/api/admin/products/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }
    );
};
//======================Product Varient================================
export const fetchVariantsByProductAPI = (productId) => {
    return axios.get(`/api/products-variants?productId=${productId}`);
};
export const createProductVariantAPI = (payload) => {
    return axios.post(`/api/products-variants`, payload);
};
export const updateProductVariantAPI = (id, payload) => {
    return axios.put(`/api/products-variants/${id}`, payload);
};
export const deleteProductVariantAPI = (id) => {
    return axios.delete(`/api/products-variants/${id}`);
};
//----------------------Product Images --------------------------------------------
export const fetchProductImagesAPI = (productId) => {
    return axios.get(`/api/products-images?productId=${productId}`);
};
export const createProductImagesAPI = async (productId, images) => {
    const formData = new FormData();
    formData.append("productId", productId);

    images.forEach((img) => formData.append("url", img));

    return axios.post(`/api/products-images`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};
export const updateProductImageAPI = async (id, image) => {
    const formData = new FormData();
    if (image) formData.append("url", image);

    return axios.put(`/api/products-images/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};
export const deleteProductImageAPI = (id) => {
    return axios.delete(`/api/products-images/${id}`);
};
//---------------------------Product Varient Images ------------------------------
export const createVariantImagesAPI = async (productVariantId, images) => {
    const formData = new FormData();
    images.forEach((img) => formData.append("images", img));

    return axios.post(
        `/api/product-variants/${productVariantId}/images`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
    );
};
export const updateVariantImageAPI = async (id, image) => {
    const formData = new FormData();
    if (image) formData.append("image", image);

    return axios.put(`/api/variant-images/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};
export const deleteVariantImageAPI = (id) => {
    return axios.delete(`/api/variant-images/${id}`);
};
//----------------------- Varient Value--------------------------
export const fetchVariantValueByVariantAPI = (variantId) => {
    return axios.get(`/api/variant-value?variantId=${variantId}`);
};
export const createVariantValueAPI = (payload) => {
    return axios.post(`/api/variant-value`, payload);
};
export const updateVariantValueAPI = (id, payload) => {
    return axios.put(`/api/variant-value/${id}`, payload);
};
export const deleteVariantValueAPI = (id) => {
    return axios.delete(`/api/variant-value/${id}`);
};
//-----------------------------Varient ------------------------------------------
export const fetchVariantsAPI = (productId) => {
    return axios.get(`/api/variants?productId=${productId}`);
};
export const createVariantAPI = (payload) => {
    return axios.post(`/api/variants`, payload);
};
export const updateVariantAPI = (id, payload) => {
    return axios.put(`/api/variants/${id}`, payload);
};
export const deleteVariantAPI = (id) => {
    return axios.delete(`/api/variants/${id}`);
};

//============================== Supplier======================

// Lấy tất cả nhà cung cấp
export const fetchAllSuppliersAPI = (page = 1, pageSize = 10) => {

    return axios.get(`/api/admin/suppliers?current=${page}&pageSize=${pageSize}`, {
        headers: {

            "Content-Type": "application/json",
        },
    });
};

// Lấy nhà cung cấp theo ID
export const fetchSupplierByIdAPI = (id) => {
    return axios.get(`/api/admin/suppliers/${id}`, {

        headers: {
            "Content-Type": "application/json",
        },
    });

};

// Tạo nhà cung cấp mới
export const createSupplierAPI = async (name, contactName, phone, email, address) => {

    const data = { name, contactName, phone, email, address };

    return axios.post("/api/admin/suppliers", data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};

// Cập nhật nhà cung cấp
export const updateSupplierAPI = async (id, name, contactName, phone, email, address) => {

    const data = { name, contactName, phone, email, address };

    return axios.put(`/api/admin/suppliers/${id}`, data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};

// Xóa nhà cung cấp
export const deleteSupplierAPI = (id) => {

    return axios.delete(`/api/admin/suppliers/${id}`);
};



//----------------------------Category-------------------------------------
// Lấy tất cả danh mục
export const getAllCategoriesAPI = () => {
    return axios.get("/api/categories");
};

// Lấy danh mục theo ID
export const getCategoryByIdAPI = (id) => {
    return axios.get(`/api/categories/${id}`);
};

// Tạo mới danh mục
export const createCategoryAPI = async (name, slug, description, parentId) => {
    const data = { name, slug, description, parentId :parentId || null };
    return axios.post("/api/admin/categories", data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};

// Cập nhật danh mục
export const updateCategoryAPI = async (id, name, slug, description, parentId) => {
    const data = { name, slug, description, parentId };
    return axios.put(`/api/admin/categories/${id}`, data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};

// Xóa danh mục
export const deleteCategoryAPI = (id) => {
    return axios.delete(`/api/admin/categories/${id}`);
};


//=====================new Category=====================
// Lấy tất cả danh mục tin tức
export const fetchAllNewsCategoriesAPI = () => {
    return axios.get("/api/admin/new-categories");
};

// Lấy 1 danh mục theo ID
export const fetchNewsCategoryByIdAPI = (id) => {
    return axios.get(`/api/admin/new-categories/${id}`);
};

// Tạo mới danh mục tin tức
export const createNewsCategoryAPI = (name, slug) => {
    const data = { name, slug };
    return axios.post("/api/admin/new-categories", data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};

// Cập nhật danh mục tin tức
export const updateNewsCategoryAPI = (id, name, slug) => {
    const data = { name, slug };
    return axios.put(`/api/admin/new-categories/${id}`, data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};

// Xóa danh mục tin tức
export const deleteNewsCategoryAPI = (id) => {
    return axios.delete(`/api/admin/new-categories/${id}`);
};



// =======================PROMotion==========================

export const getAllPromotions = async () => {
  const res = await axios.get(`/api/admin/promotions`);
  return res.data;
};

export const getPromotionById = async (id) => {
  const res = await axios.get(`/api/admin/promotions/${id}`);
  return res.data;
};

export const createPromotion = async (promotionData) => {
  const res = await axios.post(`/api/admin/promotions`, promotionData);
  return res.data;
};

export const updatePromotion = async (id, promotionData) => {
  const res = await axios.put(`/api/admin/promotions/${id}`, promotionData);
  return res.data;
};

export const deletePromotion = async (id) => {
  const res = await axios.delete(`/api/admin/promotions/${id}`);
  return res.data;
};
