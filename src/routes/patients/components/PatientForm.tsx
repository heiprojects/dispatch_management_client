import {
    Button,
    Box,
    CardContent, Card
} from '@mui/material';
import getPatientsStore from "../../../stores/patients";
import {observer} from "mobx-react-lite";
import DatePickerComponent from "../../../shared/ui-components/CustomDatePicker";
import CustomTextInput from "../../../shared/ui-components/CustomTextInput";
import i18n, {TI18nKeys} from "../../../shared/i18n/i18n.ts";

const PatientForm = observer(({actionLabel, actionType, isEnabled, isEditable, handleClose, onSubmit}: {
    actionLabel: TI18nKeys,
    actionType: "add" | "delete"
    isEditable: boolean
    isEnabled: boolean
    handleClose: () => void,
    onSubmit: () => Promise<void>
}) => {

    return (
        <Box component="form"
             onSubmit={async (e) => {
                 e.preventDefault()
                 await onSubmit()
                 handleClose()
             }}
             noValidate
             sx={{mt: 1, display: "flex", flexDirection: "column", justifyContent: "center"}}>
            <Card
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '20px',
                    gap: '20px',
                }}
            >
                <CardContent style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                    <CustomTextInput
                        disabled={!isEditable}
                        label={"NAME_INPUT_LABEL"}
                        value={getPatientsStore().name.get()}
                        onChange={(e) => {
                            getPatientsStore().setName(e.target.value)
                        }}
                    />

                    <CustomTextInput
                        disabled={!isEditable}
                        label={"LOCATION_INPUT_LABEL"}
                        value={getPatientsStore().location.get()}
                        onChange={(e) => {
                            getPatientsStore().setLocation(e.target.value)
                        }}/>

                    <DatePickerComponent
                        disabled={!isEditable}
                        label={"DATE_PICKER_LABEL"}
                        selectedDate={getPatientsStore().dateOfBirth.get()}
                        onChange={(date) => {
                            console.warn("e.target.value, DATE OF BIRTH", date)
                            getPatientsStore().setDateOfBirth(date)
                        }}
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color={actionType === "add"? "primary": "error"}
                        disabled={!isEnabled}
                        sx={{mt: 3, mb: 2}}
                    >
                        {i18n.get(actionLabel)}
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
});

export default PatientForm;