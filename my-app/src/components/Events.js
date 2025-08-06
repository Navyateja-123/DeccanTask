import React, { useState } from 'react';

function Events() {
  const [name, setName] = useState('');
  const [focused, setFocused] = useState(false);

  
  const handleChange = (e) => {
    setName(e.target.value);
  };

  
  const handleFocus = () => {
    setFocused(true);
  };
 
  const handleClick = () => {
    alert('Button clicked!');
  };

  
  const handleSubmit = (e) => {
    e.preventDefault(); 
    alert(`Form Submitted. Name entered: ${name}`);
  };

  return (
    <div style={{ margin: '30px' }}>
      <h2>React Events Demo</h2>
      
      <form onSubmit={handleSubmit}>
        <label>Enter your name:</label><br />
        <input
          type="text"
          value={name}
          onChange={handleChange}
          onFocus={handleFocus}
            style={{
            padding: '10px',
            border: focused ? '2px solid blue' : '1px solid gray',
            outline: 'none',
            marginBottom: '10px'
          }}
        />
        <br />
        
        <button type="button" onClick={handleClick}>
          Click Me
        </button>
        
        <br /><br />
        
        <button type="submit">Submit Form</button>
      </form>
    </div>
  );
}

export default Events;