import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { notification, Popconfirm, Table } from "antd";
import { useState } from "react";
import { deleteSupplierAPI } from "../../services/api.service";
import UpdateSupplierModal from "./update.supplier.model";
import ViewSupplierDetail from "./view.supplier.detail";

const SupplierTable = (props) => {
    const {
        dataSuppliers,
        loadSuppliers,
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
            title: "Tên nhà cung cấp",
            dataIndex: "name",
        },
        {
            title: "Tên liên hệ",
            dataIndex: "contactName",
        },
        {
            title: "Số điện thoại",
            dataIndex: "phone",
        },
        {
            title: "Email",
            dataIndex: "email",
        },
        {
            title: "Địa chỉ",
            dataIndex: "address",
        },
        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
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
                        title="Xóa nhà cung cấp?"
                        description="Bạn có chắc chắn muốn xóa?"
                        onConfirm={() => handleDeleteSupplier(record.id)}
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

    const handleDeleteSupplier = async (id) => {
        try {
            const res = await deleteSupplierAPI(id);
            if (res.data) {
                notification.success({
                    message: "Xóa nhà cung cấp",
                    description: "Xóa thành công!",
                });
                await loadSuppliers();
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
                dataSource={dataSuppliers}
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
            <UpdateSupplierModal
                isModalUpdateOpen={isModalUpdateOpen}
                setIsModalUpdateOpen={setIsModalUpdateOpen}
                dataUpdate={dataUpdate}
                setDataUpdate={setDataUpdate}
                loadSuppliers={loadSuppliers}
            />

            {/* Modal Detail */}
            <ViewSupplierDetail
                dataDetail={dataDetail}
                setDataDetail={setDataDetail}
                isDetailOpen={isDetailOpen}
                setIsDetailOpen={setIsDetailOpen}
            />
        </>
    );
};

export default SupplierTable;
