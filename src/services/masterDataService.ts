/**
 * Master Data API service (mock implementation for enterprise Finance System)
 * Replace with real API calls when backend is ready.
 */

import type {
  MasterDataItem,
  MasterDataCreatePayload,
  MasterDataUpdatePayload,
  MasterDataListParams,
  MasterDataListResponse,
} from '../types/masterData';

const MOCK_ITEMS: MasterDataItem[] = [
  {
    id: '1',
    code: 'CC-001',
    name: 'Operations',
    description: 'General operations and production cost center',
    status: 'Active',
    createdAt: '2025-01-15T08:00:00Z',
    updatedAt: '2025-02-01T10:30:00Z',
  },
  {
    id: '2',
    code: 'CC-002',
    name: 'Marketing',
    description: 'Marketing and brand activities',
    status: 'Active',
    createdAt: '2025-01-15T08:00:00Z',
  },
  {
    id: '3',
    code: 'CC-003',
    name: 'IT & Infrastructure',
    description: 'Information technology and systems',
    status: 'Active',
    createdAt: '2025-01-16T09:00:00Z',
    updatedAt: '2025-02-10T14:00:00Z',
  },
  {
    id: '4',
    code: 'CC-004',
    name: 'Human Resources',
    description: 'HR and talent management',
    status: 'Active',
    createdAt: '2025-01-16T09:00:00Z',
  },
  {
    id: '5',
    code: 'CC-005',
    name: 'Finance',
    description: 'Finance and accounting',
    status: 'Active',
    createdAt: '2025-01-17T08:30:00Z',
  },
  {
    id: '6',
    code: 'CC-006',
    name: 'Legacy Division',
    description: 'Deprecated cost center - do not use',
    status: 'Inactive',
    createdAt: '2024-06-01T08:00:00Z',
    updatedAt: '2025-01-20T11:00:00Z',
  },
  {
    id: '7',
    code: 'CC-007',
    name: 'R&D',
    description: 'Research and development',
    status: 'Active',
    createdAt: '2025-01-18T10:00:00Z',
  },
  {
    id: '8',
    code: 'CC-008',
    name: 'Sales',
    description: 'Sales and business development',
    status: 'Active',
    createdAt: '2025-01-18T10:00:00Z',
  },
];

let mockStore = [...MOCK_ITEMS];
let nextId = 9;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function filterAndSort(
  items: MasterDataItem[],
  params: MasterDataListParams
): { data: MasterDataItem[]; total: number } {
  let result = [...items];

  if (params.search?.trim()) {
    const q = params.search.trim().toLowerCase();
    result = result.filter(
      (i) =>
        i.code.toLowerCase().includes(q) ||
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
    );
  }

  if (params.status) {
    result = result.filter((i) => i.status === params.status);
  }

  const total = result.length;

  const sortField = params.sortField ?? 'code';
  const sortOrder = params.sortOrder ?? 'ascend';
  result.sort((a, b) => {
    const aVal = (a as Record<string, unknown>)[sortField] as string | number;
    const bVal = (b as Record<string, unknown>)[sortField] as string | number;
    const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    return sortOrder === 'ascend' ? cmp : -cmp;
  });

  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 10;
  const start = (page - 1) * pageSize;
  const data = result.slice(start, start + pageSize);

  return { data, total };
}

export const masterDataService = {
  async getList(params: MasterDataListParams): Promise<MasterDataListResponse> {
    await delay(300);
    const { data, total } = filterAndSort(mockStore, params);
    return {
      data,
      total,
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 10,
    };
  },

  async getById(id: string): Promise<MasterDataItem | null> {
    await delay(150);
    return mockStore.find((i) => i.id === id) ?? null;
  },

  async create(payload: MasterDataCreatePayload): Promise<MasterDataItem> {
    await delay(250);
    const exists = mockStore.some(
      (i) => i.code.toLowerCase() === payload.code.trim().toLowerCase()
    );
    if (exists) {
      throw new Error('A record with this code already exists.');
    }
    const now = new Date().toISOString();
    const newItem: MasterDataItem = {
      id: String(nextId++),
      code: payload.code.trim(),
      name: payload.name.trim(),
      description: payload.description.trim(),
      status: payload.status,
      createdAt: now,
      updatedAt: now,
    };
    mockStore = [...mockStore, newItem];
    return newItem;
  },

  async update(id: string, payload: MasterDataUpdatePayload): Promise<MasterDataItem> {
    await delay(250);
    const index = mockStore.findIndex((i) => i.id === id);
    if (index === -1) throw new Error('Record not found.');
    const otherWithCode = mockStore.some(
      (i) => i.id !== id && i.code.toLowerCase() === payload.code.trim().toLowerCase()
    );
    if (otherWithCode) throw new Error('A record with this code already exists.');
    const now = new Date().toISOString();
    const updated: MasterDataItem = {
      ...mockStore[index],
      code: payload.code.trim(),
      name: payload.name.trim(),
      description: payload.description.trim(),
      status: payload.status,
      updatedAt: now,
    };
    mockStore = [...mockStore.slice(0, index), updated, ...mockStore.slice(index + 1)];
    return updated;
  },

  async delete(id: string): Promise<void> {
    await delay(200);
    mockStore = mockStore.filter((i) => i.id !== id);
  },
};
