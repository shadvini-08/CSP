import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Home } from '../pages/Home';
import { NewDeployment } from '../pages/NewDeployment';
import { ReviewExisting } from '../pages/ReviewExisting';
import { Recommendation } from '../pages/Recommendation';

export const AppRoutes: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new-deployment" element={<NewDeployment />} />
        <Route path="/review-existing" element={<ReviewExisting />} />
        <Route path="/recommendation" element={<Recommendation />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};
