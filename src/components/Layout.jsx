import { Layout as AntLayout, Menu } from "antd";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const { Header, Content, Footer } = AntLayout;

export default function Layout({ children }) {
  const { isAuthed, logout } = useAuth();

  return (
    <AntLayout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ color: "white", fontWeight: "bold", fontSize: 18 }}>
          🍽️ Menu Admin
        </div>
        <Menu theme="dark" mode="horizontal" selectable={false}>
          {!isAuthed ? (
            <>
              <Menu.Item key="login"><Link to="/login">Login</Link></Menu.Item>
              <Menu.Item key="register"><Link to="/register">Register</Link></Menu.Item>
            </>
          ) : (
            <Menu.Item key="logout" onClick={logout}>Logout</Menu.Item>
          )}
        </Menu>
      </Header>
      <Content style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
        {children}
      </Content>
      <Footer style={{ textAlign: "center" }}>MERN Menu Dashboard ©2025</Footer>
    </AntLayout>
  );
}
