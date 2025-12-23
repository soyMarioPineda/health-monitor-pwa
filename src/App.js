import React, { useState } from 'react';
import { Activity, Users, Clock } from 'lucide-react';
import { useRealtimeData } from './hooks/useRealtimeData';
import Dashboard from './components/Dashboard';
import Contacts from './components/Contacts';
import History from './components/History';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { sensorData, contacts, history, addContact, removeContact } = useRealtimeData();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">❤️ ALEMA</h1>
          <p className="text-sm opacity-90 mt-1">
            Sistema de monitoreo para adultos mayores
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto pb-20">
        {activeTab === 'dashboard' && <Dashboard sensorData={sensorData} />}
        {activeTab === 'contacts' && (
          <Contacts
            contacts={contacts}
            addContact={addContact}
            removeContact={removeContact}
          />
        )}
        {activeTab === 'history' && <History history={history} />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-lg">
        <div className="max-w-4xl mx-auto grid grid-cols-3">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center py-4 ${
              activeTab === 'dashboard'
                ? 'bg-blue-100 text-blue-600 font-bold'
                : 'text-gray-600'
            }`}
          >
            <Activity className="w-6 h-6 mb-1" />
            <span className="text-xs">Monitor</span>
          </button>

          <button
            onClick={() => setActiveTab('contacts')}
            className={`flex flex-col items-center py-4 ${
              activeTab === 'contacts'
                ? 'bg-blue-100 text-blue-600 font-bold'
                : 'text-gray-600'
            }`}
          >
            <Users className="w-6 h-6 mb-1" />
            <span className="text-xs">Contactos</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center py-4 ${
              activeTab === 'history'
                ? 'bg-blue-100 text-blue-600 font-bold'
                : 'text-gray-600'
            }`}
          >
            <Clock className="w-6 h-6 mb-1" />
            <span className="text-xs">Historial</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;