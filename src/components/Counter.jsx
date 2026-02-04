import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementbyAmaount, reset } from '../redux/features/counterSlice'

const Counter = () => {
    const dispatch = useDispatch()
    const count = useSelector((state) => state.counter.value)

    const [num, setNum] = useState(0)
    return (
        <div>
            <h1>{count}</h1>

            <input
                type="number"
                value={num}
                onChange={(e) => {
                    setNum(e.target.value);
                }}
            />
            <button onClick={() => {
                dispatch(reset())
            }}>Reset</button>

            <button onClick={() => {
                dispatch(increment())
            }}>Increment</button>

            <button onClick={() => {
                dispatch(decrement())
            }}>Decrement</button>

            <button onClick={() => {
                dispatch(incrementbyAmaount(Number(num)))
            }}>Increment By amount</button>
        </div>
    )
}

export default Counter
