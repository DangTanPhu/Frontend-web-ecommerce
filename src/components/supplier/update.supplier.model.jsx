/* eslint-disable react-hooks/set-state-in-effect */
import { Input, Modal, notification } from "antd";
import { useEffect, useState } from "react";
import { updateSupplierAPI } from "../../services/api.service";

const UpdateSupplierModal = ({
    isModalUpdateOpen,
    setIsModalUpdateOpen,
    dataUpdate,
    setDataUpdate,
    loadSuppliers,
}) => {
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [contactName, setContactName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    useEffect(() => {
        if (dataUpdate) {
            setId(dataUpdate.id);
            setName(dataUpdate.name);
            setContactName(dataUpdate.contactName || "");
            setPhone(dataUpdate.phone || "");
            setEmail(dataUpdate.email || "");
            setAddress(dataUpdate.address || "");
        }
    }, [dataUpdate]);

    const handleSubmitBtn = async () => {
        try {
            const res = await updateSupplierAPI(id, name, contactName, phone, email, address);

            if (res.data) {
                notification.success({
                    message: "Update Supplier!",
                    description: "Supplier updated successfully",
                });
                resetAndCloseModal();
                await loadSuppliers();
            } else {
                notification.error({
                    message: "Error Update Supplier!",
                    description: res.message || "Unknown error",
                });
            }
        } catch (error) {
            notification.error({
                message: "Error Update Supplier!",
                description: error.message || "Unknown error",
            });
        }
    };

    const resetAndCloseModal = () => {
        setIsModalUpdateOpen(false);
        setId("");
        setName("");
        setContactName("");
        setPhone("");
        setEmail("");
        setAddress("");
        setDataUpdate(null);
    };

    return (
        <Modal
            title="Update Supplier"
            open={isModalUpdateOpen}
            onOk={handleSubmitBtn}
            onCancel={resetAndCloseModal}
            okText="SAVE"
        >
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Input value={id} disabled />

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
    );
};

export default UpdateSupplierModal;
