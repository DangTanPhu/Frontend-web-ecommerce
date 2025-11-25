import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { notification, Popconfirm, Table } from "antd";
import { useState } from "react";
import { deleteNewsAPI } from "../../services/api.service";
import UpdateNewsModal from "./update.news.model";
import ViewNewsDetail from "./view.news.detail";

const NewsTable = (props) => {
    const {
        dataNews,
        loadNews,
        current,
        pageSize,
        total,
        setCurrent,
        setPageSize,
    } = props;

    const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false);
    const [dataUpdate, setDataUpdate] = useState(null);

    const [dataDetail, setDataDetail] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const columns = [
        {
            title: "STT",
            render: (_, record, index) =>
                index + 1 + (current - 1) * pageSize,
            width: 70,
        },
        {
            title: "ID",
            dataIndex: "id",
            render: (_, record) => (
                <a
                    href="#"
                    onClick={() => {
                        setDataDetail(record);
                        setIsDetailOpen(true);
                    }}
                    
                >
                    {record.id}
                </a>
            ),
            width: 80,
        },
        {
            title: "Tiêu đề",
            dataIndex: "title",
        },
        {
            title: "Slug",
            dataIndex: "slug",
        },
        {
            title: "Ảnh bìa",
            dataIndex: "coverImage",
            render: (coverImage) =>
                coverImage ? (
                    <img
                        src={`${import.meta.env.VITE_BACKEND_URL}/images/news-images/${coverImage}`}
                        alt="cover"
                        style={{
                            width: "60px",
                            height: "60px",
                            objectFit: "cover",
                            borderRadius: 6,
                        }}
                    />
                ) : (
                    "No Image"
                ),
            width: 100,
        },
        {
            title: "Tác giả",
            dataIndex: "author",
            render: (author) => author?.fullName || "N/A",
            width: 150,
        },
        {
            title: "Danh mục",
            dataIndex: "category",
            render: (cat) => cat?.name || "N/A",
            width: 150,
        },
        
        
        {
            title: "Lượt xem",
            dataIndex: "views",
            width: 90,
        },
        {
            title: "Action",
            render: (_, record) => (
                <div style={{ display: "flex", gap: "20px" }}>
                    <EditOutlined
                        style={{ cursor: "pointer", color: "green" }}
                        onClick={() => {
                            setDataUpdate(record);
                            setIsModalUpdateOpen(true);
                        }}
                    />
                    <Popconfirm
                        title="Xóa bài viết?"
                        description="Bạn có chắc chắn muốn xóa bài viết này?"
                        onConfirm={() => handleDeleteNews(record.id)}
                        okText="Yes"
                        cancelText="No"
                        placement="left"
                    >
                        <DeleteOutlined
                            style={{ cursor: "pointer", color: "red" }}
                        />
                    </Popconfirm>
                </div>
            ),
        },
    ];

    const handleDeleteNews = async (id) => {
        try {
            const res = await deleteNewsAPI(id);
            if (res.data) {
                notification.success({
                    message: "Xóa bài viết",
                    description: "Xóa thành công!",
                });
                await loadNews();
            } else {
                notification.error({
                    message: "Xóa thất bại",
                    description: res.message || "Không xác định!",
                });
            }
        } catch (error) {
            notification.error({
                message: "Lỗi khi xóa!",
                description:
                    error.response?.data?.message || error.message,
            });
        }
    };

    const onChange = (pagination) => {
        if (pagination?.current && pagination.current !== current)
            setCurrent(pagination.current);

        if (pagination?.pageSize && pagination.pageSize !== pageSize)
            setPageSize(pagination.pageSize);
    };

    return (
        <>
            <Table
                columns={columns}
                dataSource={dataNews}
                rowKey="id"
                pagination={{
                    current: current,
                    pageSize: pageSize,
                    showSizeChanger: true,
                    total: total,
                    showTotal: (total, range) => (
                        <div>
                            {range[0]}-{range[1]} trên {total} rows
                        </div>
                    ),
                }}
                onChange={onChange}
            />

            {/* Modal Update */}
            <UpdateNewsModal
                isModalUpdateOpen={isModalUpdateOpen}
                setIsModalUpdateOpen={setIsModalUpdateOpen}
                dataUpdate={dataUpdate}
                setDataUpdate={setDataUpdate}
                loadNews={loadNews}
            />

            {/* Modal Detail */}
            <ViewNewsDetail
                dataDetail={dataDetail}
                setDataDetail={setDataDetail}
                isDetailOpen={isDetailOpen}
                setIsDetailOpen={setIsDetailOpen}
            />
        </>
    );
};

export default NewsTable;
