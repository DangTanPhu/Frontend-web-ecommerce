import { Button, Input, Modal, notification } from "antd";
import { useState } from "react";
import { createBrandAPI } from "../../services/api.service";

const BrandForm = ({ loadBrands }) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [logo, setLogo] = useState(null);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmitBtn = async () => {
        const res = await createBrandAPI(name, description, logo);

        if (res.data) {
            notification.success({
                message: "Create Brand!",
                description: "Brand created successfully",
            });
            resetAndCloseModal();
            await loadBrands();
        } else {
            notification.error({
                message: "Error Create Brand!",
                description: res.message || "Unknown error",
            });
        }
    };

    const resetAndCloseModal = () => {
        setIsModalOpen(false);
        setName("");
        setDescription("");
        setLogo(null);
    };

    return (
        <div style={{ margin: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
               
                <Button type="primary" onClick={() => setIsModalOpen(true)}>
                    Create Brand
                </Button>
            </div>

            <Modal
                title="Create Brand"
                open={isModalOpen}
                onOk={handleSubmitBtn}
                onCancel={resetAndCloseModal}
                okText="CREATE"
            >
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div>
                        <span>Brand Name</span>
                        <Input value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div>
                        <span>Description</span>
                        <Input value={description} onChange={(e) => setDescription(e.target.value)} />
                    </div>

                    <div>
                        <span>Logo</span>
                        <input type="file" onChange={(e) => setLogo(e.target.files[0])} />
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default BrandForm;
