/* eslint-disable react-hooks/set-state-in-effect */
import { Button, Drawer, notification } from "antd";
import { useEffect, useState } from "react";
import { updateNewsAPI } from "../../services/api.service";

const ViewNewsDetail = ({
    dataDetail,
    setDataDetail,
    isDetailOpen,
    setIsDetailOpen,
    loadNews,
}) => {
    const [fileCover, setFileCover] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (!isDetailOpen) {
            setFileCover(null);
            setPreview(null);
        }
    }, [isDetailOpen]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        setFileCover(file);
        setPreview(file ? URL.createObjectURL(file) : null);
    };

    const handleSave = async () => {
        const res = await updateNewsAPI(
            dataDetail.id,
            dataDetail.title,
            dataDetail.summary,
            dataDetail.content,
            fileCover
        );

        if (res.data) {
            notification.success({
                message: "Update Cover Image",
                description: "Cover image updated successfully!",
            });
            setIsDetailOpen(false);
            await loadNews();
        }
    };

    return (
        <Drawer
            size="large"
            title="News Details"
            open={isDetailOpen}
            onClose={() => {
                setDataDetail(null);
                setIsDetailOpen(false);
            }}
        >
            {dataDetail ? (
                <>
                    <p><b>ID:</b> {dataDetail.id}</p>
                    <p><b>Title:</b> {dataDetail.title}</p>
                    <p><b>Slug:</b> {dataDetail.slug}</p>
                    <p><b>Summary:</b> {dataDetail.summary}</p>
                    <p><b>Content:</b></p>
                    <div
                        style={{
                            whiteSpace: "pre-wrap",
                            padding: "8px",
                            border: "1px solid #eee",
                            borderRadius: 6,
                            marginBottom: 20,
                        }}
                    >
                        {dataDetail.content}
                    </div>

                    <img
                        src={
                            preview ||
                            `${import.meta.env.VITE_BACKEND_URL}/images/news-images/${dataDetail.coverImage}`
                        }
                        alt="cover"
                        style={{ width: 300, height: 180, objectFit: "cover", borderRadius: 8 }}
                    />

                    <input
                        type="file"
                        style={{ marginTop: 15 }}
                        onChange={handleFileChange}
                    />

                    {fileCover && (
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

export default ViewNewsDetail;
