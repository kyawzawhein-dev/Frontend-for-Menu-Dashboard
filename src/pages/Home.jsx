import { Button, Card } from "antd";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Card title="Welcome to Menu Dashboard">
      <p>Manage your restaurant menus with ease.</p>
      <Link to="/register"><Button type="primary">Get Started</Button></Link>
      <Link to="/login"><Button style={{ marginLeft: 8 }}>Login</Button></Link>
    </Card>
  );
}
