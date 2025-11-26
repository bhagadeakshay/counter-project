import { createStore } from "redux";

const DEFAULT_VALUE = {
  number: 0,
  hide: false,
};
const counterReducer = (store = DEFAULT_VALUE, action) => {
  if (action.type === "INCREMENT") {
    return {
      ...store,
      number: store.number + 1,
    };
  } else if (action.type === "DECREMENT") {
    return {
      ...store,
      number: store.number - 1,
    };
  } else if (action.type === "ADD") {
    return {
      ...store,
      number: store.number + Number(action.payload.num),
    };
  } else if (action.type === "SUB") {
    return {
      ...store,
      number: store.number - Number(action.payload.num),
    };
  } else if (action.type === "HIDE") {
    return {
      ...store,
      hide: !store.hide,
    };
  }
  return store;
};

const counterStore = createStore(counterReducer);

export default counterStore;
