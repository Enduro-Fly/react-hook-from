import { useContext } from 'react';
import { MyContext } from './MyContext';

export default function Grandson() {
  const age = useContext(MyContext);
  return (
    <div>
      <h1>I am {age} </h1>
       <p>{age / 2}</p>
    </div>
  );
}
