/* eslint-disable react-hooks/set-state-in-effect */
import { Input, Modal, notification } from "antd";
import { useEffect, useState } from "react";
import { updateUserAPI } from "../../services/api.service";
const UpdateUserModel = (props) => {
    const [fullName, setFullName] = useState("")
    const [id, setId] = useState("")

    const [phone, setPhone] = useState("")
    const { isModaleUpdateOpen, setisModaleUpdateOpen, dataUpdate, setDataUpdate, loadUsers } = props
    useEffect(() => {
        if (dataUpdate) {
            setFullName(dataUpdate.fullName);
            setId(dataUpdate._id);
            setPhone(dataUpdate.phone);
        }
    }, [dataUpdate])
    const handleSubmitBtn = async () => {
        const res = await updateUserAPI(id, fullName, phone);
        if (res.data) {
            notification.success({
                message: "Update User!",
                description: "Update A User Successful"
            })
            resetAndCloseModal();
            await loadUsers();
        } else {
            notification.error({
                message: "Erorr Update User!",
                description: JSON.stringify(res.message)
            })
        }
    }
    const resetAndCloseModal = () => {
        setisModaleUpdateOpen(false)
        setFullName("");
        setId("");
        setPhone("");
        setDataUpdate(null)
    }

    return (
        <Modal
            title="Update A User"
            open={isModaleUpdateOpen}
            onOk={() => { handleSubmitBtn() }}
            onCancel={() => { resetAndCloseModal() }}
            maskClosable={false}
            okText={"SAVE"}
        >
            <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
                <div>
                    <span>Id</span>
                    <Input
                        value={id}
                        disabled
                    />
                </div>
                <div>
                    <span>FullName</span>
                    <Input
                        value={fullName}
                        onChange={(event) => { setFullName(event.target.value) }}
                    />
                </div>
                <div>
                    <span>Phone Number</span>
                    <Input
                        value={phone}
                        onChange={(event) => { setPhone(event.target.value) }}
                    />
                </div>

            </div>
        </Modal>
    )
}
export default UpdateUserModel;