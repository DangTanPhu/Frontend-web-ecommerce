/* eslint-disable react-hooks/set-state-in-effect */
import { Input, Modal, notification } from "antd";
import { useEffect, useState } from "react";
import { updateBrandAPI } from "../../services/api.service";

const UpdateBrandModal = ({
    isModalUpdateOpen,
    setIsModalUpdateOpen,
    dataUpdate,
    setDataUpdate,
    loadBrands,
}) => {
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [logoFile, setLogoFile] = useState(null);

    useEffect(() => {
        if (dataUpdate) {
            setId(dataUpdate.id);
            setName(dataUpdate.name);
            setDescription(dataUpdate.description || "");
        }
    }, [dataUpdate]);

    const handleSubmitBtn = async () => {
        const res = await updateBrandAPI(id, name, description, logoFile);

        if (res.data) {
            notification.success({
                message: "Update Brand!",
                description: "Brand updated successfully",
            });
            resetAndCloseModal();
            await loadBrands();
        } else {
            notification.error({
                message: "Error Update Brand!",
                description: res.message || "Unknown error",
            });
        }
    };

    const resetAndCloseModal = () => {
        setIsModalUpdateOpen(false);
        setId("");
        setName("");
        setDescription("");
        setLogoFile(null);
        setDataUpdate(null);
    };

    return (
        <Modal
            title="Update Brand"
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
                    <span>Description</span>
                    <Input value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>

                <div>
                    <span>Logo (optional)</span>
                    <input type="file" onChange={(e) => setLogoFile(e.target.files[0])} />
                </div>
            </div>
        </Modal>
    );
};

export default UpdateBrandModal;
