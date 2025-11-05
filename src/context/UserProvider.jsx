import React, { useState, useEffect } from "react";
import UserContext from "./UserContext";
import { Promise, resolve } from "bluebird";

const fetchUser = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Teodor" });
    }, 2000);
  });
};

const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: "..." });

  useEffect(() => {
    fetchUser().then((user) => {
      setUser(user);
    });
  }, []);

  return (
    <UserContext value={user}>
        {children}
    </UserContext>
  )
};

export default UserProvider;
