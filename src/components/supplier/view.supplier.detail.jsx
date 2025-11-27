/* eslint-disable react-hooks/set-state-in-effect */
import { Drawer } from "antd";
import { useEffect } from "react";

const ViewSupplierDetail = ({
    dataDetail,
    setDataDetail,
    isDetailOpen,
    setIsDetailOpen,
}) => {

    useEffect(() => {
        if (!isDetailOpen) {
            setDataDetail(null);
        }
    }, [isDetailOpen, setDataDetail]);

    return (
        <Drawer
            size="large"
            title="Supplier Details"
            open={isDetailOpen}
            onClose={() => {
                setDataDetail(null);
                setIsDetailOpen(false);
            }}
        >
            {dataDetail ? (
                <>
                    <p><b>ID:</b> {dataDetail.id}</p>
                    <p><b>Supplier Name:</b> {dataDetail.name}</p>
                    <p><b>Contact Name:</b> {dataDetail.contactName}</p>
                    <p><b>Phone:</b> {dataDetail.phone}</p>
                    <p><b>Email:</b> {dataDetail.email}</p>
                    <p><b>Address:</b> {dataDetail.address}</p>
                    <p><b>Created At:</b> {dataDetail.createdAt ? new Date(dataDetail.createdAt).toLocaleString("vi-VN") : ""}</p>
                    <p><b>Updated At:</b> {dataDetail.updatedAt ? new Date(dataDetail.updatedAt).toLocaleString("vi-VN") : ""}</p>
                </>
            ) : (
                <p>No Data</p>
            )}
        </Drawer>
    );
};

export default ViewSupplierDetail;
