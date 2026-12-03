import { useState, useEffect } from 'react';

export default function Clock() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const tick = () => {
    setCurrentDate(new Date());
  };

  useEffect(() => {
    const timerID = setInterval(() => {
      tick();
    }, 1000);

    // Cleanup function : libère l'intervalle quand le composant est détruit
    return () => {
      clearInterval(timerID);
    };
  }, []);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>Hello, world!</h1>
      <h2>It is {currentDate.toLocaleTimeString('en-US')}.</h2>
    </div>
  );
}