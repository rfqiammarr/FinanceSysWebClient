/**
 * Master Data types for enterprise Finance System
 */

export type MasterDataStatus = 'Active' | 'Inactive';

export interface MasterDataItem {
  id: string;
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface MasterDataCreatePayload {
  code: string;
  name: string;
  description: string;
  status: MasterDataStatus;
}

export interface MasterDataUpdatePayload extends MasterDataCreatePayload {}

export interface MasterDataListParams {
  page?: number;
  pageSize?: number;
  sortField?: string;
  sortOrder?: 'ascend' | 'descend';
  search?: string;
  status?: MasterDataStatus;
}

export interface MasterDataListResponse {
  data: MasterDataItem[];
  total: number;
  page: number;
  pageSize: number;
}
