import React, { useRef} from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset, incrementByAmount } from "../redux/counterSlice";

const Counter = () => {
  // const [amount, setAmount] = useState(0)
  const inputRef = useRef()

  const { count } = useSelector((state) => state.counterReducer);
  const dispatch = useDispatch();


  // const handleIncrementAmount = () => {
  //   if (amount) {
  //     // dispatch action
  //     dispatch(incrementByAmount(amount))
  //   } else {
  //     alert("please enter a valid amount!!")
  //   }
  // }


  const handleIncrementAmount = () =>{
    if(inputRef.current.value){
      dispatch(incrementByAmount(+inputRef.current.value))
    }else{
      alert("Enter a valid amount")
    }
  }


  return (
    <div className="container-fluid d-flex flex-column justify-content-center align-items-center text-white vh-100 bg-dark">
      <h1 className="text-center mb-4">Counter App</h1>

      <div
        className="p-5 text-center border rounded"
        style={{ borderColor: "white", minWidth: "350px" }}
      >
        {/* Counter Value */}
        <h1 className="display-1 mb-4">{count}</h1>

        {/* Buttons */}
        <div className="d-flex justify-content-center gap-4 mb-4">
          <button
            className="btn btn-warning"
            onClick={() => dispatch(decrement())}
          >
            Decrement
          </button>
          <button className="btn btn-danger" onClick={() => dispatch(reset())}>
            Reset
          </button>
          <button
            onClick={() => dispatch(increment())}
            className="btn btn-success"
          >
            Increment
          </button>
        </div>

        {/* Input + Button */}
        <div
          className="input-group"
          style={{ maxWidth: "400px", margin: "0 auto" }}
        >
          <textarea 
          // onChange={e => setAmount(e.target.value)}
          ref={inputRef}
            className="form-control"
            rows="2"
            placeholder={`Enter amount..`}
            style={{ resize: "none", height: "50px" }}
          ></textarea>

          <button onClick={handleIncrementAmount} className="btn btn-primary">Increment by Amount</button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
