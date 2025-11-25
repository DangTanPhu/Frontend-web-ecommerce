/* eslint-disable react-hooks/set-state-in-effect */
import { Button, Drawer, notification } from "antd";
import { useEffect, useState } from "react";
import { updateBrandAPI } from "../../services/api.service";

const ViewBrandDetail = ({
    dataDetail,
    setDataDetail,
    isDetailOpen,
    setIsDetailOpen,
    loadBrands,
}) => {
    const [fileLogo, setFileLogo] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (!isDetailOpen) {
            setFileLogo(null);
            setPreview(null);
        }
    }, [isDetailOpen]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        setFileLogo(file);
        setPreview(file ? URL.createObjectURL(file) : null);
    };

    const handleSave = async () => {
        const res = await updateBrandAPI(
            dataDetail.id,
            dataDetail.name,
            dataDetail.description,
            fileLogo
        );

        if (res.data) {
            notification.success({
                message: "Update Logo",
                description: "Logo updated successfully!",
            });
            setIsDetailOpen(false);
            await loadBrands();
        }
    };

    return (
        <Drawer
            size="large"
            title="Brand Details"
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
                    <p><b>Description:</b> {dataDetail.description}</p>

                    <img
                        src={
                            preview ||
                            `${import.meta.env.VITE_BACKEND_URL}/images/brands/${dataDetail.logo}`
                        }
                        alt="logo"
                        style={{ width: 150, height: 120, objectFit: "contain" }}
                    />

                    <input type="file" style={{ marginTop: 15 }} onChange={handleFileChange} />

                    {fileLogo && (
                        <Button type="primary" style={{ marginTop: 15 }} onClick={handleSave}>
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

export default ViewBrandDetail;
