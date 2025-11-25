/* eslint-disable react-hooks/set-state-in-effect */
import { Button, Drawer, notification } from "antd";
import { useState, useEffect } from "react";
import { updateUserAPI } from "../../services/api.service";

const ViewUserDetail = ({ dataDetail, setDataDetail, isDetailOpen, setIsDetailOpen, loadUser }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (!isDetailOpen) {
            setSelectedFile(null);
            setPreview(null);
        }
    }, [isDetailOpen]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        setSelectedFile(file);
        setPreview(file ? URL.createObjectURL(file) : null);
    };

    const handleSave = async () => {
        try {
            const payload = {
                userId: dataDetail._id,
                fullName: dataDetail.fullName,
                username: dataDetail.username,
                phone: dataDetail.phone,
                fileAvatar: selectedFile,
            };

            const res = await updateUserAPI(payload);

            if (res.data) {
                notification.success({ message: "Update Avatar", description: "Upload Successful" });
                setIsDetailOpen(false);
                await loadUser();
            }
        } catch (error) {
            notification.error({
                message: "Error",
                description: error.response?.data?.message || error.message,
            });
        }
    };

    return (
        <Drawer
            size="large" // Sửa đây
            title="Detail A User"
            onClose={() => { setDataDetail(null); setIsDetailOpen(false); }}
            open={isDetailOpen}
            style={{ maxWidth: "40vw" }} // nếu muốn giới hạn chiều rộng
        >
            {dataDetail ? (
                <>
                    <p>Id: {dataDetail._id}</p>
                    <p>FullName: {dataDetail.fullName}</p>
                    <p>Email: {dataDetail.email}</p>
                    <p>Phone: {dataDetail.phone}</p>

                    <p>Avatar:</p>
                    <div style={{ marginTop: 10, height: 100, width: 150, border: "1px solid #ccc" }}>
                        <img
                            style={{ height: "100%", width: "100%", objectFit: "contain" }}
                            src={preview || `${import.meta.env.VITE_BACKEND_URL}/images/avatar/${dataDetail.avatar}`}
                            alt="avatar"
                        />
                    </div>

                    <label htmlFor="uploadBtn" style={{
                        display: "block", marginTop: 15, padding: "5px 10px",
                        background: "orange", borderRadius: 5, cursor: "pointer"
                    }}>
                        Upload Avatar
                    </label>
                    <input type="file" hidden id="uploadBtn" onChange={handleFileChange} />

                    {selectedFile && (
                        <Button type="primary" style={{ marginTop: 10 }} onClick={handleSave}>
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

export default ViewUserDetail;
