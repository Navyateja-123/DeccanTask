import React, { useState } from 'react';

const ArrayMethods = () => {
  const [array, setArray] = useState([10, 20, 30]);

  const handlePush = () => {
    const newArray = [...array];
    newArray.push(40);
    setArray(newArray);
  };

  const handlePop = () => {
    const newArray = [...array];
    newArray.pop();
    setArray(newArray);
  };

  const handleUnshift = () => {
    const newArray = [...array];
    newArray.unshift(5);
    setArray(newArray);
  };

  const handleShift = () => {
    const newArray = [...array];
    newArray.shift();
    setArray(newArray);
  };

  const handleMap = () => {
    const result = array.map((num) => num * 2);
    alert(`Map Result: ${result}`);
  };

  const handleFilter = () => {
    const result = array.filter((num) => num > 15);
    alert(`Filter Result (>15): ${result}`);
  };

  const handleForEach = () => {
    let output = '';
    array.forEach((num, index) => {
      output += `Index ${index}: ${num}\n`;
    });
    alert(output);
  };

  const handleIncludes = () => {
    const check = array.includes(20);
    alert(`Includes 20? ${check}`);
  };

  const handleReduce = () => {
    const result = array.reduce((acc, curr) => acc + curr, 0);
    alert(`Reduce (Sum): ${result}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Array Methods Demo</h2>
      <p>Current Array: {JSON.stringify(array)}</p>

      <button onClick={handlePush}>Push</button>
      <button onClick={handlePop}>Pop</button>
      <button onClick={handleUnshift}>Unshift</button>
      <button onClick={handleShift}>Shift</button>
      <button onClick={handleMap}>Map</button>
      <button onClick={handleFilter}>Filter</button>
      <button onClick={handleForEach}>ForEach</button>
      <button onClick={handleIncludes}>Includes</button>
      <button onClick={handleReduce}>Reduce</button>
    </div>
  );
};

export default ArrayMethods;