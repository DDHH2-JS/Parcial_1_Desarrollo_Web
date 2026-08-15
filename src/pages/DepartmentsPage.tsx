// src/pages/DepartmentsPage.tsx
import { useState, useEffect, useCallback } from 'react';
import type { Department, CreateDepartmentDto, UpdateDepartmentDto } from '../types';
import { listDepartments, createDepartment, updateDepartment, deleteDepartment } from '../services/departments';
import StatsBadge from '../components/StatsBadge';
import FormField from '../components/FormField';
import DepartmentCard from '../components/DepartmentCard';

function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  // Filters and search
  const [search, setSearch] = useState<string>('');
  const [filterState, setFilterState] = useState<'activo' | 'inactivo' | ''>('');

  // Form state
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editing, setEditing] = useState<Department | null>(null);
  const [nombre, setNombre] = useState<string>('');
  const [encargado, setEncargado] = useState<string>('');
  const [cantidadEmpleados, setCantidadEmpleados] = useState<number>(0);
  const [presupuesto, setPresupuesto] = useState<number>(0);
  const [ubicacion, setUbicacion] = useState<string>('');
  const [estado, setEstado] = useState<'activo' | 'inactivo'>('activo');

  const load = useCallback(async () => {
    setLoading(true);
    const items = await listDepartments();
    setDepartments(items);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const total = departments.length;
  const activos = departments.filter(d => d.estado === 'activo').length;
  const inactivos = departments.filter(d => d.estado === 'inactivo').length;

  const filtered = departments.filter(d => {
    const matchesSearch = d.nombre.toLowerCase().includes(search.toLowerCase());
    const matchesState = !filterState || d.estado === filterState;
    return matchesSearch && matchesState;
  });

  const handleStartCreate = () => {
    setEditing(null);
    setNombre(''); setEncargado(''); setCantidadEmpleados(0); setPresupuesto(0); setUbicacion(''); setEstado('activo');
    setShowForm(true);
  };

  const handleEdit = (dept: Department) => {
    setEditing(dept);
    setNombre(dept.nombre);
    setEncargado(dept.encargado);
    setCantidadEmpleados(dept.cantidadEmpleados);
    setPresupuesto(dept.presupuesto);
    setUbicacion(dept.ubicacion);
    setEstado(dept.estado);
    setShowForm(true);
  };

  const resetForm = () => {
    setEditing(null);
    setNombre(''); setEncargado(''); setCantidadEmpleados(0); setPresupuesto(0); setUbicacion(''); setEstado('activo');
    setShowForm(false);
  };

  const handleSave = async () => {
    if (!nombre.trim()) return alert('El nombre es obligatorio');
    setSaving(true);
    try {
      if (editing) {
        const dto: UpdateDepartmentDto = { nombre, encargado, cantidadEmpleados, presupuesto, ubicacion, estado };
        const updated = await updateDepartment(editing.id, dto);
        if (updated) setDepartments(prev => prev.map(p => p.id === updated.id ? updated! : p));
      } else {
        const dto: CreateDepartmentDto = { nombre, encargado, cantidadEmpleados, presupuesto, ubicacion, estado };
        const created = await createDepartment(dto);
        setDepartments(prev => [...prev, created]);
      }
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este departamento?')) return;
    setLoading(true);
    const ok = await deleteDepartment(id);
    if (ok) setDepartments(prev => prev.filter(d => d.id !== id));
    setLoading(false);
  };

  return (
    <div style={{ padding: 16 }}>
      <div style={{ marginBottom: 12 }}>
        <h2 style={{ margin: 0, color: '#1e293b' }}>Gestión de Departamentos</h2>
        <p style={{ margin: '6px 0 0', color: '#64748b' }}>{filtered.length} de {departments.length} departamentos</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
        <StatsBadge label="Total" value={total} color="#2563eb" />
        <StatsBadge label="Activos" value={activos} color="#16a34a" />
        <StatsBadge label="Inactivos" value={inactivos} color="#d44444" />
        <div style={{ marginLeft: 'auto' }}>
          <button onClick={handleStartCreate} style={{ padding: '8px 12px', background: '#1e40af', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>+ Nuevo departamento</button>
        </div>
      </div>

      {/* Filtros */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12, background: 'white', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
        <FormField label="Buscar" style={{ flex: '1 1 220px' }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre..." style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1', width: '100%' }} />
        </FormField>

        <FormField label="Estado" style={{ minWidth: 160 }}>
          <select value={filterState} onChange={e => setFilterState(e.target.value as any)} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }}>
            <option value="">Todos</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </FormField>

        {(search || filterState) && (
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button onClick={() => { setSearch(''); setFilterState(''); }} style={{ padding: '8px 12px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 6 }}>Limpiar</button>
          </div>
        )}
      </div>

      {/* Formulario */}
      {showForm && (
        <div style={{ marginBottom: 12, background: 'white', padding: 12, borderRadius: 8, border: '1px solid #bfdbfe' }}>
          <p style={{ margin: 0, marginBottom: 8, fontWeight: 700 }}> {editing ? 'Editar departamento' : 'Nuevo departamento'}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            <FormField label="Nombre *">
              <input value={nombre} onChange={e => setNombre(e.target.value)} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }} />
            </FormField>
            <FormField label="Encargado *">
              <input value={encargado} onChange={e => setEncargado(e.target.value)} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }} />
            </FormField>
            <FormField label="Cantidad de empleados">
              <input type="number" value={cantidadEmpleados} onChange={e => setCantidadEmpleados(Number(e.target.value))} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }} />
            </FormField>
            <FormField label="Presupuesto">
              <input type="number" value={presupuesto} onChange={e => setPresupuesto(Number(e.target.value))} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }} />
            </FormField>
            <FormField label="Ubicación">
              <input value={ubicacion} onChange={e => setUbicacion(e.target.value)} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }} />
            </FormField>
            <FormField label="Estado">
              <select value={estado} onChange={e => setEstado(e.target.value as 'activo'|'inactivo')} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }}>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </FormField>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={handleSave} disabled={saving} style={{ padding: '8px 12px', background: '#16a34a', color: 'white', border: 'none', borderRadius: 6 }}>{saving ? 'Guardando...' : 'Guardar'}</button>
            <button onClick={resetForm} style={{ padding: '8px 12px', background: '#e2e8f0', border: 'none', borderRadius: 6 }}>Cancelar</button>
          </div>
        </div>
      )}

      {/* Estado de carga */}
      {loading && (
        <div style={{ textAlign: 'center', padding: 24, color: '#64748b' }}>Cargando departamentos...</div>
      )}

      {/* Sin resultados */}
      {!loading && filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 24, color: '#64748b' }}>No se encontraron departamentos con los filtros aplicados.</div>
      )}

      {/* Lista de tarjetas (responsive) */}
      {!loading && filtered.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {filtered.map(d => (
            <DepartmentCard key={d.id} department={d} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

export default DepartmentsPage;
