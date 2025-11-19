import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSy...", // Pegar tus valores aquí
  authDomain: "health-monitor-prod.firebaseapp.com",
  databaseURL: "https://health-monitor-prod-default-rtdb.firebaseio.com/",
  projectId: "health-monitor-prod",
  storageBucket: "health-monitor-prod.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);