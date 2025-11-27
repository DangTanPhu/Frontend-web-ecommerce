import { Button, Input, Modal, notification } from "antd";
import { useState } from "react";
import { createProductAPI } from "../../services/api.service";

const ProductForm = ({ loadProducts }) => {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [shortDesc, setShortDesc] = useState("");
    const [detailDesc, setDetailDesc] = useState("");
    const [quantity, setQuantity] = useState("");
    const [factory, setFactory] = useState("");
    const [target, setTarget] = useState("");
    const [brandId, setBrandId] = useState("");
    const [supplierId, setSupplierId] = useState("");
    const [mainImage, setMainImage] = useState(null);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmitBtn = async () => {
        const payload = {
            name,
            price,
            shortDesc,
            detailDesc,
            quantity,
            factory,
            target,
            brandId,
            supplierId,
        };

        const res = await createProductAPI(payload, mainImage);

        if (res?.data) {
            notification.success({
                message: "Create Product!",
                description: "Product created successfully",
            });
            resetAndCloseModal();
            await loadProducts();
        } else {
            notification.error({
                message: "Error Create Product!",
                description: res.message || "Unknown error",
            });
        }
    };

    const resetAndCloseModal = () => {
        setIsModalOpen(false);
        setName("");
        setPrice("");
        setShortDesc("");
        setDetailDesc("");
        setQuantity("");
        setFactory("");
        setTarget("");
        setBrandId("");
        setSupplierId("");
        setMainImage(null);
    };

    return (
        <div style={{ margin: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Button type="primary" onClick={() => setIsModalOpen(true)}>
                    Create Product
                </Button>
            </div>

            <Modal
                title="Create Product"
                open={isModalOpen}
                onOk={handleSubmitBtn}
                onCancel={resetAndCloseModal}
                okText="CREATE"
                width={700}
            >
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div>
                        <span>Name</span>
                        <Input value={name} onChange={(e) => setName(e.target.value)} />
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
                        <span>Short Description</span>
                        <Input
                            value={shortDesc}
                            onChange={(e) => setShortDesc(e.target.value)}
                        />
                    </div>

                    <div>
                        <span>Detail Description</span>
                        <Input.TextArea
                            rows={4}
                            value={detailDesc}
                            onChange={(e) => setDetailDesc(e.target.value)}
                        />
                    </div>

                    <div>
                        <span>Quantity</span>
                        <Input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                        />
                    </div>

                    <div>
                        <span>Factory</span>
                        <Input value={factory} onChange={(e) => setFactory(e.target.value)} />
                    </div>

                    <div>
                        <span>Target</span>
                        <Input value={target} onChange={(e) => setTarget(e.target.value)} />
                    </div>

                    <div style={{ display: "flex", gap: 20 }}>
                        <div style={{ flex: 1 }}>
                            <span>Brand ID</span>
                            <Input
                                value={brandId}
                                onChange={(e) => setBrandId(e.target.value)}
                            />
                        </div>

                        <div style={{ flex: 1 }}>
                            <span>Supplier ID</span>
                            <Input
                                value={supplierId}
                                onChange={(e) => setSupplierId(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <span>Main Image</span>
                        <input
                            type="file"
                            onChange={(e) => setMainImage(e.target.files[0])}
                        />
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ProductForm;
