// src/services/departments.ts
import type { Department, CreateDepartmentDto, UpdateDepartmentDto } from '../types';
import { mockDepartments } from '../utils/mockData';

// In-memory store (cloned from mockData)
let departmentsStore: Department[] = mockDepartments.map(d => ({ ...d }));

const delay = (ms = 300) => new Promise(res => setTimeout(res, ms));

export async function listDepartments(): Promise<Department[]> {
  await delay();
  return departmentsStore.slice();
}

export async function createDepartment(dto: CreateDepartmentDto): Promise<Department> {
  await delay();
  const newDept: Department = { id: Date.now(), ...dto };
  departmentsStore = [...departmentsStore, newDept];
  return newDept;
}

export async function updateDepartment(id: number, dto: UpdateDepartmentDto): Promise<Department | null> {
  await delay();
  let updated: Department | null = null;
  departmentsStore = departmentsStore.map(d => {
    if (d.id === id) {
      updated = { ...d, ...dto } as Department;
      return updated;
    }
    return d;
  });
  return updated;
}

export async function deleteDepartment(id: number): Promise<boolean> {
  await delay();
  const initial = departmentsStore.length;
  departmentsStore = departmentsStore.filter(d => d.id !== id);
  return departmentsStore.length < initial;
}

export function resetDepartmentsStore() {
  departmentsStore = mockDepartments.map(d => ({ ...d }));
}
