import React from 'react';
import { Heart, Activity, AlertCircle, CheckCircle } from 'lucide-react';

const Dashboard = ({ sensorData }) => {
  // Determinar estado de salud
  const getHealthStatus = () => {
    const { bpm, spo2 } = sensorData;
    
    if (bpm < 50 || bpm > 140 || spo2 < 90) {
      return {
        status: 'CRÍTICO',
        color: 'bg-red-500',
        icon: <AlertCircle className="w-12 h-12" />
      };
    }
    
    if (bpm < 55 || bpm > 100 || spo2 < 95) {
      return {
        status: 'VIGILANCIA',
        color: 'bg-yellow-500',
        icon: <AlertCircle className="w-12 h-12" />
      };
    }
    
    return {
      status: 'NORMAL',
      color: 'bg-green-500',
      icon: <CheckCircle className="w-12 h-12" />
    };
  };

  const healthStatus = getHealthStatus();
  const timestamp = new Date(sensorData.timestamp).toLocaleTimeString('es-MX');

  return (
    <div className="space-y-6 p-4">
      {/* Estado General */}
      <div className={`${healthStatus.color} text-white p-8 rounded-xl shadow-lg`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              {healthStatus.icon}
              <h2 className="text-3xl font-bold">Estado: {healthStatus.status}</h2>
            </div>
            <p className="text-sm opacity-90">
              Última actualización: {timestamp}
            </p>
          </div>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Frecuencia Cardíaca */}
        <div className="bg-white p-8 rounded-xl shadow-lg border-4 border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="w-10 h-10 text-red-500" />
            <h3 className="text-xl font-bold text-gray-800">
              Frecuencia Cardíaca
            </h3>
          </div>
          <div className="text-center">
            <p className="text-6xl font-bold text-gray-900">
              {sensorData.bpm}
            </p>
            <p className="text-lg text-gray-600 mt-2">bpm</p>
            <p className="text-sm text-gray-500 mt-4">
              Normal: 60-100 bpm
            </p>
          </div>
        </div>

        {/* Saturación de Oxígeno */}
        <div className="bg-white p-8 rounded-xl shadow-lg border-4 border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-10 h-10 text-blue-500" />
            <h3 className="text-xl font-bold text-gray-800">
              Saturación de Oxígeno
            </h3>
          </div>
          <div className="text-center">
            <p className="text-6xl font-bold text-gray-900">
              {sensorData.spo2}
            </p>
            <p className="text-lg text-gray-600 mt-2">% SpO₂</p>
            <p className="text-sm text-gray-500 mt-4">
              Normal: ≥95%
            </p>
          </div>
        </div>
      </div>

      {/* Información */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>💡 Consejo:</strong> Mantén el sensor bien colocado en la muñeca 
          y el brazo en reposo para lecturas precisas.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;