import { Form, Input, Button, Card, message } from "antd";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();

  const onFinish = async (values) => {
    try {
      await login(values.email, values.password);
    } catch (err) {
      message.error("Login failed");
    }
  };

  return (
    <Card title="Login" style={{ maxWidth: 400, margin: "0 auto" }}>
      <Form onFinish={onFinish}>
        <Form.Item label="Email" name="email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Password" name="password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>Login</Button>
      </Form>
    </Card>
  );
}
