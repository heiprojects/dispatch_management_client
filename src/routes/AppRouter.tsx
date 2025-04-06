import {Route, Routes, useNavigate} from "react-router-dom";

import AgentsRoute from "./agents";
import PatientsRoute from "./patients";
import EventsRoute from "./events";
import LoginRoute from "./login";
import ItemsRoute from "./instruments";
import React from "react";
import getNavigationStore from "../stores/navigation";
import getAuthStore from "../stores/auth";

const AppRouter = () => {
    const navigator = useNavigate();

    React.useEffect(() => {
        getNavigationStore().setNavigator(navigator)
        getAuthStore().checkIsLoggedIn()
    }, [])

    return <Routes>
        <Route path="/" element={<LoginRoute/>}/>
        <Route path="/agents" element={<AgentsRoute/>}/>
        <Route path="/patients" element={<PatientsRoute/>}/>
        <Route path="/events" element={<EventsRoute/>}/>
        <Route path="/items" element={<ItemsRoute/>}/>
    </Routes>
}
export default AppRouter