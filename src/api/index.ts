import agentsAPIAdapter from "./controllers/agents.ts";
import {authApiAdapter} from "./controllers/auth.ts";
import patientsAPIAdapter from "./controllers/patients.ts";
import instrumentsAPIAdapter from "./controllers/instruments.ts";
import eventsAPIAdapter from "./controllers/events.ts";
import stationsAPIAdapter from "./controllers/station.ts";
import gendersAPIAdapter from "./controllers/genders.ts";
import rolesAPIAdapter from "./controllers/roles.ts";
import adminsAPIAdapter from "./controllers/admins.ts";

const apiAdapter = {
    ...agentsAPIAdapter,
    ...patientsAPIAdapter,
    ...authApiAdapter,
    ...instrumentsAPIAdapter,
    ...eventsAPIAdapter,
    ...stationsAPIAdapter,
    ...gendersAPIAdapter,
    ...rolesAPIAdapter,
    ...adminsAPIAdapter
}
export default apiAdapter