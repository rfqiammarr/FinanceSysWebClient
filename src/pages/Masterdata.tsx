import React, { useState, useEffect, useCallback } from 'react';
import { ConfigProvider, message, Modal } from 'antd';
import AppLayout from '../components/Layout/AppLayout';
import MasterDataTable from '../components/Masterdata/MasterDataTable';
import MasterDataFormModal from '../components/Masterdata/MasterDataFormModal';
import { masterDataService } from '../services/masterDataService';
import type {
  MasterDataItem,
  MasterDataCreatePayload,
  MasterDataListParams,
} from '../types/masterData';

// Ant Design theme for corporate / enterprise look
const antdTheme = {
  token: {
    colorPrimary: '#2383e2',
    borderRadius: 6,
    colorBgContainer: '#ffffff',
  },
  components: {
    Table: {
      headerBg: '#fafafa',
    },
  },
};

export default function Masterdata() {
  const [data, setData] = useState<MasterDataItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState<string>('code');
  const [sortOrder, setSortOrder] = useState<'ascend' | 'descend' | null>('ascend');
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<MasterDataItem | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const params: MasterDataListParams = {
        page,
        pageSize,
        sortField,
        sortOrder: sortOrder ?? undefined,
        search: search || undefined,
      };
      const res = await masterDataService.getList(params);
      setData(res.data);
      setTotal(res.total);
    } catch (err) {
      message.error(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, sortField, sortOrder, search]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const handlePageChange = (newPage: number, newPageSize: number) => {
    setPage(newPage);
    setPageSize(newPageSize);
  };

  const handleSortChange = (field: string, order: 'ascend' | 'descend' | null) => {
    setSortField(field);
    setSortOrder(order);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleAdd = () => {
    setEditingRecord(null);
    setModalOpen(true);
  };

  const handleEdit = (record: MasterDataItem) => {
    setEditingRecord(record);
    setModalOpen(true);
  };

  const handleDelete = (record: MasterDataItem) => {
    Modal.confirm({
      title: 'Confirm Delete',
      content: (
        <>
          Are you sure you want to delete <strong>{record.name}</strong> ({record.code})? This action cannot be undone.
        </>
      ),
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          await masterDataService.delete(record.id);
          message.success('Record deleted successfully');
          fetchList();
        } catch (err) {
          message.error(err instanceof Error ? err.message : 'Failed to delete');
        }
      },
    });
  };

  const handleSubmit = async (values: MasterDataCreatePayload) => {
    setSubmitLoading(true);
    try {
      if (editingRecord) {
        await masterDataService.update(editingRecord.id, values);
        message.success('Record updated successfully');
      } else {
        await masterDataService.create(values);
        message.success('Record created successfully');
      }
      setModalOpen(false);
      setEditingRecord(null);
      fetchList();
    } catch (err) {
      message.error(err instanceof Error ? err.message : 'Operation failed');
      throw err;
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingRecord(null);
  };

  return (
    <AppLayout>
      <div className="page-container" style={{ paddingTop: 24, paddingBottom: 24 }}>
        <h1
          style={{
            marginBottom: 24,
            fontWeight: 700,
            fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
            letterSpacing: '-0.02em',
            color: 'var(--color-text, #37352f)',
          }}
        >
          Master Data
        </h1>
        <p
          style={{
            marginBottom: 24,
            color: 'var(--color-text-secondary, #6f6e6b)',
            fontSize: 14,
          }}
        >
          Cost Centers – manage codes and descriptions for accounting and budgeting.
        </p>

        <ConfigProvider theme={antdTheme}>
          <MasterDataTable
            dataSource={data}
            loading={loading}
            pagination={{ current: page, pageSize, total }}
            onPageChange={handlePageChange}
            onSortChange={handleSortChange}
            onSearch={handleSearch}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <MasterDataFormModal
            open={modalOpen}
            title={editingRecord ? 'Edit Cost Center' : 'Add Cost Center'}
            initialValues={editingRecord}
            loading={submitLoading}
            onClose={handleCloseModal}
            onSubmit={handleSubmit}
          />
        </ConfigProvider>
      </div>
    </AppLayout>
  );
}
