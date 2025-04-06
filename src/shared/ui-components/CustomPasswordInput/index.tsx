import React from "react";
import {ComponentThemeWrapper} from "../../theme";
import i18n, {TI18nKeys} from "../../i18n/i18n.ts";
import {TextField, InputAdornment, IconButton} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

type TCustomTextInputProps = {
    value: string;
    label: TI18nKeys;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const CustomPasswordInput = ComponentThemeWrapper<TCustomTextInputProps>((props) => {
    const {label, onChange, value} = props;
    const [shouldShowPassword, setShouldShowPassword] = React.useState(false);

    const handleClickShowPassword = () => {
        setShouldShowPassword(!shouldShowPassword);
    };

    return (
        <TextField
            margin="normal"
            required
            fullWidth
            id={i18n.get(label)}
            label={i18n.get(label)}
            name={i18n.get(label)}
            type={shouldShowPassword ? "text" : "password"}
            value={value}
            onChange={onChange}
            InputProps={{
                endAdornment: (
                    <InputAdornment position="end">
                        <IconButton
                            aria-label="toggle password visibility"
                            onClick={handleClickShowPassword}
                            edge="end"
                        >
                            {shouldShowPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                    </InputAdornment>
                ),
            }}
        />
    );
});

export default CustomPasswordInput;