// src/components/DepartmentCard.tsx
import type { Department } from '../types';

interface DepartmentCardProps {
  department: Department;
  onEdit?: (dept: Department) => void;
  onDelete?: (id: number) => void;
}

function DepartmentCard({ department, onEdit, onDelete }: DepartmentCardProps) {
  const { id, nombre, encargado, cantidadEmpleados, presupuesto, ubicacion, estado } = department;

  return (
    <div style={{
      border: '1px solid #e2e8f0', borderRadius: 8, padding: 12, background: 'white',
      display: 'flex', flexDirection: 'column', gap: 8, minWidth: 240
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 16 }}>{nombre}</h3>
          <p style={{ margin: '6px 0 0', color: '#475569', fontSize: 13 }}>{encargado} · {ubicacion}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700, color: '#1e293b' }}>{cantidadEmpleados}</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>Empleados</div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, color: '#475569' }}>Presupuesto: ${presupuesto.toLocaleString()}</div>
        <div style={{ padding: '4px 8px', borderRadius: 12, background: estado === 'activo' ? '#dcfce7' : '#fee2e2', fontSize: 12 }}>
          {estado}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button onClick={() => onEdit?.(department)} style={{ flex: 1, padding: '8px 10px', background: '#f1f5f9', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          Editar
        </button>
        <button onClick={() => onDelete?.(id)} style={{ padding: '8px 10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default DepartmentCard;
