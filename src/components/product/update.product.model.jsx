/* eslint-disable react-hooks/set-state-in-effect */
import { Input, Modal, notification } from "antd";
import { useEffect, useState } from "react";
import { updateProductAPI } from "../../services/api.service";

const UpdateProductModal = ({
    isModalUpdateOpen,
    setIsModalUpdateOpen,
    dataUpdate,
    setDataUpdate,
    loadProducts,
}) => {

    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [brandId, setBrandId] = useState("");
    const [published, setPublished] = useState(false);
    const [imageFile, setImageFile] = useState(null);

    // Load dữ liệu vào form
    useEffect(() => {
        if (dataUpdate) {
            setId(dataUpdate.id);
            setName(dataUpdate.name || "");
            setSlug(dataUpdate.slug || "");
            setDescription(dataUpdate.description || "");
            setPrice(dataUpdate.price || "");
            setStock(dataUpdate.stock || "");
            setCategoryId(dataUpdate.categoryId || "");
            setBrandId(dataUpdate.brandId || "");
            setPublished(dataUpdate.published || false);
        }
    }, [dataUpdate]);

    // Submit update
    const handleSubmitBtn = async () => {
        const payload = {
            name,
            slug,
            description,
            price,
            stock,
            categoryId,
            brandId,
            published,
            image: imageFile,
        };

        const res = await updateProductAPI(id, payload);

        if (res.data) {
            notification.success({
                message: "Update Product!",
                description: "Product updated successfully",
            });
            resetAndCloseModal();
            await loadProducts();
        } else {
            notification.error({
                message: "Error Update Product!",
                description: res.message || "Unknown error",
            });
        }
    };

    // Reset form
    const resetAndCloseModal = () => {
        setIsModalUpdateOpen(false);
        setDataUpdate(null);

        setId("");
        setName("");
        setSlug("");
        setDescription("");
        setPrice("");
        setStock("");
        setCategoryId("");
        setBrandId("");
        setPublished(false);
        setImageFile(null);
    };

    return (
        <Modal
            title="Update Product"
            open={isModalUpdateOpen}
            onOk={handleSubmitBtn}
            onCancel={resetAndCloseModal}
            okText="SAVE"
        >
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

                <Input value={id} disabled />

                <div>
                    <span>Name</span>
                    <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div>
                    <span>Slug</span>
                    <Input value={slug} onChange={(e) => setSlug(e.target.value)} />
                </div>

                <div>
                    <span>Description</span>
                    <Input.TextArea
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div>
                    <span>Price</span>
                    <Input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                </div>

                <div>
                    <span>Stock</span>
                    <Input
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                    />
                </div>

                <div>
                    <span>Category ID</span>
                    <Input
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                    />
                </div>

                <div>
                    <span>Brand ID</span>
                    <Input
                        value={brandId}
                        onChange={(e) => setBrandId(e.target.value)}
                    />
                </div>

                {/* Published */}
                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={published}
                            onChange={(e) => setPublished(e.target.checked)}
                            style={{ marginRight: 6 }}
                        />
                        Published
                    </label>
                </div>

                {/* Image */}
                <div>
                    <span>Product Image (optional)</span>
                    <input
                        type="file"
                        onChange={(e) => setImageFile(e.target.files[0])}
                    />
                </div>

            </div>
        </Modal>
    );
};

export default UpdateProductModal;
