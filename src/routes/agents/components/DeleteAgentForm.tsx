import getAgentsStore from "../../../stores/agents";
import {observer} from "mobx-react-lite";
import AgentForm from "./AgentForm.tsx";

const DeleteAgentForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <AgentForm actionLabel={"DELETE_AGENT_BUTTON"} isEditable={false} isEnabled={true} actionType={"delete"}
                   handleClose={handleClose} onSubmit={async () => {
            await getAgentsStore().deactivateAgent()
        }}/>);
});

export default DeleteAgentForm;