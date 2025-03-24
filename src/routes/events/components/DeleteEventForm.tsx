import {observer} from "mobx-react-lite";
import getEventsStore from "../../../stores/events";
import {Button, Card, CardContent, TextField} from "@mui/material";
import i18n from "../../../shared/i18n/i18n.ts";

const DeleteEventForm = observer(({handleClose}: { handleClose: () => void }) => {
    const eventTime = getEventsStore().eventTime.get();
    const eventAgents = getEventsStore().selectedAgentsID.get();
    const eventPatient = getEventsStore().selectedPatientID.get();
    const eventChiefComplaint = getEventsStore().selectedChiefComplaintID.get();

    return (
        <Card
            style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '20px',
                gap: '20px',
            }}
        >
            <CardContent style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                <TextField
                    disabled={true}
                    label="Patient"
                    value={eventPatient}
                    type="text"
                    InputLabelProps={{
                        shrink: true,
                    }}
                    fullWidth
                />

                <TextField
                    disabled={true}
                    label="Agents"
                    value={eventAgents?.join(', ')}
                    type="text"
                    InputLabelProps={{
                        shrink: true,
                    }}
                    fullWidth
                />

                <TextField
                    disabled={true}
                    value={eventChiefComplaint}
                    label="Chief Complaint"
                    type="text"
                    InputLabelProps={{
                        shrink: true,
                    }}
                    fullWidth
                />

                <TextField
                    disabled={true}
                    value={eventTime}
                    label="Time"
                    type="datetime-local"
                    InputLabelProps={{
                        shrink: true
                    }}
                    fullWidth
                />

                <Button variant="contained" color={"error"}
                        onClick={async () => {
                            await getEventsStore().deleteEvent();
                            handleClose();
                        }}>
                    {i18n.get("DELETE_EVENT_BUTTON")}
                </Button>
            </CardContent>
        </Card>
    );
});

export default DeleteEventForm;