import React, { useState } from 'react';
import ErrorBoundary from '../ErrorBoundary';

// Composant isolé pour le paragraphe susceptible de planter au rendu
function CrashableParagraph({ text }) {
  return (
    <p>
      Clicking this button will replace the <code>stringified</code> object,{' '}
      <code>{text}</code>, with the original object. This will result in a
      rendering error.
    </p>
  );
}

function ColumnRight() {
  const [text, setText] = useState(JSON.stringify({ function: 'I live to crash' }));

  const replaceStringWithObject = () => {
    // Remplace la string par un objet JS brut -> provoque une erreur de rendu React
    setText({ function: 'I live to crash' });
  };

  const invokeEventHandler = () => {
    // Erreur classique dans un événement -> capturée par la console, pas par ErrorBoundary
    throw new Error('This is an error thrown inside an event handler!');
  };

  return (
    <div>
      <h2>Right column</h2>
      <p>
        There are two types of errors we can trigger inside this component: A
        rendering error and a regular javascript error.
      </p>
      <hr />

      {/* Protection ciblée : seul ce bloc sera remplacé par le Fallback UI en cas d'erreur */}
      <ErrorBoundary>
        <CrashableParagraph text={text} />
      </ErrorBoundary>

      <button className="btn btn-danger mb-3" onClick={replaceStringWithObject}>
        Replace string with object
      </button>
      <hr />

      <p>
        Clicking this button will invoke an event handler, inside of which an
        error is thrown.
      </p>
      <button className="btn btn-danger" onClick={invokeEventHandler}>
        Invoke event handler
      </button>
    </div>
  );
}

export default ColumnRight;