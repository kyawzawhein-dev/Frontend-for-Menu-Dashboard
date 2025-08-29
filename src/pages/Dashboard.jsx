import { useEffect, useState } from "react";
import { Table, Button, Modal, message, Input, Select } from "antd";
import api from "../api/api";
import MenuForm from "../components/MenuForm";

export default function Dashboard() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showCreate, setShowCreate] = useState(false);

  const fetchMenus = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/menus");
      setMenus(data);
    } catch {
      message.error("Failed to load menus");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMenus(); }, []);

  const handleCreate = async (values) => {
    await api.post("/menus", values);
    setShowCreate(false);
    fetchMenus();
  };

  const handleUpdate = async (values) => {
    await api.put(`/menus/${editing._id}`, values);
    setEditing(null);
    fetchMenus();
  };

  const handleDelete = async (id) => {
    await api.delete(`/menus/${id}`);
    fetchMenus();
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Category", dataIndex: "category" },
    { title: "Price", dataIndex: "price", render: (v) => `$${v.toFixed(2)}` },
    { title: "Available", dataIndex: "available", render: (v) => (v ? "Yes" : "No") },
    {
      title: "Actions",
      render: (_, record) => (
        <>
          <Button onClick={() => setEditing(record)}>Edit</Button>
          <Button danger onClick={() => handleDelete(record._id)} style={{ marginLeft: 8 }}>
            Delete
          </Button>
        </>
      )
    }
  ];

  return (
    <div>
      <Button type="primary" onClick={() => setShowCreate(true)}>+ New Item</Button>
      <Table dataSource={menus} columns={columns} rowKey="_id" loading={loading} style={{ marginTop: 16 }} />

      <Modal open={showCreate} title="Create Menu" footer={null} onCancel={() => setShowCreate(false)}>
        <MenuForm onSubmit={handleCreate} onCancel={() => setShowCreate(false)} />
      </Modal>

      <Modal open={!!editing} title="Edit Menu" footer={null} onCancel={() => setEditing(null)}>
        {editing && <MenuForm initial={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} />}
      </Modal>
    </div>
  );
}
