import React from 'react';
import { 
  Users, 
  MessageSquare, 
  Reply, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  ShoppingCart 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const MetricsGrid: React.FC = () => {
  const { state } = useApp();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('es-CL').format(num);
  };

  const metrics = [
    {
      title: 'Contactos',
      value: formatNumber(state.metrics.contacts),
      icon: Users,
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
    },
    {
      title: 'Mensajes Iniciales',
      value: formatNumber(state.metrics.initialMessages),
      icon: MessageSquare,
      gradient: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100',
    },
    {
      title: 'Respuestas',
      value: formatNumber(state.metrics.responses),
      icon: Reply,
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
    },
    {
      title: 'Reuniones Agendadas',
      value: formatNumber(state.metrics.meetings),
      icon: Calendar,
      gradient: 'from-orange-500 to-orange-600',
      bgGradient: 'from-orange-50 to-orange-100',
    },
    {
      title: 'Facturación',
      value: formatCurrency(state.metrics.billing),
      icon: DollarSign,
      gradient: 'from-emerald-500 to-emerald-600',
      bgGradient: 'from-emerald-50 to-emerald-100',
    },
    {
      title: 'Ganancia',
      value: formatCurrency(state.metrics.profits),
      icon: TrendingUp,
      gradient: 'from-teal-500 to-teal-600',
      bgGradient: 'from-teal-50 to-teal-100',
    },
    {
      title: 'Gastos',
      value: formatCurrency(state.metrics.expenses),
      icon: TrendingDown,
      gradient: 'from-red-500 to-red-600',
      bgGradient: 'from-red-50 to-red-100',
    },
    {
      title: 'Ventas',
      value: formatNumber(state.metrics.sales),
      icon: ShoppingCart,
      gradient: 'from-indigo-500 to-indigo-600',
      bgGradient: 'from-indigo-50 to-indigo-100',
    },
  ];

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Dashboard de Métricas
        </h1>
        <p className="text-gray-600">
          Vista general de rendimiento de ventas
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${metric.bgGradient} rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${metric.gradient} shadow-sm`}>
                <metric.icon size={24} className="text-white" />
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-600">
                {metric.title}
              </h3>
              <p className="text-2xl md:text-3xl font-bold text-gray-900 truncate">
                {metric.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MetricsGrid;