import React, { useContext } from 'react'
import { CounterContext } from '../contexts/counterSync';
import { Button } from 'antd';

const Counter = () => {
  const { count, increment, decrement, reset } = useContext(CounterContext);

  return (
    <>
      <div className='flex items-center justify-center gap-[10px]'>
        <Button onClick={increment}>Plus</Button>
        <span>{count}</span>
        <Button onClick={decrement}>Minus</Button>
      </div><br />
      <div className='flex justify-center'>
        <Button onClick={reset}>Reset</Button>
      </div>
    </>
  )
}

export default Counter