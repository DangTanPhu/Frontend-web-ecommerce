/* eslint-disable react-hooks/set-state-in-effect */
// src/components/user/User.jsx
import React, { useState, useEffect } from "react";
import { message } from "antd";
import { fetchAllUserAPI } from "../../services/api.service";
import UserTable from "../../components/user/user.table";

const User = () => {
  const [dataUsers, setDataUsers] = useState([]);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  const loadUsers = async () => {
    try {
      const res = await fetchAllUserAPI(current, pageSize);
      setDataUsers(res.data || []); // tùy API, nếu API trả về res.data.data thì dùng res.data.data
      setTotal(res.data?.length || res.data?.total || 0);
    } catch (error) {
      message.error(error?.response?.data?.message || "Error fetching users");
    }
  };

  useEffect(() => {
    loadUsers();
  }, [current, pageSize]);

  return (
    <>
      <h3>Quản lý người dùng</h3>
      <UserTable
        dataUsers={dataUsers}
        loadUsers={loadUsers}
        current={current}
        pageSize={pageSize}
        total={total}
        setCurrent={setCurrent}
        setPageSize={setPageSize}
      /></>
      
  );
};

export default User;
