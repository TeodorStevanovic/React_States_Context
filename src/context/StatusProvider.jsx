import React, {useState} from "react";
import StatusContext from "./StatusContext";

const StatusProvider = ({children}) => {
    const value = useState("Set a status")

    return (
        <StatusContext.Provider value={value}>
            {children}
        </StatusContext.Provider>
    )
}

export default StatusProvider;