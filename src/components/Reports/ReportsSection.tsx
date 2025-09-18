import React, { useState } from 'react';
import { Plus, Eye, Download, Trash2, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Modal from '../UI/Modal';

interface ReportFormData {
  contacts: number;
  initialMessages: number;
  responses: number;
  meetings: number;
}

const ReportsSection: React.FC = () => {
  const { state, dispatch } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingReport, setViewingReport] = useState<any>(null);
  const [formData, setFormData] = useState<ReportFormData>({
    contacts: 0,
    initialMessages: 0,
    responses: 0,
    meetings: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newReport = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
      createdBy: state.user?.name || 'Usuario',
    };

    dispatch({ type: 'ADD_REPORT', payload: newReport });
    setIsModalOpen(false);
    setFormData({ contacts: 0, initialMessages: 0, responses: 0, meetings: 0 });
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_REPORT', payload: id });
  };

  const handleDownload = (report: any) => {
    const data = `Reporte de Ventas
Fecha: ${new Date(report.createdAt).toLocaleDateString('es-CL')}
Creado por: ${report.createdBy}

Contactos: ${report.contacts}
Mensajes Iniciales: ${report.initialMessages}
Respuestas: ${report.responses}
Reuniones Agendadas: ${report.meetings}`;

    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte-${report.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Reportes de Ventas
        </h1>
        <p className="text-gray-600">
          Gestiona tus reportes de actividad comercial
        </p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-20 md:mb-6">
        {state.reports.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
            <FileText size={48} className="text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-2">No hay reportes aún</p>
            <p className="text-gray-400">Crea tu primer reporte para comenzar</p>
          </div>
        ) : (
          state.reports.map((report) => (
            <div
              key={report.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                  <FileText size={20} className="text-white" />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setViewingReport(report)}
                    className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => handleDownload(report)}
                    className="p-2 text-gray-400 hover:text-green-500 transition-colors"
                  >
                    <Download size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(report.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">
                  Reporte #{report.id.slice(-4)}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Contactos: <span className="font-medium">{report.contacts}</span></p>
                  <p>Mensajes: <span className="font-medium">{report.initialMessages}</span></p>
                  <p>Respuestas: <span className="font-medium">{report.responses}</span></p>
                  <p>Reuniones: <span className="font-medium">{report.meetings}</span></p>
                </div>
                <p className="text-xs text-gray-400 mt-3">
                  {new Date(report.createdAt).toLocaleDateString('es-CL')} • {report.createdBy}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-6 w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-40"
      >
        <Plus size={24} />
      </button>

      {/* Create Report Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear Nuevo Reporte"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cantidad de Contactos
            </label>
            <input
              type="number"
              min="0"
              value={formData.contacts}
              onChange={(e) => setFormData({ ...formData, contacts: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mensajes Iniciales Enviados
            </label>
            <input
              type="number"
              min="0"
              value={formData.initialMessages}
              onChange={(e) => setFormData({ ...formData, initialMessages: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Respuestas Recibidas
            </label>
            <input
              type="number"
              min="0"
              value={formData.responses}
              onChange={(e) => setFormData({ ...formData, responses: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reuniones Agendadas
            </label>
            <input
              type="number"
              min="0"
              value={formData.meetings}
              onChange={(e) => setFormData({ ...formData, meetings: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all font-medium"
            >
              Crear Reporte
            </button>
          </div>
        </form>
      </Modal>

      {/* View Report Modal */}
      <Modal
        isOpen={!!viewingReport}
        onClose={() => setViewingReport(null)}
        title={`Reporte #${viewingReport?.id.slice(-4)}`}
      >
        {viewingReport && (
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="font-medium text-gray-900 mb-3">Detalles del Reporte</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Contactos:</span>
                  <span className="font-medium">{viewingReport.contacts}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Mensajes Iniciales:</span>
                  <span className="font-medium">{viewingReport.initialMessages}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Respuestas:</span>
                  <span className="font-medium">{viewingReport.responses}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Reuniones:</span>
                  <span className="font-medium">{viewingReport.meetings}</span>
                </div>
              </div>
            </div>
            
            <div className="text-xs text-gray-500 text-center">
              Creado el {new Date(viewingReport.createdAt).toLocaleDateString('es-CL')} por {viewingReport.createdBy}
            </div>

            <button
              onClick={() => setViewingReport(null)}
              className="w-full py-3 px-4 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors font-medium"
            >
              Cerrar
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ReportsSection;