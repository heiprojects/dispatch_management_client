import {ComponentThemeWrapper} from "../../theme";
import i18n, {TI18nKeys} from "../../i18n/i18n.ts";
import {TextField} from "@mui/material";

type TCustomTextInputProps = {
    value: string;
    label: TI18nKeys;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type?: React.HTMLInputTypeAttribute;
    maxLength?: number;
    error?: boolean; // Add error prop
    helperText?: string; // Add helperText prop for error messages
    disabled?: boolean
}

const CustomTextInput = ComponentThemeWrapper<TCustomTextInputProps>((props) => {
    const {type = "text", label, onChange, value, maxLength, error, helperText, disabled = false} = props;
    return (
        <TextField
            disabled={disabled}
            margin="normal"
            required
            fullWidth
            id={i18n.get(label)}
            label={i18n.get(label)}
            name={i18n.get(label)}
            type={type}
            value={value}
            onChange={onChange}
            defaultValue={""}
            inputProps={{maxLength}}
            error={error} // Use the error prop
            helperText={error ? helperText : ''} // Show helper text if there is an error
            sx={{
                '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                        borderColor: error ? 'red' : '', // Change border color to red if there is an error
                    },
                    '&:hover fieldset': {
                        borderColor: error ? 'red' : '', // Change border color to red on hover if there is an error
                    },
                    '&.Mui-focused fieldset': {
                        borderColor: error ? 'red' : '', // Change border color to red when focused if there is an error
                    },
                },
            }}
        />
    );
});

export default CustomTextInput;