import React, { useState } from 'react';
import Layout from './Layout';
import Intake from './Intake';
import Classify from './Classify';
import Analyze from './Analyze';
import Propose from './Propose';
import Decide from './Decide';

const Dashboard: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState(1);

  const renderPhase = () => {
    switch (currentPhase) {
      case 1: return <Intake />;
      case 2: return <Classify />;
      case 3: return <Analyze />;
      case 4: return <Propose />;
      case 5: return <Decide />;
      default: return <Intake />;
    }
  };

  return (
    <Layout currentPhase={currentPhase} onPhaseChange={setCurrentPhase}>
      {renderPhase()}
    </Layout>
  );
};

export default Dashboard;
