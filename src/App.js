import './i18n';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Routes from './Routes';
import { Provider } from 'react-redux';
import { persistor, store } from './Redux/store';
import { PersistGate } from 'redux-persist/integration/react';

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <SafeAreaProvider>
          <Routes />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
