import agentsAPIAdapter from "./controllers/agents.ts";
import {authApiAdapter} from "./controllers/auth.ts";
import patientsAPIAdapter from "./controllers/patients.ts";
import instrumentsAPIAdapter from "./controllers/instruments.ts";
import eventsAPIAdapter from "./controllers/events.ts";
import stationsAPIAdapter from "./controllers/station.ts";
import gendersAPIAdapter from "./controllers/genders.ts";

const apiAdapter = {
    ...agentsAPIAdapter,
    ...patientsAPIAdapter,
    ...authApiAdapter,
    ...instrumentsAPIAdapter,
    ...eventsAPIAdapter,
    ...stationsAPIAdapter,
    ...gendersAPIAdapter
}
export default apiAdapter