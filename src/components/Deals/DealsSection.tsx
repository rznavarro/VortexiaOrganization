import React, { useState } from 'react';
import { Plus, Eye, Download, Trash2, DollarSign } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../UI/Modal';

interface DealFormData {
  billing: number;
  profits: number;
  expenses: number;
  sales: number;
}

const DealsSection: React.FC = () => {
  const { state, dispatch } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingDeal, setViewingDeal] = useState<any>(null);
  const [formData, setFormData] = useState<DealFormData>({
    billing: 0,
    profits: 0,
    expenses: 0,
    sales: 0,
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newDeal = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
      createdBy: state.user?.name || 'Usuario',
    };

    dispatch({ type: 'ADD_DEAL', payload: newDeal });
    setIsModalOpen(false);
    setFormData({ billing: 0, profits: 0, expenses: 0, sales: 0 });
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_DEAL', payload: id });
  };

  const handleDownload = (deal: any) => {
    const data = `Deal de Ventas
Fecha: ${new Date(deal.createdAt).toLocaleDateString('es-CL')}
Creado por: ${deal.createdBy}

Facturación: ${formatCurrency(deal.billing)}
Ganancia: ${formatCurrency(deal.profits)}
Gastos: ${formatCurrency(deal.expenses)}
Cantidad de Ventas: ${deal.sales}`;

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deal-${deal.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Deals de Ventas
        </h1>
        <p className="text-gray-600">
          Gestiona tus deals y transacciones comerciales
        </p>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-20 md:mb-6">
        {state.deals.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
            <DollarSign size={48} className="text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-2">No hay deals aún</p>
            <p className="text-gray-400">Crea tu primer deal para comenzar</p>
          </div>
        ) : (
          state.deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                  <DollarSign size={20} className="text-white" />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setViewingDeal(deal)}
                    className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => handleDownload(deal)}
                    className="p-2 text-gray-400 hover:text-green-500 transition-colors"
                  >
                    <Download size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(deal.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">
                  Deal #{deal.id.slice(-4)}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Facturación: <span className="font-medium text-green-600">{formatCurrency(deal.billing)}</span></p>
                  <p>Ganancia: <span className="font-medium text-blue-600">{formatCurrency(deal.profits)}</span></p>
                  <p>Gastos: <span className="font-medium text-red-600">{formatCurrency(deal.expenses)}</span></p>
                  <p>Ventas: <span className="font-medium">{deal.sales}</span></p>
                </div>
                <p className="text-xs text-gray-400 mt-3">
                  {new Date(deal.createdAt).toLocaleDateString('es-CL')} • {deal.createdBy}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-6 w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-40"
      >
        <Plus size={24} />
      </button>

      {/* Create Deal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear Nuevo Deal"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Facturación ($)
            </label>
            <input
              type="number"
              min="0"
              step="1000"
              value={formData.billing}
              onChange={(e) => setFormData({ ...formData, billing: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ganancia ($)
            </label>
            <input
              type="number"
              min="0"
              step="1000"
              value={formData.profits}
              onChange={(e) => setFormData({ ...formData, profits: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gastos ($)
            </label>
            <input
              type="number"
              min="0"
              step="1000"
              value={formData.expenses}
              onChange={(e) => setFormData({ ...formData, expenses: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cantidad de Ventas
            </label>
            <input
              type="number"
              min="0"
              value={formData.sales}
              onChange={(e) => setFormData({ ...formData, sales: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all font-medium"
            >
              Crear Deal
            </button>
          </div>
        </form>
      </Modal>

      {/* View Deal Modal */}
      <Modal
        isOpen={!!viewingDeal}
        onClose={() => setViewingDeal(null)}
        title={`Deal #${viewingDeal?.id.slice(-4)}`}
      >
        {viewingDeal && (
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="font-medium text-gray-900 mb-3">Detalles del Deal</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Facturación:</span>
                  <span className="font-medium text-green-600">{formatCurrency(viewingDeal.billing)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Ganancia:</span>
                  <span className="font-medium text-blue-600">{formatCurrency(viewingDeal.profits)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gastos:</span>
                  <span className="font-medium text-red-600">{formatCurrency(viewingDeal.expenses)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Ventas:</span>
                  <span className="font-medium">{viewingDeal.sales}</span>
                </div>
              </div>
            </div>
            
            <div className="text-xs text-gray-500 text-center">
              Creado el {new Date(viewingDeal.createdAt).toLocaleDateString('es-CL')} por {viewingDeal.createdBy}
            </div>

            <button
              onClick={() => setViewingDeal(null)}
              className="w-full py-3 px-4 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors font-medium"
            >
              Cerrar
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DealsSection;