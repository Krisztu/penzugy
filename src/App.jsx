import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import FormView from './views/FormView';
import MainLayout from './components/MainLayout';
import DashboardView from './views/DashboardView';
import ListView from './views/ListView';
import CategoryFilterLayout from './components/CaregoryFilterLayout';
import AllTransactions from './components/AllTransactions';
import CategoryList from './components/CategoryList';

function App() {
  const kezdoAllapot = () => {
    const mentett = localStorage.getItem('penzugy_muveletek');
    return mentett ? JSON.parse(mentett) : [];
  };
  const [muveletek, setMuveletek] = useState(kezdoAllapot);

  useEffect(() => {
    localStorage.setItem('penzugy_muveletek', JSON.stringify(muveletek));
  }, [muveletek]);

  const ujElemHozzaadasa = (ujElem) => {
    const id = Math.max(...muveletek.map(elem => elem.id), 0) + 1;
    setMuveletek([...muveletek, { ...ujElem, id}]);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout/>}>
          <Route index element={<Navigate to="dashboard" replace/>}/>
          <Route path='dashboard' element={<DashboardView muveletek={muveletek}/>}/>
          <Route path='felvitel/:tipus' element={<FormView onSubmit={ujElemHozzaadasa}/>}/>
          <Route path='lista' element={<CategoryFilterLayout muveletek={muveletek}/>}>
            <Route path='összes' element={<AllTransactions muveletek={muveletek}/>}/>
            <Route path=':category' element={<CategoryList muveletek={muveletek}/>}/>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
