/* eslint-disable react-hooks/set-state-in-effect */
import { message, Avatar, Input, Dropdown, Spin } from 'antd';
import { UserOutlined, SearchOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/auth.context';
import { logoutAPI } from '../../services/api.service';
import "./Header.css";

const Header = () => {
    const [current, setCurrent] = useState('/');
    const { user, setUser } = useContext(AuthContext);
    const [loadingUser, setLoadingUser] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    // Load user từ localStorage
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser && !user) {
            setUser(JSON.parse(storedUser));
        }
        setLoadingUser(false);
    }, [setUser, user]);

    // Highlight menu hiện tại dựa trên path
    useEffect(() => {
        setCurrent(location.pathname === '/' ? '/' : location.pathname);
    }, [location]);

    const handleLogout = async () => {
        const res = await logoutAPI();
        if (res?.data) {
            localStorage.removeItem("access_token");
            localStorage.removeItem("user");
            setUser(null);
            message.success("Logout successful");
            navigate("/");
        }
    };

    const navLinks = [
        { label: "Home", path: "/" },
        { label: "Product", path: "/product" },
        { label: "News", path: "/news" },
        { label: "About", path: "/about" },
    ];

    const userMenuItems = [
        { label: <Link to="/profile">Thông tin người dùng</Link>, key: 'profile' },
        { label: <Link to="/orders">Lịch sử mua hàng</Link>, key: 'history' },
        { type: 'divider' },
        { label: <span onClick={handleLogout}>Logout</span>, key: 'logout' }
    ];

    return (
        <div className="header-container">
            {/* LINE 1 */}
            <div className="header-top">
                <div className="top-left">SĐT: 0987654321</div>
                <div className="top-right">554/29 Cộng Hòa, Quận Tân Bình, TP Hồ Chí Minh</div>
            </div>

            {/* LINE 2 */}
            <div className="header-cen">
                <div className="header-left">
                    <Link to="/" className="logo">Tech Zone</Link>
                </div>

                <div className="header-right">
                    <Input
                        className="search-box"
                        placeholder="Search..."
                        prefix={<SearchOutlined />}
                    />

                    {/* CART */}
                    <div className="cart-icon">
                        <ShoppingCartOutlined />
                        <span className="cart-count">3</span>
                    </div>

                    {/* LOGIN / USER */}
                    {loadingUser ? (
                        <Spin size="small" />
                    ) : !user?.id ? (
                        <Link className="login-btn" to="/login">
                            Đăng nhập / Đăng ký
                        </Link>
                    ) : (
                        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
                            <div className="user-dropdown">
                                <Avatar icon={<UserOutlined />} />
                                <span className="username">{user.username}</span>
                            </div>
                        </Dropdown>
                    )}
                </div>
            </div>

            {/* LINE 3 - Navigation đơn giản */}
            <div className="header-bottom">
                <div className="top-menu">
                    {navLinks.map(link => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`menu-link ${current === link.path ? 'active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Header;
