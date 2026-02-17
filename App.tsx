import React, { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Proposal from './components/Proposal';
import Celebration from './components/Celebration';

const App: React.FC = () => {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 font-sans text-gray-800 overflow-x-hidden">
      {/* Background Animation */}
      <FloatingHearts />

      {/* Main Content */}
      <main className="relative w-full">
        {!accepted ? (
          <Proposal onAccept={() => setAccepted(true)} />
        ) : (
          <Celebration />
        )}
      </main>
    </div>
  );
};

export default App;