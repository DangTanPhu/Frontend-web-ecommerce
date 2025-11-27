/* eslint-disable react-hooks/set-state-in-effect */
import { Button, Drawer, notification } from "antd";
import { useEffect, useState } from "react";
import { updateProductAPI } from "../../services/api.service";

const ViewProductDetail = ({
    dataDetail,
    setDataDetail,
    isDetailOpen,
    setIsDetailOpen,
    loadProducts,
}) => {
    const [fileImage, setFileImage] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (!isDetailOpen) {
            setFileImage(null);
            setPreview(null);
        }
    }, [isDetailOpen]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        setFileImage(file);
        setPreview(file ? URL.createObjectURL(file) : null);
    };

    const handleSave = async () => {
        const payload = {
            image: fileImage,
        };

        const res = await updateProductAPI(dataDetail.id, payload);

        if (res.data) {
            notification.success({
                message: "Update Product Image",
                description: "Product image updated successfully!",
            });
            setIsDetailOpen(false);
            await loadProducts();
        }
    };

    return (
        <Drawer
            size="large"
            title="Product Details"
            open={isDetailOpen}
            onClose={() => {
                setDataDetail(null);
                setIsDetailOpen(false);
            }}
        >
            {dataDetail ? (
                <>
                    <p><b>ID:</b> {dataDetail.id}</p>
                    <p><b>Name:</b> {dataDetail.name}</p>
                    <p><b>Slug:</b> {dataDetail.slug}</p>

                    <p><b>Description:</b></p>
                    <div
                        style={{
                            whiteSpace: "pre-wrap",
                            padding: "8px",
                            border: "1px solid #eee",
                            borderRadius: 6,
                            marginBottom: 20,
                        }}
                    >
                        {dataDetail.description}
                    </div>

                    <p><b>Price:</b> ${dataDetail.price}</p>
                    <p><b>Stock:</b> {dataDetail.stock}</p>
                    <p><b>Category ID:</b> {dataDetail.categoryId}</p>
                    <p><b>Brand ID:</b> {dataDetail.brandId}</p>
                    <p><b>Published:</b> {dataDetail.published ? "Yes" : "No"}</p>

                    {/* IMAGE */}
                    <img
                        src={
                            preview ||
                            `${import.meta.env.VITE_BACKEND_URL}/images/product-images/${dataDetail.image}`
                        }
                        alt="product"
                        style={{
                            width: 320,
                            height: 220,
                            objectFit: "cover",
                            borderRadius: 8,
                            marginBottom: 15,
                        }}
                    />

                    <input
                        type="file"
                        onChange={handleFileChange}
                    />

                    {fileImage && (
                        <Button
                            type="primary"
                            style={{ marginTop: 15 }}
                            onClick={handleSave}
                        >
                            Save
                        </Button>
                    )}
                </>
            ) : (
                <p>No Data</p>
            )}
        </Drawer>
    );
};

export default ViewProductDetail;
