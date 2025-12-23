import React, { useMemo } from 'react';
import { Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

const History = ({ history }) => {
  // Filtrar y preparar datos de las últimas 24 horas
  const last24Hours = useMemo(() => {
    const now = Date.now();
    const oneDayAgo = now - (24 * 60 * 60 * 1000);
    
    return history
      .filter(reading => reading.timestamp >= oneDayAgo)
      .sort((a, b) => a.timestamp - b.timestamp)
      .map(reading => ({
        ...reading,
        time: new Date(reading.timestamp).toLocaleTimeString('es-MX', {
          hour: '2-digit',
          minute: '2-digit'
        })
      }));
  }, [history]);

  // Calcular estadísticas
  const stats = useMemo(() => {
    if (last24Hours.length === 0) return null;
    
    const bpmValues = last24Hours.map(r => r.bpm);
    const maxBpm = Math.max(...bpmValues);
    const minBpm = Math.min(...bpmValues);
    const avgBpm = Math.round(bpmValues.reduce((a, b) => a + b, 0) / bpmValues.length);
    
    const maxReading = last24Hours.find(r => r.bpm === maxBpm);
    const minReading = last24Hours.find(r => r.bpm === minBpm);
    
    return {
      max: maxBpm,
      min: minBpm,
      avg: avgBpm,
      maxTime: maxReading?.time,
      minTime: minReading?.time
    };
  }, [last24Hours]);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('es-MX', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRowColor = (bpm, spo2) => {
    if (bpm < 50 || bpm > 140 || spo2 < 90) return 'bg-red-50';
    if (bpm < 55 || bpm > 100 || spo2 < 95) return 'bg-yellow-50';
    return 'bg-white';
  };

  // Custom Tooltip para la gráfica
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border-2 border-gray-200">
          <p className="font-semibold text-gray-900">{data.time}</p>
          <p className="text-red-600">FC: {data.bpm} bpm</p>
          <p className="text-blue-600">SpO₂: {data.spo2}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Clock className="w-8 h-8 text-blue-500" />
        <h2 className="text-2xl font-bold text-gray-800">
          Historial de Lecturas
        </h2>
      </div>

      {/* Gráfica de 24 Horas */}
      {last24Hours.length > 0 ? (
        <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-200">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              📈 Frecuencia Cardíaca - Últimas 24 Horas
            </h3>
            
            {/* Estadísticas Rápidas */}
            {stats && (
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-red-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-red-600" />
                    <span className="text-xs font-medium text-red-600">MÁXIMO</span>
                  </div>
                  <p className="text-2xl font-bold text-red-700">{stats.max}</p>
                  <p className="text-xs text-gray-600">{stats.maxTime}</p>
                </div>
                
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-blue-600">PROMEDIO</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-700">{stats.avg}</p>
                  <p className="text-xs text-gray-600">bpm</p>
                </div>
                
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown className="w-4 h-4 text-green-600" />
                    <span className="text-xs font-medium text-green-600">MÍNIMO</span>
                  </div>
                  <p className="text-2xl font-bold text-green-700">{stats.min}</p>
                  <p className="text-xs text-gray-600">{stats.minTime}</p>
                </div>
              </div>
            )}
          </div>

          {/* Gráfica */}
          <ResponsiveContainer width="100%" height={300}>
            <LineChart 
              data={last24Hours}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="time" 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                interval="preserveStartEnd"
              />
              <YAxis 
                domain={[60, 140]}
                ticks={[60, 70, 80, 90, 100, 110, 120, 130, 140]}
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              
              {/* Líneas de umbral */}
              <ReferenceLine 
                y={70} 
                stroke="#10b981" 
                strokeDasharray="5 5" 
                strokeWidth={2}
                label={{ value: 'Mín Normal (70)', position: 'left', fill: '#10b981', fontSize: 12 }}
              />
              <ReferenceLine 
                y={130} 
                stroke="#ef4444" 
                strokeDasharray="5 5" 
                strokeWidth={2}
                label={{ value: 'Máx Normal (130)', position: 'left', fill: '#ef4444', fontSize: 12 }}
              />
              
              {/* Zona normal (sombreada) */}
              <ReferenceLine y={70} stroke="none" />
              <ReferenceLine y={130} stroke="none" />
              
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {/* Línea de FC */}
              <Line 
                type="monotone" 
                dataKey="bpm" 
                stroke="#ef4444" 
                strokeWidth={3}
                dot={{ fill: '#ef4444', r: 4 }}
                activeDot={{ r: 6 }}
                name="Frecuencia Cardíaca (bpm)"
              />
            </LineChart>
          </ResponsiveContainer>

          {/* Leyenda de zonas */}
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-gray-700">Zona Normal (70-130 bpm)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-gray-700">Vigilancia (55-70 o 100-130)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-gray-700">Crítico (&lt;55 o &gt;130)</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
          <p className="text-yellow-800">
            📊 No hay datos de las últimas 24 horas para mostrar en la gráfica.
          </p>
        </div>
      )}

      {/* Tabla de Historial */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gray-100 px-6 py-3 border-b-2 border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            📋 Registro Detallado
          </h3>
        </div>
        
        {history.length === 0 ? (
          <div className="bg-gray-50 p-8 text-center">
            <p className="text-gray-600">
              No hay lecturas en el historial aún. 
              Esperando datos del dispositivo...
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">
                    Fecha y Hora
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-bold text-gray-700">
                    FC (bpm)
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-bold text-gray-700">
                    SpO₂ (%)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {history.slice(0, 50).map((reading) => (
                  <tr key={reading.id} className={getRowColor(reading.bpm, reading.spo2)}>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatDate(reading.timestamp)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-lg font-semibold text-gray-900">
                        {reading.bpm}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-lg font-semibold text-gray-900">
                        {reading.spo2}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Info Footer */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-sm text-gray-700">
          📊 Mostrando las últimas 50 lecturas. 
          Las filas en <span className="bg-red-50 px-2 py-1 rounded">rojo</span> indican 
          valores críticos, y en <span className="bg-yellow-50 px-2 py-1 rounded">amarillo</span> indican 
          vigilancia.
        </p>
      </div>
    </div>
  );
};

export default History;