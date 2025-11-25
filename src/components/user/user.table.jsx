import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { notification, Popconfirm, Table } from 'antd';
import UpdateUserModel from './update.user.model';
import ViewUserDetail from './view.user.detail';
import { useState } from 'react';
import { deleteUserAPI } from '../../services/api.service';

const UserTable = (props) => {
    const { dataUsers, loadUsers, current, pageSize, total, setCurrent, setPageSize } = props;
    const [isModaleUpdateOpen, setIsModaleUpdateOpen] = useState(false);
    const [dataUpdate, setDataUpdate] = useState(null);
    const [dataDetail, setDataDetail] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const columns = [
        {
            title: "STT",
            render: (_, record, index) => (index + 1) + (current - 1) * pageSize
        },
        {
            title: 'Id',
            dataIndex: 'id',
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
            )
        },
        {
            title: 'Full Name',
            dataIndex: 'fullName',
        },
        {
            title: 'Email',
            dataIndex: 'username',
        },
        {
            title: 'Phone Number',
            dataIndex: 'phone',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <div style={{ display: "flex", gap: "20px" }}>
                    <EditOutlined
                        style={{ cursor: "pointer", color: "green" }}
                        onClick={() => {
                            setDataUpdate(record);
                            setIsModaleUpdateOpen(true);
                        }}
                    />
                    <Popconfirm
                        title="Delete User"
                        description="Are you sure?"
                        onConfirm={() => handleDeleteUser(record.id)}
                        okText="Yes"
                        cancelText="No"
                        placement="left"
                    >
                        <DeleteOutlined style={{ cursor: "pointer", color: "red" }} />
                    </Popconfirm>
                </div>
            )
        }
    ];

    const handleDeleteUser = async (id) => {
        try {
            const res = await deleteUserAPI(id);
            if (res.data) {
                notification.success({
                    message: "Delete User",
                    description: "Delete User Successful"
                });
                await loadUsers();
            } else {
                notification.error({
                    message: "Error Delete User",
                    description: JSON.stringify(res.message)
                });
            }
        } catch (error) {
            notification.error({
                message: "Error Delete User",
                description: error.response?.data?.message || error.message
            });
        }
    };

    const onChange = (pagination) => {
        if (pagination?.current && pagination.current !== current) setCurrent(pagination.current);
        if (pagination?.pageSize && pagination.pageSize !== pageSize) setPageSize(pagination.pageSize);
    };

    return (
        <>
            <Table
                columns={columns}
                dataSource={dataUsers}
                rowKey="id"
                pagination={{
                    current: current,
                    pageSize: pageSize,
                    showSizeChanger: true,
                    total: total,
                    showTotal: (total, range) => <div>{range[0]}-{range[1]} trên {total} rows</div>
                }}
                onChange={onChange}
            />
            <UpdateUserModel
                isModaleUpdateOpen={isModaleUpdateOpen}
                setisModaleUpdateOpen={setIsModaleUpdateOpen}
                dataUpdate={dataUpdate}
                setDataUpdate={setDataUpdate}
                loadUsers={loadUsers}
            />
            <ViewUserDetail
                dataDetail={dataDetail}
                setDataDetail={setDataDetail}
                isDetailOpen={isDetailOpen}
                setIsDetailOpen={setIsDetailOpen}
                loadUsers={loadUsers}
            />
        </>
    );
};

export default UserTable;
