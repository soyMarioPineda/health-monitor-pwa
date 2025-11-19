import { database } from './config/firebase';
import { ref, set } from 'firebase/database';
import { sendAlertEmail } from './services/emailService';


function App() {
  const testFirebase = () => {
    set(ref(database, 'test'), {
      message: 'Hello Firegey!',
      timestamp: Date.now()
    });
  };

  const testEmail = () => {
  sendAlertEmail(45, 88, ['']);
  };

  return (
    <div>
      <h1>Test Firebase</h1>
      <button onClick={testFirebase}>Test Connection</button>
      <button onClick={testEmail}>Test Email</button>
    </div>
  );
}
export default App;