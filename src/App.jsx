import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Records from './pages/Records';
import AddRecord from './pages/AddRecord';
import Contacts from './pages/Contacts';
import Stats from './pages/Stats';
import Settings from './pages/Settings';
import useSettingsStore from './store/useSettingsStore';

function App() {
  const { theme } = useSettingsStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <BrowserRouter basename="/libuli-app">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="records" element={<Records />} />
          <Route path="stats" element={<Stats />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/add" element={<AddRecord />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
