import React, { useEffect } from 'react';
import { Modal, Form, Input, Select } from 'antd';
import type { MasterDataItem, MasterDataCreatePayload, MasterDataStatus } from '../../types/masterData';

const { TextArea } = Input;

export interface MasterDataFormModalProps {
  open: boolean;
  title: string;
  initialValues?: MasterDataItem | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (values: MasterDataCreatePayload) => Promise<void>;
}

const statusOptions: { value: MasterDataStatus; label: string }[] = [
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' },
];

export default function MasterDataFormModal({
  open,
  title,
  initialValues,
  loading = false,
  onClose,
  onSubmit,
}: MasterDataFormModalProps) {
  const [form] = Form.useForm<MasterDataCreatePayload>();

  useEffect(() => {
    if (open) {
      if (initialValues) {
        form.setFieldsValue({
          code: initialValues.code,
          name: initialValues.name,
          description: initialValues.description,
          status: initialValues.status,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, initialValues, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      await onSubmit(values);
      form.resetFields();
      onClose();
    } catch (e) {
      // validation or submit error – Form will show errors
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={title}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={loading}
      destroyOnClose
      width={520}
      okText="Submit"
      cancelText="Cancel"
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark
      >
        <Form.Item
          name="code"
          label="Code"
          rules={[
            { required: true, message: 'Code is required' },
            { max: 50, message: 'Code must be at most 50 characters' },
          ]}
        >
          <Input placeholder="e.g. CC-001" disabled={!!initialValues} />
        </Form.Item>

        <Form.Item
          name="name"
          label="Name"
          rules={[
            { required: true, message: 'Name is required' },
            { max: 200, message: 'Name must be at most 200 characters' },
          ]}
        >
          <Input placeholder="Cost center name" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[{ max: 500, message: 'Description must be at most 500 characters' }]}
        >
          <TextArea rows={3} placeholder="Optional description" />
        </Form.Item>

        <Form.Item
          name="status"
          label="Status"
          rules={[{ required: true, message: 'Status is required' }]}
          initialValue="Active"
        >
          <Select options={statusOptions} placeholder="Select status" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
