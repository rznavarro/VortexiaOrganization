import React, { useState } from 'react';
import { Plus, Target, Calendar, User, Trash2, Edit } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../UI/Modal';

interface GoalFormData {
  name: string;
  target: number;
  type: 'sales' | 'billing' | 'contacts' | 'meetings';
  deadline: string;
  assignedTo: string;
}

const SalesGoalsSection: React.FC = () => {
  const { state, dispatch } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<any>(null);
  const [formData, setFormData] = useState<GoalFormData>({
    name: '',
    target: 0,
    type: 'sales',
    deadline: '',
    assignedTo: 'Equipo',
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const calculateProgress = (goal: any) => {
    let current = 0;
    switch (goal.type) {
      case 'sales':
        current = state.metrics.sales;
        break;
      case 'billing':
        current = state.metrics.billing;
        break;
      case 'contacts':
        current = state.metrics.contacts;
        break;
      case 'meetings':
        current = state.metrics.meetings;
        break;
    }
    
    const percentage = Math.min((current / goal.target) * 100, 100);
    return { current, percentage };
  };

  const getStatusColor = (goal: any) => {
    const { percentage } = calculateProgress(goal);
    const isOverdue = new Date(goal.deadline) < new Date();
    
    if (percentage >= 100) return 'bg-green-500';
    if (isOverdue) return 'bg-red-500';
    return 'bg-blue-500';
  };

  const getStatusText = (goal: any) => {
    const { percentage } = calculateProgress(goal);
    const isOverdue = new Date(goal.deadline) < new Date();
    
    if (percentage >= 100) return 'Completada';
    if (isOverdue) return 'Atrasada';
    return 'En Progreso';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const goalData = {
      ...formData,
      id: editingGoal ? editingGoal.id : Date.now().toString(),
      current: 0,
      status: 'progress' as const,
    };

    if (editingGoal) {
      dispatch({ type: 'UPDATE_SALES_GOAL', payload: goalData });
    } else {
      dispatch({ type: 'ADD_SALES_GOAL', payload: goalData });
    }

    setIsModalOpen(false);
    setEditingGoal(null);
    setFormData({
      name: '',
      target: 0,
      type: 'sales',
      deadline: '',
      assignedTo: 'Equipo',
    });
  };

  const handleEdit = (goal: any) => {
    setFormData({
      name: goal.name,
      target: goal.target,
      type: goal.type,
      deadline: goal.deadline,
      assignedTo: goal.assignedTo,
    });
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_SALES_GOAL', payload: id });
  };

  const typeLabels = {
    sales: 'Ventas',
    billing: 'Facturación',
    contacts: 'Contactos',
    meetings: 'Reuniones',
  };

  const formatValue = (value: number, type: string) => {
    if (type === 'billing') return formatCurrency(value);
    return value.toLocaleString('es-CL');
  };

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Metas de Ventas
        </h1>
        <p className="text-gray-600">
          Gestiona y monitorea el progreso de tus objetivos
        </p>
      </div>

      {/* Goals Grid */}
      <div className="space-y-4 md:space-y-6 mb-20 md:mb-6">
        {state.salesGoals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Target size={48} className="text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-2">No hay metas definidas aún</p>
            <p className="text-gray-400">Crea tu primera meta para comenzar a hacer seguimiento</p>
          </div>
        ) : (
          state.salesGoals.map((goal) => {
            const { current, percentage } = calculateProgress(goal);
            const statusColor = getStatusColor(goal);
            const statusText = getStatusText(goal);

            return (
              <div
                key={goal.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div className="flex items-center space-x-3 mb-3 md:mb-0">
                    <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl">
                      <Target size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{goal.name}</h3>
                      <p className="text-sm text-gray-500">{typeLabels[goal.type]}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${statusColor}`}>
                      {statusText}
                    </span>
                    <button
                      onClick={() => handleEdit(goal)}
                      className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(goal.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">
                      Progreso: {formatValue(current, goal.type)} / {formatValue(goal.target, goal.type)}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${statusColor}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Goal Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-4 mb-2 md:mb-0">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>Vence: {new Date(goal.deadline).toLocaleDateString('es-CL')}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User size={14} />
                    <span>Asignado a: {goal.assignedTo}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-6 w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-40"
      >
        <Plus size={24} />
      </button>

      {/* Create/Edit Goal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingGoal(null);
          setFormData({
            name: '',
            target: 0,
            type: 'sales',
            deadline: '',
            assignedTo: 'Equipo',
          });
        }}
        title={editingGoal ? 'Editar Meta' : 'Crear Nueva Meta'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la Meta
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Ej: Meta de ventas del mes"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Meta
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="sales">Cantidad de Ventas</option>
              <option value="billing">Facturación</option>
              <option value="contacts">Contactos</option>
              <option value="meetings">Reuniones</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Valor Objetivo
            </label>
            <input
              type="number"
              min="1"
              required
              value={formData.target}
              onChange={(e) => setFormData({ ...formData, target: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder={formData.type === 'billing' ? '1000000' : '10'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha Límite
            </label>
            <input
              type="date"
              required
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Asignado a
            </label>
            <select
              value={formData.assignedTo}
              onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="Equipo">Todo el Equipo</option>
              <option value="PINO2024">Equipo PINO</option>
              <option value="LIZANA2024">Equipo LIZANA</option>
              <option value="Individual">Individual</option>
            </select>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setEditingGoal(null);
                setFormData({
                  name: '',
                  target: 0,
                  type: 'sales',
                  deadline: '',
                  assignedTo: 'Equipo',
                });
              }}
              className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all font-medium"
            >
              {editingGoal ? 'Actualizar Meta' : 'Crear Meta'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default SalesGoalsSection;