import React, { useState } from "react";
import {profile} from "./api.js"
export default function Profile(){
    const [profile, setProfile] = useState(null);
    const handleClick = async (e) => {
        const Data = await profile;
        setProfile(Data);
    }
    return(
        <div>
            <h2>Load Profile</h2>
            <button onClick={handleClick}></button>
            {profile && <pre>{JSON.stringify(profile, null, 2)}</pre>}


        </div>
    );
}