import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { notification, Popconfirm, Table } from "antd";
import { useState } from "react";
import { deleteBrandAPI } from "../../services/api.service";
import UpdateBrandModal from "./update.brand.model";
import ViewBrandDetail from "./view.brand.detail";

const BrandTable = (props) => {
    const {
        dataBrands,
        loadBrands,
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
            title: "Tên thương hiệu",
            dataIndex: "name",
        },
        {
            title: "Mô tả",
            dataIndex: "description",
        },
        {
            title: "Logo",
            dataIndex: "logo",
            render: (logo) =>
                logo ? (
                    <img
                        src={`${import.meta.env.VITE_BACKEND_URL}/images/brand/${logo}`}
                        alt="logo"
                        style={{
                            width: "50px",
                            height: "50px",
                            objectFit: "contain",
                        }}
                    />
                ) : (
                    "No Logo"
                ),
        },
        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
            render: (date) =>
                date ? new Date(date).toLocaleString("vi-VN") : "",
        },
        {
            title: "Cập nhật lần cuối",
            dataIndex: "updatedAt",
            render: (date) =>
                date ? new Date(date).toLocaleString("vi-VN") : "",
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
                        title="Xóa thương hiệu?"
                        description="Bạn có chắc chắn muốn xóa?"
                        onConfirm={() => handleDeleteBrand(record.id)}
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

    const handleDeleteBrand = async (id) => {
        try {
            const res = await deleteBrandAPI(id);
            if (res.data) {
                notification.success({
                    message: "Xóa thương hiệu",
                    description: "Xóa thành công!",
                });
                await loadBrands();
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
        if (
            pagination?.current &&
            pagination.current !== current
        )
            setCurrent(pagination.current);

        if (
            pagination?.pageSize &&
            pagination.pageSize !== pageSize
        )
            setPageSize(pagination.pageSize);
    };

    return (
        <>
            <Table
                columns={columns}
                dataSource={dataBrands}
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
            <UpdateBrandModal
                isModalUpdateOpen={isModalUpdateOpen}
                setIsModalUpdateOpen={setIsModalUpdateOpen}
                dataUpdate={dataUpdate}
                setDataUpdate={setDataUpdate}
                loadBrands={loadBrands}
            />

            {/* Modal Detail */}
            <ViewBrandDetail
                dataDetail={dataDetail}
                setDataDetail={setDataDetail}
                isDetailOpen={isDetailOpen}
                setIsDetailOpen={setIsDetailOpen}
            />
        </>
    );
};

export default BrandTable;
