import {observer} from "mobx-react-lite";
import EventForm from "./EventForm.tsx";

const UpdateEventForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <EventForm actionLabel={"UPDATE_EVENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
        }}/>);
});

export default UpdateEventForm;