import React, { useState } from 'react';
import Left from './components/Left';
import Right from './components/Right';

const App = () => {
  const [codeReview, setCodeReview] = useState(''); // Shared state

  return (
    <div className='h-screen w-full flex justify-between p-2'>
      {/* Pass setter to Left, so it can update the review */}
      <Left setCodeReview={setCodeReview} />
      
      {/* Pass review data to Right, so it can display it */}
      <Right codeReview={codeReview} />
    </div>
  );
};

export default App;
