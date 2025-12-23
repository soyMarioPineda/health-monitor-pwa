import { useState, useEffect } from 'react';
import { database } from '../config/firebase';
import { ref, onValue, set, push } from 'firebase/database';
import { sendAlertEmail } from '../services/emailService';

export const useRealtimeData = () => {
  const [sensorData, setSensorData] = useState({ bpm: 0, spo2: 0 });
  const [lastAlert, setLastAlert] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [history, setHistory] = useState([]);

  // Escuchar cambios en /sensor
  useEffect(() => {
    const sensorRef = ref(database, 'sensor');
    
    const unsubscribe = onValue(sensorRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const newData = {
          bpm: data.bpm || 0,
          spo2: data.spo2 || 0,
          timestamp: Date.now()
        };
        
        setSensorData(newData);
        saveToHistory(newData);
        checkForAlerts(newData);
      }
    });

    return () => unsubscribe();
  }, [contacts]);

  // Cargar contactos
  useEffect(() => {
    const contactsRef = ref(database, 'contacts');
    
    const unsubscribe = onValue(contactsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const contactList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setContacts(contactList);
      }
    });

    return () => unsubscribe();
  }, []);

  // Cargar historial
  useEffect(() => {
    const historyRef = ref(database, 'history');
    
    const unsubscribe = onValue(historyRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const historyList = Object.keys(data)
          .map(key => ({ id: key, ...data[key] }))
          .sort((a, b) => b.timestamp - a.timestamp)
          .slice(0, 50); // Últimas 50 lecturas
        
        setHistory(historyList);
      }
    });

    return () => unsubscribe();
  }, []);

  // Guardar lectura en historial
  const saveToHistory = (data) => {
    const historyRef = ref(database, 'history');
    push(historyRef, data);
  };

  // Detectar alertas
  const checkForAlerts = async (data) => {
    const isCritical = data.bpm < 50 || data.bpm > 140 || data.spo2 < 90;
    
    if (isCritical) {
      // Evitar spam de emails (mínimo 5 minutos entre alertas)
      const now = Date.now();
      if (lastAlert && (now - lastAlert) < 5 * 60 * 1000) {
        console.log('⏳ Esperando antes de enviar otra alerta');
        return;
      }

      // Enviar email a todos los contactos
      if (contacts.length > 0) {
        const emails = contacts.map(c => c.email);
        await sendAlertEmail(data.bpm, data.spo2, emails);
        setLastAlert(now);
      }
    }
  };

  // Función para agregar contacto
  const addContact = (email, name) => {
    const contactsRef = ref(database, 'contacts');
    const newContactRef = push(contactsRef);
    set(newContactRef, { email, name });
  };

  // Función para eliminar contacto
  const removeContact = (contactId) => {
    const contactRef = ref(database, `contacts/${contactId}`);
    set(contactRef, null);
  };

  return {
    sensorData,
    contacts,
    history,
    addContact,
    removeContact
  };
};