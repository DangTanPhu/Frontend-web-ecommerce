import { Button, Input, Modal, notification, Select, Switch } from "antd";
import { useState } from "react";
import { createNewsAPI } from "../../services/api.service";

const NewsForm = ({ loadNews }) => {
    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [summary, setSummary] = useState("");
    const [content, setContent] = useState("");
    const [authorId, setAuthorId] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [published, setPublished] = useState(false);
    const [coverImage, setCoverImage] = useState(null);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmitBtn = async () => {

        const res = await createNewsAPI(title,
            slug,
            summary,
            content,
            authorId,
            categoryId,
            published,
            coverImage,);

        if (res?.data) {
            notification.success({
                message: "Create News!",
                description: "News created successfully",
            });
            resetAndCloseModal();
            await loadNews();
        } else {
            notification.error({
                message: "Error Create News!",
                description: res.message || "Unknown error",
            });
        }
    };

    const resetAndCloseModal = () => {
        setIsModalOpen(false);
        setTitle("");
        setSlug("");
        setSummary("");
        setContent("");
        setAuthorId("");
        setCategoryId("");
        setPublished(false);
        setCoverImage(null);
    };

    return (
        <div style={{ margin: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Button type="primary" onClick={() => setIsModalOpen(true)}>
                    Create News
                </Button>
            </div>

            <Modal
                title="Create News"
                open={isModalOpen}
                onOk={handleSubmitBtn}
                onCancel={resetAndCloseModal}
                okText="CREATE"
                width={700}
            >
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

                    <div>
                        <span>Title</span>
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>

                    <div>
                        <span>Slug</span>
                        <Input value={slug} onChange={(e) => setSlug(e.target.value)} />
                    </div>

                    <div>
                        <span>Summary</span>
                        <Input value={summary} onChange={(e) => setSummary(e.target.value)} />
                    </div>

                    <div>
                        <span>Content</span>
                        <Input.TextArea
                            rows={4}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>

                    <div style={{ display: "flex", gap: 20 }}>
                        <div style={{ flex: 1 }}>
                            <span>Author ID</span>
                            <Input value={authorId} onChange={(e) => setAuthorId(e.target.value)} />
                        </div>

                        <div style={{ flex: 1 }}>
                            <span>Category ID</span>
                            <Input value={categoryId} onChange={(e) => setCategoryId(e.target.value)} />
                        </div>
                    </div>

                    <div>
                        <span>Published</span>
                        <br />
                        <Switch checked={published} onChange={setPublished} />
                    </div>

                    <div>
                        <span>Cover Image</span>
                        <input type="file" onChange={(e) => setCoverImage(e.target.files[0])} />
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default NewsForm;
