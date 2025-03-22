import {
    Card,
    CardContent,
    TextField,
    Button,
} from '@mui/material';
import {ComponentThemeWrapper} from '../../../shared/theme';
import i18n, {TI18nKeys} from '../../../shared/i18n/i18n.ts';
import getEventsStore from "../../../stores/events";
import PatientsAutocompleteSelector from "./autocomplete/PatientsAutocompleteSelector.tsx";
import AgentsAutocompleteSelector from "./autocomplete/AgentsAutoCompleteSelector.tsx";
import ChiefComplaintsAutocompleteSelector from "./autocomplete/ChiefComplaintsAutoCompleteSelector.tsx"; // For chief complaints

const EventForm = ComponentThemeWrapper(({actionLabel, actionType, isEnabled, isEditable, onSubmit}: {
    actionLabel: TI18nKeys,
    actionType: "add" | "delete"
    isEditable: boolean
    isEnabled: boolean
    handleClose: () => void,
    onSubmit: () => Promise<void>
}) => {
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
                {/* Patient Dropdown (single selection) */}
                <PatientsAutocompleteSelector isEnabled={isEditable}/>

                {/* Agents Dropdown (multiple selection) */}
                <AgentsAutocompleteSelector isEnabled={isEditable}/>

                <ChiefComplaintsAutocompleteSelector isEnabled={isEditable}/>

                {/* Time Field */}
                <TextField
                    disabled={!isEditable}
                    label="Time"
                    type="datetime-local"
                    InputLabelProps={{
                        shrink: true,
                    }}
                    fullWidth
                    onChange={(e) => {
                        getEventsStore().setEventTime(e.target.value);
                    }}
                />


                {/* Create Event Button */}
                <Button variant="contained" color={actionType === "add" ? "primary" : "error"}
                        disabled={!isEnabled} onClick={onSubmit}>
                    {i18n.get(actionLabel)}
                </Button>
            </CardContent>
        </Card>
    );
});

export default EventForm;