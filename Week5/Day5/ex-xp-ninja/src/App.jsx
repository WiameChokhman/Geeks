import { useState } from 'react';
import Clock from './components/Clock';
import Form from './components/Form';

export default function App() {
  const [showClock, setShowClock] = useState(true);

  return (
    <div>
      <section>
        {showClock && <Clock />}
        <button
          onClick={() => setShowClock((prev) => !prev)}
          style={{ marginLeft: '20px', padding: '6px 12px', cursor: 'pointer' }}
        >
          {showClock ? 'Unmount Clock (Test Cleanup)' : 'Mount Clock'}
        </button>
      </section>

      <hr style={{ margin: '30px 0' }} />

      <section>
        <Form />
      </section>
    </div>
  );
}