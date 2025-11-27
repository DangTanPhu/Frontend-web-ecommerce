import { Button, Input, Modal, notification } from "antd";
import { useState } from "react";
import { createSupplierAPI } from "../../services/api.service";

const SupplierForm = ({ loadSuppliers }) => {
    const [name, setName] = useState("");
    const [contactName, setContactName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmitBtn = async () => {
        try {
            const res = await createSupplierAPI(name, contactName, phone, email, address);
            notification.success({ message: "Supplier created!" });
            await loadSuppliers();
        } catch (error) {
            notification.error({
                message: "Error",
                description: error.response?.data?.error || error.message,
            });
        }
    };

    const resetAndCloseModal = () => {
        setIsModalOpen(false);
        setName("");
        setContactName("");
        setPhone("");
        setEmail("");
        setAddress("");
    };

    return (
        <div style={{ margin: 10 }}>
            <Button type="primary" onClick={() => setIsModalOpen(true)}>
                Create Supplier
            </Button>

            <Modal
                title="Create Supplier"
                open={isModalOpen}
                onOk={handleSubmitBtn}
                onCancel={resetAndCloseModal}
                okText="CREATE"
            >
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div>
                        <span>Supplier Name</span>
                        <Input value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div>
                        <span>Contact Name</span>
                        <Input value={contactName} onChange={(e) => setContactName(e.target.value)} />
                    </div>

                    <div>
                        <span>Phone</span>
                        <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>

                    <div>
                        <span>Email</span>
                        <Input value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    <div>
                        <span>Address</span>
                        <Input value={address} onChange={(e) => setAddress(e.target.value)} />
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default SupplierForm;
