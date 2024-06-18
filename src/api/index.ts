import agentsAPIAdapter from "./controllers/agents.ts";
import {authApiAdapter} from "./controllers/auth.ts";
import patientsAPIAdapter from "./controllers/patients.ts";
import instrumentsAPIAdapter from "./controllers/instruments.ts";
import eventsAPIAdapter from "./controllers/events.ts";

const apiAdapter = {
    ...agentsAPIAdapter,
    ...patientsAPIAdapter,
    ...authApiAdapter,
    ...instrumentsAPIAdapter,
    ...eventsAPIAdapter
}
export default apiAdapter