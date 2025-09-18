import React from 'react';
import { Building, User, Crown, Users } from 'lucide-react';

const OrgChartSection: React.FC = () => {
  const ceo = {
    id: 'VX001',
    name: 'Joaquín Navarro',
    email: 'joaquin.navarro@vortexia.com',
    role: 'CEO',
    team: 'CEO2024'
  };

  const supervisors = [
    {
      id: 'VX002',
      name: 'Javier Pino',
      email: 'javier.pino@vortexia.com',
      role: 'Supervisor de Ventas',
      team: 'PINO2024'
    },
    {
      id: 'VX003',
      name: 'Joaquín Lizana',
      email: 'joaquin.lizana@vortexia.com',
      role: 'Supervisor de Ventas',
      team: 'LIZANA2024'
    }
  ];

  const teamPino = [
    {
      id: 'VX004',
      name: 'Vicente Sáez',
      role: 'Vendedor Senior',
      email: 'vicente.saez@vortexia.com'
    },
    {
      id: 'VX005',
      name: 'Vicente Henríquez',
      role: 'Vendedor Senior',
      email: 'vicente.henriquez@vortexia.com'
    }
  ];

  const teamLizana = [
    {
      id: 'VX006',
      name: 'Ignacio',
      role: 'Vendedor',
      email: 'ignacio@vortexia.com'
    },
    {
      id: 'VX007',
      name: 'Martín Paredes',
      role: 'Vendedor',
      email: 'martin.paredes@vortexia.com'
    }
  ];

  const independentSellers = [
    { id: 'VX008', name: 'Lucas Arredondo', email: 'lucas.arredondo@vortexia.com' },
    { id: 'VX009', name: 'Jorge Chacón Vázquez', email: 'jorge.chacon@vortexia.com' },
    { id: 'VX010', name: 'Agustín Millacura', email: 'agustin.millacura@vortexia.com' },
    { id: 'VX011', name: 'Sebastián Moreno', email: 'sebastian.moreno@vortexia.com' },
    { id: 'VX012', name: 'Álvaro Arroyo', email: 'alvaro.arroyo@vortexia.com' },
    { id: 'VX013', name: 'Santiago Soto', email: 'santiago.soto@vortexia.com' },
    { id: 'VX014', name: 'Alex Bravo', email: 'alex.bravo@vortexia.com' },
    { id: 'VX015', name: 'Andrés', email: 'Andres@vortexia.com' },
    { id: 'VX016', name: 'Roberto Mendoza', email: 'roberto.mendoza@vortexia.com' }
  ];

  const EmployeeCard: React.FC<{
    employee: any;
    gradient: string;
    icon: React.ElementType;
    size?: 'small' | 'medium' | 'large';
  }> = ({ employee, gradient, icon: Icon, size = 'medium' }) => {
    const sizeClasses = {
      small: 'p-4',
      medium: 'p-5',
      large: 'p-6'
    };

    const textSizes = {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg'
    };

    return (
      <div className={`bg-gradient-to-br ${gradient} rounded-2xl ${sizeClasses[size]} text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105`}>
        <div className="flex items-start justify-between mb-3">
          <div className="p-2 bg-white bg-opacity-20 rounded-xl">
            <Icon size={size === 'large' ? 24 : 20} />
          </div>
          <div className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-lg font-mono">
            {employee.id}
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className={`font-bold ${textSizes[size]} leading-tight`}>
            {employee.name}
          </h3>
          {employee.role && (
            <p className="text-xs text-white text-opacity-80">
              {employee.role}
            </p>
          )}
          <p className="text-xs text-white text-opacity-60 truncate">
            {employee.email}
          </p>
          {employee.team && size !== 'small' && (
            <div className="inline-block bg-white bg-opacity-20 px-2 py-1 rounded-lg">
              <span className="text-xs font-medium">{employee.team}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Organigrama Interactivo
        </h1>
        <p className="text-gray-600">
          Estructura organizacional de Vortexia
        </p>
      </div>

      <div className="space-y-8">
        {/* CEO Level */}
        <div className="flex justify-center">
          <div className="w-full max-w-sm">
            <EmployeeCard
              employee={ceo}
              gradient="from-orange-400 to-orange-600"
              icon={Crown}
              size="large"
            />
          </div>
        </div>

        {/* Connection Line */}
        <div className="flex justify-center">
          <div className="w-px h-8 bg-gradient-to-b from-orange-400 to-blue-400"></div>
        </div>

        {/* Supervisors Level */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-center text-gray-800 flex items-center justify-center space-x-2">
            <Users size={24} />
            <span>Supervisores de Ventas</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {supervisors.map((supervisor) => (
              <EmployeeCard
                key={supervisor.id}
                employee={supervisor}
                gradient="from-blue-500 to-blue-600"
                icon={Building}
              />
            ))}
          </div>
        </div>

        {/* Teams Section */}
        <div className="space-y-8">
          {/* Team Pino */}
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-800">Equipo PINO2024</h3>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-2"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {teamPino.map((member) => (
                <EmployeeCard
                  key={member.id}
                  employee={member}
                  gradient="from-green-500 to-green-600"
                  icon={User}
                />
              ))}
            </div>
          </div>

          {/* Team Lizana */}
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-800">Equipo LIZANA2024</h3>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mt-2"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {teamLizana.map((member) => (
                <EmployeeCard
                  key={member.id}
                  employee={member}
                  gradient="from-green-500 to-green-600"
                  icon={User}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Independent Sellers */}
        <div className="space-y-4 pb-20 md:pb-6">
          <div className="text-center">
            <h3 className="text-lg font-bold text-gray-800">Vendedores Independientes</h3>
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto mt-2"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {independentSellers.map((seller) => (
              <EmployeeCard
                key={seller.id}
                employee={{ ...seller, role: 'Vendedor Independiente' }}
                gradient="from-purple-500 to-pink-500"
                icon={User}
                size="small"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgChartSection;