import {
    Box,
    Card,
    CardContent,
    TextField,
    FormControlLabel,
    Switch, Typography,
} from '@mui/material';
import {ComponentThemeWrapper} from "../../../shared/theme";
import {TI18nKeys} from "../../../shared/i18n/i18n.ts";
import getEventsStore from "../../../stores/events";
import getPatientsStore from "../../../stores/patients";
import CustomAutoComplete from "../../../shared/ui-components/CustomAutoComplete";
import getNavigationStore from "../../../stores/navigation";
import Map from '@mui/icons-material/Map';


const EventForm = ComponentThemeWrapper(({}: {
    actionLabel: TI18nKeys,
    handleClose: () => void,
    onSubmit: () => Promise<void>
}) => {
    return (
        <Card style={{display: 'flex', flexDirection: 'row', padding: '20px', gap: '20px'}}>
            <CardContent style={{flex: 2, display: 'flex', flexDirection: 'column', gap: '20px'}}>
                <TextField label="Event Title" variant="outlined" fullWidth/>
                <TextField label="Category" variant="outlined" fullWidth/>
                <Box display="flex" justifyContent="center" alignItems="center" height="200px" bgcolor="#f0f0f0">
                    <Map/>
                    <Typography variant="body2">Map Component</Typography>
                </Box>
            </CardContent>
            <CardContent style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '20px'}}>
                <Box style={{padding: '10px', display: "flex", justifyContent: "center", alignItems: "center"}}>
                    <CustomAutoComplete
                        label={"PATIENT_AUTOCOMPLETE"}
                        isLoading={getPatientsStore().isAutoCompleteLoading.get()}
                        options={getPatientsStore().patientsQueryResult.get().map(p => {
                            return {
                                id: p.id, name:
                                p.name
                            }
                        })}
                        queryString={getPatientsStore().patientNameQuery.get()}
                        setQueryString={(query: string) => {
                            getPatientsStore().setPatientNameQuery(query)
                            getPatientsStore().getPatientsByPatientName()
                        }}
                        setOptions={(options: { id: number, name:string }[]) => {
                            getEventsStore().setSelectedPatientsID(options[0].id ?? -1)
                        }}
                        onAddNewValuePressed={() => {
                            getNavigationStore().navigateTo("patients")
                        }}
                    />
                </Box>
                <FormControlLabel
                    control={<Switch checked={getEventsStore().isAIAssisted.get()} onChange={(_, newValue) => {
                        getEventsStore().setIsAIAssisted(newValue);
                    }}/>}
                    label="AI Assisted"
                />
            </CardContent>
        </Card>
    )
        ;
});

export default EventForm;