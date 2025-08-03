
// import ThemeApp from './component/themApp';
// import ThemeBox from './component/themeBox';

// const App = () => {
//   return <ThemeApp />;
//   return <ThemeBox />;
// };
// export default App;
////////////////////

import React from 'react';
import Counter from './component/Counter'; // adjust path if needed

const App = () => {
  return (
    <div>
      <h1>🧮 React Counter</h1>
      <Counter initialValue={3} />
    </div>
  );
};

export default App;
