import { Box } from '@mui/material';
import getAgentsStore from '../../../stores/agents';
import CustomTextInput from "../../../shared/ui-components/CustomTextInput";
import {COUNTRY_PHONE_CODES, TCountryCode} from "../../../constants/country-phone-codes.ts";
import CustomListPicker from "../../../shared/ui-components/CustomListPicker";
import {ComponentThemeWrapper} from "../../../shared/theme";

const AgentPhoneInput = ComponentThemeWrapper((props: {disabled: boolean}) => {
    const { disabled = false } = props;
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <CustomListPicker<TCountryCode>
                disabled={disabled}
                showDefault={false}
                label={"COUNTRY_CODE_LABEL"}
                items={COUNTRY_PHONE_CODES}
                selectedItemID={getAgentsStore().countryCodeID.get()}
                onChangeID={(selectedItemID) => {
                    getAgentsStore().setCountryCodeID(selectedItemID);
                }}
                onChange={(selectedItemValue) => {
                    getAgentsStore().setCountryCode(selectedItemValue);
                }}
            />

            {/* Phone Number Input */}
            <CustomTextInput
                disabled={disabled}
                label={"PHONE_INPUT_LABEL"}
                value={getAgentsStore().phone.get()}
                maxLength={8}
                error={
                    getAgentsStore().phone.get().length > 0 &&
                    !getAgentsStore().isPhoneNumberValid.get()
                }
                onChange={(e) => {
                    getAgentsStore().setPhone(e.target.value);
                }}
            />
        </Box>
    );
});

export default AgentPhoneInput;