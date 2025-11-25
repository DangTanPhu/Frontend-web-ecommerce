/* eslint-disable react-hooks/set-state-in-effect */
import { Input, Modal, notification } from "antd";
import { useEffect, useState } from "react";
import { updateNewsAPI } from "../../services/api.service";

const UpdateNewsModal = ({
    isModalUpdateOpen,
    setIsModalUpdateOpen,
    dataUpdate,
    setDataUpdate,
    loadNews,
}) => {
    const [id, setId] = useState("");
    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [summary, setSummary] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [authorId, setAuthorId] = useState("");
    const [published, setPublished] = useState(false);
    const [coverImageFile, setCoverImageFile] = useState(null);

    useEffect(() => {
        if (dataUpdate) {
            setId(dataUpdate.id);
            setTitle(dataUpdate.title || "");
            setSlug(dataUpdate.slug || "");
            setSummary(dataUpdate.summary || "");
            setContent(dataUpdate.content || "");
            setCategoryId(dataUpdate.categoryId || "");
            setAuthorId(dataUpdate.authorId || "");
            setPublished(dataUpdate.published || false);
        }
    }, [dataUpdate]);

    const handleSubmitBtn = async () => {
        const payload = {
            title,
            slug,
            summary,
            content,
            categoryId,
            authorId,
            published,
            coverImage: coverImageFile,
        };

        const res = await updateNewsAPI(id, payload);

        if (res.data) {
            notification.success({
                message: "Update News!",
                description: "News updated successfully",
            });
            resetAndCloseModal();
            await loadNews();
        } else {
            notification.error({
                message: "Error Update News!",
                description: res.message || "Unknown error",
            });
        }
    };

    const resetAndCloseModal = () => {
        setIsModalUpdateOpen(false);
        setId("");
        setTitle("");
        setSlug("");
        setSummary("");
        setContent("");
        setCategoryId("");
        setAuthorId("");
        setPublished(false);
        setCoverImageFile(null);
        setDataUpdate(null);
    };

    return (
        <Modal
            title="Update News"
            open={isModalUpdateOpen}
            onOk={handleSubmitBtn}
            onCancel={resetAndCloseModal}
            okText="SAVE"
        >
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                
                <Input value={id} disabled />
                
                {/* Title */}
                <div>
                    <span>Title</span>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                {/* Slug */}
                <div>
                    <span>Slug</span>
                    <Input
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                    />
                </div>

                {/* Summary */}
                <div>
                    <span>Summary</span>
                    <Input
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                    />
                </div>

                {/* Content */}
                <div>
                    <span>Content</span>
                    <Input.TextArea
                        rows={4}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>

                {/* Category */}
                <div>
                    <span>Category ID</span>
                    <Input
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                    />
                </div>

                {/* Author */}
                <div>
                    <span>Author ID</span>
                    <Input
                        value={authorId}
                        onChange={(e) => setAuthorId(e.target.value)}
                    />
                </div>

                {/* Publish */}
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

                {/* Cover Image */}
                <div>
                    <span>Cover Image (optional)</span>
                    <input
                        type="file"
                        onChange={(e) => setCoverImageFile(e.target.files[0])}
                    />
                </div>
            </div>
        </Modal>
    );
};

export default UpdateNewsModal;
