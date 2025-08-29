import { Form, Input, Button, Card, message } from "antd";
import { useAuth } from "../auth/AuthContext";

export default function Register() {
  const { register } = useAuth();

  const onFinish = async (values) => {
    try {
      await register(values.username, values.email, values.password);
    } catch {
      message.error("Registration failed");
    }
  };

  return (
    <Card title="Register" style={{ maxWidth: 400, margin: "0 auto" }}>
      <Form onFinish={onFinish}>
        <Form.Item label="Username" name="username" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Email" name="email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Password" name="password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>Create account</Button>
      </Form>
    </Card>
  );
}
