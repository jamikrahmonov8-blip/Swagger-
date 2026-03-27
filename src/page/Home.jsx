import React, { useState, useEffect } from 'react';
import { Modal, Input, Button, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import axios from 'axios';

const url = 'http://37.27.29.18:8001/api/categories';

function Home() {
  const [data, setData] = useState([]);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');

  async function get() {
    try {
      const res = await axios.get(url);
      setData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => { get() }, []);

  const onAdd = async () => {
    try {
      await axios.post(url, { name });
      setAddOpen(false);
      setName('');
      get();
    } catch (err) {
      console.error(err);
    }
  };

  const onEdit = async () => {
    try {
      await axios.put(`${url}/${editId}`, { name });
      setEditOpen(false);
      setName('');
      get();
    } catch (err) {
      console.error(err);
    }
  };

  const onDel = async (id) => {
    try {
      await axios.delete(`${url}?id=${id}`);
      get();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={() => { setName(''); setAddOpen(true); }} 
            className="bg-blue-600"
          >
            Add
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.map((i) => (
            <div key={i.id} className="bg-white p-4 rounded-xl border flex justify-between items-center hover:shadow-sm">
              <div className="overflow-hidden">
                <div className="text-[10px] text-gray-400 font-mono">ID: {i.id}</div>
                <div className="font-semibold text-gray-700 truncate">{i.name}</div>
              </div>
              <div className="flex shrink-0">
                <Button 
                  type="text" 
                  icon={<EditOutlined className="text-blue-500" />} 
                  onClick={() => { setEditId(i.id); setName(i.name); setEditOpen(true); }} 
                />
                <Popconfirm title="Del?" onConfirm={() => onDel(i.id)}>
                  <Button type="text" icon={<DeleteOutlined className="text-red-500" />} />
                </Popconfirm>
              </div>
            </div>
          ))}
        </div>

        <Modal title="New" open={addOpen} onOk={onAdd} onCancel={() => setAddOpen(false)} >
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="mt-4" />
        </Modal>

        <Modal title="Edit" open={editOpen} onOk={onEdit} onCancel={() => setEditOpen(false)}>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="mt-4" />
        </Modal>
      </div>
    </div>
  );
}

export default Home;