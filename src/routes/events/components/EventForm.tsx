import {
    Box,
    Card,
    CardContent,
    TextField,
    Button,
} from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import { ComponentThemeWrapper } from '../../../shared/theme';
import { TI18nKeys } from '../../../shared/i18n/i18n.ts';
import getPatientsStore from '../../../stores/patients';
import getNavigationStore from '../../../stores/navigation';
import CustomAutoComplete from "../../../shared/ui-components/CustomAutoComplete";
import getEventsStore from "../../../stores/events"; // For chief complaints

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
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
                <Box>
                    <CustomAutoComplete
                        label="PATIENT_AUTOCOMPLETE"
                        isLoading={getPatientsStore().isAutoCompleteLoading.get()}
                        options={getPatientsStore().patientsQueryResult.get().map((p) => ({
                            id: p.id,
                            name: p.name,
                        }))}
                        queryString={getPatientsStore().patientNameQuery.get()}
                        setQueryString={(query: string) => {
                            getPatientsStore().setPatientNameQuery(query);
                            getPatientsStore().getPatientsByPatientName();
                        }}
                        setOptions={(options: { id: number; name: string }[]) => {
                            if (options.length > 0) {
                                // Only one patient should be selected
                                getEventsStore().setSelectedPatientID(options[0].id ?? -1);
                            }
                        }}
                        onAddNewValuePressed={() => {
                            getNavigationStore().navigateTo('patients');
                        }}
                    />
                </Box>

                {/* Agents Dropdown (multiple selection) */}
                <Autocomplete
                    multiple
                    options={[]}
                    getOptionLabel={(option: { id: number; name: string }) => option.name}
                    // loading={getAgentsStore().isAutoCompleteLoading.get()}
                    loading={false}
                    onChange={(_, newValue: { id: number; name: string }[]) => {
                        // Save an array of selected agent IDs
                        getEventsStore().setSelectedAgentsID(newValue.map((agent) => agent.id));
                    }}
                    renderInput={(params) => (
                        <TextField {...params} label="Agents" variant="outlined" fullWidth />
                    )}
                />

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
                        <TextField {...params} label="Chief Complaint" variant="outlined" fullWidth />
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
                <Button variant="contained" color="primary" onClick={onSubmit}>
                    {actionLabel}
                </Button>
            </CardContent>
        </Card>
    );
});

export default EventForm;