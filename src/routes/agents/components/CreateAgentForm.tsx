import getAgentsStore from "../../../stores/agents";
import {observer} from "mobx-react-lite";
import AgentForm from "./AgentForm.tsx";

const CreateAgentForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <AgentForm actionLabel={"CREATE_AGENT_BUTTON"} isEditable={true}
                   isEnabled={getAgentsStore().isCreateAgentSubmitButtonEnabled.get()} actionType={"add"}
                   handleClose={handleClose} onSubmit={async () => {
            getAgentsStore().createAgent()
        }}/>);
});

export default CreateAgentForm;