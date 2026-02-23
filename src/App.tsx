import { AppProvider, useAppContext } from './context/AppContext';
import { SettingsScreen } from './screens/SettingsScreen/SettingsScreen';
import { PracticeScreen } from './screens/PracticeScreen/PracticeScreen';
import styles from './App.module.css';

const AppContent: React.FC = () => {
  const { state } = useAppContext();

  return (
    <div className={styles.app}>
      {state.screen === 'settings' ? <SettingsScreen /> : <PracticeScreen />}
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
