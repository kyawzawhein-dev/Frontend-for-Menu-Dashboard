import { Form, Input, InputNumber, Switch, Button } from "antd";
import { useState } from "react";
import { useEffect } from "react";

export default function MenuForm({ initial, onSubmit, onCancel }) {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await onSubmit(values);
      form.resetFields(); // 👈 clear form after successful submit
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form layout="vertical" initialValues={initial || { available: true }} onFinish={onFinish}>
      <Form.Item label="Name" name="name" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item label="Price" name="price" rules={[{ required: true }]}>
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item label="Category" name="category" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item label="Description" name="description">
        <Input.TextArea rows={3} />
      </Form.Item>
      <Form.Item label="Available" name="available" valuePropName="checked">
        <Switch />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          Save
        </Button>
        <Button onClick={onCancel} style={{ marginLeft: 8 }}>Cancel</Button>
      </Form.Item>
    </Form>
  );
}
