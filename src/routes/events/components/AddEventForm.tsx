import {observer} from "mobx-react-lite";
import EventForm from "./EventForm.tsx";
import getEventsStore from "../../../stores/events";

const AddEventForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <EventForm actionType={"add"} isEditable={true}
                   isEnabled={getEventsStore().isCreateEventSubmitButtonEnabled.get()}
                   actionLabel={"CREATE_EVENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
            await getEventsStore().createEvent()
            handleClose()
        }}/>);
});

export default AddEventForm;