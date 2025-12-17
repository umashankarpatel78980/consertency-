import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout';
import Dashboard from './pages/dashboard';
import FreshCalling from './pages/freshCalling';
import Intrested from './pages/intrested';
import Clients from "./pages/clients";
import CallBack from "./pages/callBack";
import Sheet from './pages/sheet';

const App = () => {
  return (
    <Router>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="/fresh" element={<FreshCalling />} />
                <Route path="/intrested" element={<Intrested />} />
                <Route path="/clients" element={<Clients/>} />
                <Route path="/callback" element={<CallBack/>} />
                <Route path="/sheet" element={<Sheet/>}/>
                {/* <Route path="*" element={<PlaceholderPage title="404 Not Found" />} />  */}
              </Route>
            </Routes>
    </Router>
  );
};

export default App;
