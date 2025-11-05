import React, { useState, useContext } from "react";
import UserContext from "./context/UserContext";
import StatusContext from "./context/StatusContext";

const Username = () => {
  const user = useContext(UserContext);

  return <p>Logged in as {user.name}</p>;
};

const SetStatus = () => {
    const [status, setStatus] = useContext(StatusContext);

    return (
      <input
        type="text"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      />
    );
  };

  const Status = () => {
    const [status] = useContext(StatusContext);
    return <p>{status}</p>;
  };

const Page1 = () => {
  return (
    <>
      <h1>Page 1</h1>
      <Username/>
      <Status/>
      <SetStatus />
    </>
  );
};

const Page2 = () => {
  return (
    <>
      <h1>Page 2</h1>
      <Username/>
      <Status/>
    </>
  );
};

const Page3 = () => {
  return (
    <>
      <h1>Page 3</h1>
      <Username/>
      <Status/>
      <SetStatus />
    </>
  );
};

export { Page1, Page2, Page3 };
