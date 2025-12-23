import React, { useState } from 'react';
import { Mail, Trash2, Plus } from 'lucide-react';

const Contacts = ({ contacts, addContact, removeContact }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.name) {
      addContact(formData.email, formData.name);
      setFormData({ name: '', email: '' });
      setShowForm(false);
    }
  };

  return (
    <div className="space-y-6 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">
          📧 Contactos de Emergencia
        </h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 
                     flex items-center gap-2 font-medium"
        >
          <Plus className="w-5 h-5" />
          Agregar
        </button>
      </div>

      {/* Formulario */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-200">
          <h3 className="font-bold text-lg mb-4">Nuevo Contacto</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border-2 border-gray-300 rounded-lg 
                           focus:border-blue-500 focus:outline-none"
                placeholder="Ej: Dr. García"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border-2 border-gray-300 rounded-lg 
                           focus:border-blue-500 focus:outline-none"
                placeholder="doctor@hospital.com"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg 
                           hover:bg-blue-600 font-medium"
              >
                Guardar
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg 
                           hover:bg-gray-400 font-medium"
              >
                Cancelar
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Lista de Contactos */}
      <div className="space-y-3">
        {contacts.length === 0 ? (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg">
            <p className="text-yellow-800">
              ⚠️ No hay contactos registrados. Agrega al menos un email 
              para recibir alertas.
            </p>
          </div>
        ) : (
          contacts.map(contact => (
            <div
              key={contact.id}
              className="bg-white p-4 rounded-xl shadow border-2 border-gray-100 
                         flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-blue-500" />
                <div>
                  <p className="font-semibold text-gray-900">{contact.name}</p>
                  <p className="text-sm text-gray-600">{contact.email}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  if (window.confirm('¿Eliminar este contacto?')) {
                    removeContact(contact.id);
                  }
                }}
                className="text-red-500 hover:text-red-700 p-2"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Info */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>ℹ️ Nota:</strong> Todos los contactos recibirán un email 
          cuando se detecte una condición anormal (FC &lt; 50 o &gt; 140, SpO₂ &lt; 90).
        </p>
      </div>
    </div>
  );
};

export default Contacts;