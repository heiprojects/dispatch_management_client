import {
    Button,
    Box,
    CardContent, Card
} from '@mui/material';
import getAgentsStore from "../../../stores/agents";
import CustomListPicker from "../../../shared/ui-components/CustomListPicker";
import {observer} from "mobx-react-lite";
import DatePickerComponent from "../../../shared/ui-components/CustomDatePicker";
import CustomTextInput from "../../../shared/ui-components/CustomTextInput";
import i18n, {TI18nKeys} from "../../../shared/i18n/i18n.ts";
import getListsStore from "../../../stores/lists";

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
                        label={"NAME_INPUT_LABEL"}
                        value={getAgentsStore().name.get()}
                        onChange={(e) => {
                            getAgentsStore().setName(e.target.value)
                        }}
                    />
                    <CustomTextInput
                        label={"PHONE_INPUT_LABEL"}
                        value={getAgentsStore().phone.get()}
                        maxLength={8}
                        error={getAgentsStore().phone.get().length > 0 && !getAgentsStore().isPhoneNumberValid.get()}
                        onChange={(e) => {
                            getAgentsStore().setPhone(e.target.value)
                        }}
                    />
                    <CustomListPicker
                        label={"STATION_INPUT_LABEL"}
                        items={getListsStore().stationsList.get()}
                        selectedItemID={getAgentsStore().station.get().id}
                        onChange={(selectedItemID) => {
                            const stationObject = getListsStore().getStationObject(selectedItemID)
                            getAgentsStore().setStation(stationObject)
                        }}/>
                    <CustomListPicker<string>
                        label={"GENDER_LIST_LABEL"}
                        items={getListsStore().gendersList.get()}
                        selectedItemID={getAgentsStore().gender.get().id}
                        onChange={(selectedItemID) => {
                            const genderObject = getListsStore().getGenderObject(selectedItemID)
                            getAgentsStore().setGender(genderObject)
                        }}
                    />
                    <DatePickerComponent
                        label={"DATE_PICKER_LABEL"}
                        selectedDate={getAgentsStore().dateOfBirth.get()}
                        onChange={(date) => {
                            getAgentsStore().setDateOfBirth(date)
                        }}
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size={"large"}
                        disabled={!getAgentsStore().isCreateAgentSubmitButtonEnabled.get()}
                        sx={{mt: 3, mb: 2}}
                    >
                        {i18n.get(actionLabel)}
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
});

export default AgentForm;