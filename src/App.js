import { database } from './config/firebase';
import { ref, set } from 'firebase/database';

function App() {
  const testFirebase = () => {
    set(ref(database, 'test'), {
      message: 'Hello Firegey!',
      timestamp: Date.now()
    });
  };

  return (
    <div>
      <h1>Test Firebase</h1>
      <button onClick={testFirebase}>Test Connection</button>
    </div>
  );
}
export default App;