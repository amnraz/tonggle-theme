// import react, { useState, useEffect } from 'react';
// import ThemedBox from './themeBox';

// const themApp = () => {
//   const [theme, setTheme] = useState('light');

//   // Load theme from localStorage on first render
//   useEffect(() => {
//     const storedTheme = localStorage.getItem('theme');
//     if (storedTheme) setTheme(storedTheme);
//   }, []);

//   // Store theme in localStorage whenever it changes
//   useEffect(() => {
//     localStorage.setItem('theme', theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
//   };

//   return (
//     <div style={{ padding: '20px', textAlign: 'center' }}>
//       <h1>{theme === 'light' ? '🌞 Light Theme' : '🌙 Dark Theme'}</h1>
//       <button onClick={toggleTheme}>
//         Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
//       </button>

//       <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
//         <ThemedBox theme={theme}>Box 1</ThemedBox>
//         <ThemedBox theme={theme}>Box 2</ThemedBox>
//         <ThemedBox theme={theme}>Box 3</ThemedBox>
//       </div>
//     </div>
//   );
// };

// export default themApp;
