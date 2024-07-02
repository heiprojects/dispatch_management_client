import {observer} from "mobx-react-lite";
import EventForm from "./EventForm.tsx";
import getEventsStore from "../../../stores/events";

const AddEventForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <EventForm actionLabel={"CREATE_EVENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
            getEventsStore()
        }}/>);
});

export default AddEventForm;