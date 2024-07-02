import {Route, Routes, useNavigate} from "react-router-dom";

import MainRoute from "./dashboard";
import AgentsRoute from "./agents";
import PatientsRoute from "./patients";
import EventsRoute from "./events";
import LoginRoute from "./login";
import ItemsRoute from "./instruments";
import React from "react";
import getNavigationStore from "../stores/navigation";
import getListsStore from "../stores/lists";

const AppRouter = () => {
    const navigator = useNavigate();

    React.useEffect(() => {
        getNavigationStore().setNavigator(navigator)
        getListsStore().initLists()
    }, [navigator])

    return <Routes>
        <Route path="/" element={<LoginRoute/>}/>
        <Route path="/dashboard" element={<MainRoute/>}/>
        <Route path="/agents" element={<AgentsRoute/>}/>
        <Route path="/patients" element={<PatientsRoute/>}/>
        <Route path="/events" element={<EventsRoute/>}/>
        <Route path="/items" element={<ItemsRoute/>}/>
    </Routes>
}
export default AppRouter