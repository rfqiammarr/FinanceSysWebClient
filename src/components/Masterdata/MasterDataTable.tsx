import React from 'react';
import { Table, Button, Space, Tag, Input } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import type { MasterDataItem } from '../../types/masterData';

const { Search } = Input;

export interface MasterDataTableProps {
  dataSource: MasterDataItem[];
  loading: boolean;
  pagination: {
    current: number;
    pageSize: number;
    total: number;
  };
  onPageChange: (page: number, pageSize: number) => void;
  onSortChange: (field: string, order: 'ascend' | 'descend' | null) => void;
  onSearch: (value: string) => void;
  onAdd: () => void;
  onEdit: (record: MasterDataItem) => void;
  onDelete: (record: MasterDataItem) => void;
}

export default function MasterDataTable({
  dataSource,
  loading,
  pagination,
  onPageChange,
  onSortChange,
  onSearch,
  onAdd,
  onEdit,
  onDelete,
}: MasterDataTableProps) {
  const columns: ColumnsType<MasterDataItem> = [
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
      sorter: true,
      width: 120,
      render: (text: string) => <span style={{ fontWeight: 600 }}>{text}</span>,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: true,
      ellipsis: true,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      sorter: true,
      render: (status: string) => (
        <Tag color={status === 'Active' ? 'green' : 'default'}>{status}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            Edit
          </Button>
          <Button
            type="link"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 1px 2px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
      <div style={{ padding: 16, borderBottom: '1px solid #f0f0f0', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <Search
          placeholder="Search by code, name or description"
          allowClear
          onSearch={onSearch}
          style={{ width: 280 }}
          enterButton={<SearchOutlined />}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          Add New
        </Button>
      </div>
      <Table<MasterDataItem>
        rowKey="id"
        columns={columns}
        dataSource={dataSource}
        loading={loading}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `Total ${total} records`,
          pageSizeOptions: ['5', '10', '20', '50'],
          onChange: onPageChange,
        }}
        onChange={(_, __, sorter) => {
          const order = Array.isArray(sorter) ? sorter[0] : sorter;
          const field = order?.field as string | undefined;
          const orderVal = order?.order as 'ascend' | 'descend' | null;
          if (field) onSortChange(field, orderVal ?? null);
        }}
        scroll={{ x: 700 }}
        size="middle"
      />
    </div>
  );
}
