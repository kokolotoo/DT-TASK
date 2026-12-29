import React from 'react';
import { createRoot } from 'react-dom/client';
import { App as AntApp, ConfigProvider } from 'antd';
import bgBG from 'antd/locale/bg_BG';
import App from './components/App.jsx';
import './styles/styles.css';

createRoot(document.getElementById('root')).render(
  <ConfigProvider locale={bgBG} theme={{ token: { colorPrimary: '#318361', borderRadius: 10, fontFamily: "'DM Sans', sans-serif" } }}>
    <AntApp><App /></AntApp>
  </ConfigProvider>,
);
