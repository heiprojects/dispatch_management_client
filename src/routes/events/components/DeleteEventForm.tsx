import {observer} from "mobx-react-lite";
import EventForm from "./EventForm.tsx";
import getEventsStore from "../../../stores/events";

const DeleteEventForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <EventForm actionType={"delete"} isEditable={false} isEnabled={true} actionLabel={"DELETE_EVENT_BUTTON"}
                   handleClose={handleClose} onSubmit={async () => {
                          await getEventsStore().deleteEvent();
                            handleClose();
        }}/>);
});

export default DeleteEventForm;