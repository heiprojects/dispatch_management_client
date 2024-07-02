import getAgentsStore from "../../../stores/agents";
import {observer} from "mobx-react-lite";
import AgentForm from "./AgentForm.tsx";

const UpdateAgentForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <AgentForm actionLabel={"UPDATE_AGENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
            await getAgentsStore().updateAgentData()
        }}/>);
});

export default UpdateAgentForm;