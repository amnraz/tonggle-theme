

// const themeBox = ({ theme, children }) => {
//   const styles = {
//     body:{
//      backgroundColor: '00000'
//     },
//     light: {
//       backgroundColor: '#cdb0b0ff',
//       color: '#333',
//       border: '1px solid #ccc',
//     },
//     dark: {
//       backgroundColor: '#333',
//       color: '#f0f0f0',
//       border: '1px solid #555',
//     },
//   };

//   return (
//     <div
//       style={{
//         ...styles[theme],
//         padding: '20px',
//         borderRadius: '8px',
//         width: '120px',
//         textAlign: 'center',
//         boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
//       }}
//     >
//       {children}
//     </div>
//   );
// };

// export default themeBox;
import React, { useState } from 'react';

const Counter = ({ initialValue = 0 }) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(prev => prev + 1);

  const decrement = () => {
    if (count > 0) setCount(prev => prev - 1);
  };

  return (
    <div style={styles.container}>
      <h2>Count: {count}</h2>
      <div style={styles.buttonGroup}>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement} disabled={count === 0}>
          Decrement
        </button>
      </div>
    </div>
  );
};

// Optional inline styling for clarity
const styles = {
  container: {
    textAlign: 'center',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    width: '200px',
    margin: '20px auto',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginTop: '10px',
  },
};

export default Counter;

