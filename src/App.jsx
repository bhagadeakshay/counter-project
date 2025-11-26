import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./components/Header";
import Display from "./components/Display";
import ControllsButton from "./components/ControllsButton";
import { useSelector } from "react-redux";
import HideMsg from "./components/HideMsg";

function App() {
  const hide = useSelector((store) => store.hide);
  return (
    <>
      <div className="px-4 pt-5 my-5 text-center border-bottom">
        <Header />

        <div className="col-lg-6 mx-auto">
          {hide ? <HideMsg /> : <Display />}

          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center mb-5">
            <ControllsButton />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
