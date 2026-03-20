/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Programs from './pages/Programs';
import GetInvolved from './pages/GetInvolved';
import About from './pages/About';
import News from './pages/News';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home key="home" setCurrentPage={setCurrentPage} />;
      case 'programs': return <Programs key="programs" setCurrentPage={setCurrentPage} />;
      case 'get-involved': return <GetInvolved key="get-involved" setCurrentPage={setCurrentPage} />;
      case 'news': return <News key="news" setCurrentPage={setCurrentPage} />;
      case 'about': return <About key="about" setCurrentPage={setCurrentPage} />;
      default: return <Home key="home" setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
      <AnimatePresence mode="wait">
        {renderPage()}
      </AnimatePresence>
    </Layout>
  );
}
