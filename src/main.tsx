import React from 'react';
import ReactDOM from 'react-dom/client';
import Library from './Library';
import { SiteInfo } from './SiteInfo';
import './siteInfo.css';

const Page = new URLSearchParams(location.search).has('info') ? SiteInfo : Library;
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><Page /></React.StrictMode>,
);
