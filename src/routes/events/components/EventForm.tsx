import {
    Card,
    CardContent,
    TextField,
    Button,
} from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import {ComponentThemeWrapper} from '../../../shared/theme';
import i18n, {TI18nKeys} from '../../../shared/i18n/i18n.ts';
import getEventsStore from "../../../stores/events";
import PatientsAutocompleteSelector from "./autocomplete/PatientsAutocompleteSelector.tsx";
import AgentsAutocompleteSelector from "./autocomplete/AgentsAutoCompleteSelector.tsx"; // For chief complaints

const EventForm = ComponentThemeWrapper(({
                                             actionLabel,
                                             onSubmit,
                                         }: {
    actionLabel: TI18nKeys;
    handleClose: () => void;
    onSubmit: () => Promise<void>;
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
                {/* Title Field */}
                <TextField
                    label="Title"
                    variant="outlined"
                    fullWidth
                    onChange={(e) => {
                        getEventsStore().setEventTitle(e.target.value);
                    }}
                />

                {/* Patient Dropdown (single selection) */}
                <PatientsAutocompleteSelector/>

                {/* Agents Dropdown (multiple selection) */}
                <AgentsAutocompleteSelector/>

                {/* Chief Complaint Dropdown (optional field) */}
                <Autocomplete
                    options={[]}
                    getOptionLabel={(option: { id: number; description: string }) => option.description}
                    loading={false}
                    onChange={(_, newValue: { id: number; description: string } | null) => {
                        const chiefComplainID = newValue?.id ?? -1
                        getEventsStore().setSelectedChiefComplaintID([chiefComplainID]);
                    }}
                    renderInput={(params) => (
                        <TextField {...params} label="Chief Complaint" variant="outlined" fullWidth/>
                    )}
                />

                {/* Time Field */}
                <TextField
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

                {/* Note Field */}
                <TextField
                    label="Note"
                    multiline
                    rows={4}
                    variant="outlined"
                    fullWidth
                    onChange={(e) => {
                        getEventsStore().setEventNote(e.target.value);
                    }}
                />

                {/* Create Event Button */}
                <Button variant="contained" color="primary"
                        disabled={!getEventsStore().isCreateEventSubmitButtonEnabled.get()} onClick={onSubmit}>
                    {i18n.get(actionLabel)}
                </Button>
            </CardContent>
        </Card>
    );
});

export default EventForm;