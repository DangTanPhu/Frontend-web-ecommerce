import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { notification, Popconfirm, Table } from "antd";
import { useState } from "react";
import {
    deleteProductAPI,
} from "../../services/api.service";
import UpdateProductModal from "./update.product.model";
import ViewProductDetail from "./view.product.detail";

const ProductTable = (props) => {
    const {
        dataProducts,
        loadProducts,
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
            title: "Tên sản phẩm",
            dataIndex: "name",
        },
        {
            title: "Slug",
            dataIndex: "slug",
        },
        {
            title: "Ảnh chính",
            dataIndex: "mainImage",
            render: (mainImage) =>
                mainImage ? (
                    <img
                        src={`${import.meta.env.VITE_BACKEND_URL}/products/${mainImage}`}
                        alt="main"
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
            title: "Danh mục",
            dataIndex: "category",
            render: (cat) => cat?.name || "N/A",
            width: 150,
        },
        {
            title: "Giá",
            dataIndex: "price",
            render: (price) => price?.toLocaleString() + " đ",
            width: 120,
        },
        {
            title: "Tồn kho",
            dataIndex: "stock",
            width: 90,
        },
        {
            title: "Action",
            width: 120,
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
                        title="Xóa sản phẩm?"
                        description="Bạn có chắc muốn xóa sản phẩm này?"
                        onConfirm={() => handleDeleteProduct(record.id)}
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

    const handleDeleteProduct = async (id) => {
        try {
            const res = await deleteProductAPI(id);
            if (res.data) {
                notification.success({
                    message: "Xóa sản phẩm",
                    description: "Xóa thành công!",
                });
                await loadProducts();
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
                dataSource={dataProducts}
                rowKey="id"
                pagination={{
                    current: current,
                    pageSize: pageSize,
                    showSizeChanger: true,
                    total: total,
                    showTotal: (total, range) => (
                        <div>
                            {range[0]}-{range[1]} trên {total} sản phẩm
                        </div>
                    ),
                }}
                onChange={onChange}
            />

            {/* Modal Update */}
            <UpdateProductModal
                isModalUpdateOpen={isModalUpdateOpen}
                setIsModalUpdateOpen={setIsModalUpdateOpen}
                dataUpdate={dataUpdate}
                setDataUpdate={setDataUpdate}
                loadProducts={loadProducts}
            />

            {/* Modal Detail */}
            <ViewProductDetail
                dataDetail={dataDetail}
                setDataDetail={setDataDetail}
                isDetailOpen={isDetailOpen}
                setIsDetailOpen={setIsDetailOpen}
            />
        </>
    );
};

export default ProductTable;
