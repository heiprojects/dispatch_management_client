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
import AgentPhoneInput from "./AgentPhoneInput.tsx";

const AgentForm = observer(({actionLabel, actionType, isEditable, handleClose, onSubmit}: {
    actionLabel: TI18nKeys,
    actionType: "add" | "delete"
    isEditable: boolean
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
                        disabled={!isEditable}
                        label={"NAME_INPUT_LABEL"}
                        value={getAgentsStore().name.get()}
                        onChange={(e) => {
                            getAgentsStore().setName(e.target.value)
                        }}
                    />
                    <AgentPhoneInput disabled={!isEditable}/>
                    <CustomListPicker<string>
                        label={"GENDER_LIST_LABEL"}
                        disabled={!isEditable}
                        items={getListsStore().gendersList.get()}
                        selectedItemID={getAgentsStore().gender.get().id}
                        onChangeID={(selectedItemID) => {
                            const genderObject = getListsStore().getGenderObject(selectedItemID)
                            getAgentsStore().setGender(genderObject)
                        }}
                    />
                    <DatePickerComponent
                        label={"DATE_PICKER_LABEL"}
                        disabled={!isEditable}
                        selectedDate={getAgentsStore().dateOfBirth.get()}
                        onChange={(date) => {
                            getAgentsStore().setDateOfBirth(date)
                        }}
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color={actionType === "add"? "primary": "error"}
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