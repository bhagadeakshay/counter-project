import React, { useRef } from "react";
import { useDispatch } from "react-redux";

const ControllsButton = () => {
  const dispatch = useDispatch();
  const inputvalue = useRef();

  const handleIncrement = () => {
    dispatch({ type: "INCREMENT" });
  };

  const handleDecrement = () => {
    dispatch({ type: "DECREMENT" });
  };

  const handleAddition = () => {
    dispatch({
      type: "ADD",
      payload: {
        num: inputvalue.current.value,
      },
    });
    inputvalue.current.value = "";
  };

  const handleSubstraction = () => {
    dispatch({
      type: "SUB",
      payload: {
        num: inputvalue.current.value,
      },
    });
    inputvalue.current.value = "";
  };

  const HideCount = () => {
    dispatch({ type: "HIDE" });
  };

  return (
    <>
      <div className="container mt-4">
        <div>
          <button className="btn btn-primary" onClick={handleIncrement}>
            INCR +1
          </button>
          <button className="btn btn-secondary" onClick={handleDecrement}>
            DECR -1
          </button>

          <button className="btn btn-success" onClick={HideCount}>
            Hide
          </button>
        </div>

        <div className="">
          <input type="text" className="form-control mb-3" ref={inputvalue} />
          <button className="btn btn-primary" onClick={handleAddition}>
            Addition
          </button>
          <button className="btn btn-secondary" onClick={handleSubstraction}>
            Substraction
          </button>
        </div>
      </div>
    </>
  );
};

export default ControllsButton;
