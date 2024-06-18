import {
    Button,
    Box,
    Grid
} from '@mui/material';
import getPatientsStore from "../../../stores/patients";
import {observer} from "mobx-react-lite";
import DatePickerComponent from "../../../shared/ui-components/CustomDatePicker";
import CustomTextInput from "../../../shared/ui-components/CustomTextInput";
import i18n from "../../../shared/i18n/i18n.ts";

const PatientForm = observer(({handleClose}: { handleClose: () => void }) => {

    return (
        <Box component="form"
             onSubmit={async (e) => {
                 e.preventDefault()
                 await getPatientsStore().createPatient()
                 handleClose()
             }}
             noValidate
             sx={{mt: 1, display: "flex", flexDirection: "column", justifyContent: "center"}}>
            <Grid container spacing={2}>
                <Grid item xs={4}>
                    <CustomTextInput
                        label={"NAME_INPUT_LABEL"}
                        value={getPatientsStore().name.get()}
                        onChange={(e) => {
                            getPatientsStore().setName(e.target.value)
                        }}
                    />
                </Grid>
                <Grid item xs={4}>
                    <CustomTextInput
                        label={"STATION_INPUT_LABEL"}
                        value={getPatientsStore().location.get()}
                        onChange={(e) => {
                            getPatientsStore().setLocation(e.target.value)
                        }}/>
                </Grid>
                <Grid item xs={4}>
                    <DatePickerComponent
                        label={"DATE_PICKER_LABEL"}
                        selectedDate={getPatientsStore().dateOfBirth.get()}
                        onChange={(date) => {
                            console.warn("e.target.value, DATE OF BIRTH", date)
                            getPatientsStore().setDateOfBirth(date)
                        }}
                    />
                </Grid>
            </Grid>
            {/*{error && <Typography color="error">{error}</Typography>}*/}
            <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{mt: 3, mb: 2}}
            >
                {i18n.get("CREATE_PATIENT_BUTTON")}
            </Button>
        </Box>
    );
});

export default PatientForm;