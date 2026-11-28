import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import './styles.css';
const pages = [ ['/', 'Dzisiaj'], ['/kundali', 'Kundali'], ['/okresy', 'Okresy'], ['/kalendarz', 'Kalendarz'], ['/wiecej', 'Więcej'] ] as const;
function App() { return <div className="app"><header><small>JYOTISH · TECHNICAL PREVIEW</small><h1>Jyotish</h1><p>Astrologia wedyjska — aplikacja lokalna</p></header><main><Routes>{pages.map(([path,label]) => <Route key={path} path={path} element={<section><h2>{label}</h2><p>Faza 0: weryfikacja silnika astronomicznego. Obliczenia kosmogramu nie są jeszcze dostępne.</p><div className="notice">Interpretacje Jyotish mają charakter tradycyjnej symboliki, nie naukowych prognoz zdarzeń.</div></section>}/>)}</Routes></main><nav aria-label="Nawigacja główna">{pages.map(([path,label]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}</nav></div> }
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><App/></HashRouter></React.StrictMode>);
