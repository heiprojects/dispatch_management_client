import {
    Button,
    Box,
    Grid
} from '@mui/material';
import getAgentsStore from "../../../stores/agents";
import CustomListPicker from "../../../shared/ui-components/CustomListPicker";
import {GENDER_LIST} from "../../../constants/lists.ts";
import {TGender} from "../../../types/data.ts";
import {observer} from "mobx-react-lite";
import DatePickerComponent from "../../../shared/ui-components/CustomDatePicker";
import CustomTextInput from "../../../shared/ui-components/CustomTextInput";
import i18n, {TI18nKeys} from "../../../shared/i18n/i18n.ts";

const AgentForm = observer(({actionLabel, handleClose, onSubmit}: {
    actionLabel: TI18nKeys,
    handleClose: () => void,
    onSubmit: () => Promise<void>
}) => {

    return (
        <Box component="form"
             onSubmit={async (e) => {
                 e.preventDefault();
                 await onSubmit()
                 handleClose();
             }}
             noValidate
             sx={{mt: 1, display: "flex", flexDirection: "column", justifyContent: "center"}}>
            <Grid container spacing={2}>
                <Grid item xs={4}>
                    <CustomTextInput
                        label={"NAME_INPUT_LABEL"}
                        value={getAgentsStore().name.get()}
                        onChange={(e) => {
                            getAgentsStore().setName(e.target.value)
                        }}
                    />
                </Grid>
                <Grid item xs={4}>
                    <CustomTextInput
                        label={"PHONE_INPUT_LABEL"}
                        value={getAgentsStore().phone.get()}
                        onChange={(e) => {
                            getAgentsStore().setPhone(e.target.value)
                        }}
                    />
                </Grid>
                <Grid item xs={4}>
                    <CustomTextInput
                        label={"STATION_INPUT_LABEL"}
                        value={getAgentsStore().station.get()}
                        onChange={(e) => {
                            getAgentsStore().setStation(e.target.value)
                        }}/>
                </Grid>
                <Grid item xs={4}>
                    <CustomListPicker<TGender>
                        label={"GENDER_LIST_LABEL"}
                        items={GENDER_LIST}
                        selectedItem={getAgentsStore().gender.get()}
                        onChange={(selectedItem) => {
                            getAgentsStore().setGender(selectedItem)
                        }}
                    />
                </Grid>
                <Grid item xs={4}>
                    <DatePickerComponent
                        label={"DATE_PICKER_LABEL"}
                        selectedDate={getAgentsStore().dateOfBirth.get()}
                        onChange={(date) => {
                            getAgentsStore().setDateOfBirth(date)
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
                {i18n.get(actionLabel)}
            </Button>
        </Box>
    );
});

export default AgentForm;