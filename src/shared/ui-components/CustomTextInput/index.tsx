import {ComponentThemeWrapper} from "../../theme";
import i18n, {TI18nKeys} from "../../i18n/i18n.ts";
import {TextField} from "@mui/material";

type TCustomTextInputProps = {
    value: string
    label: TI18nKeys
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    type?: React.HTMLInputTypeAttribute
}

const CustomTextInput = ComponentThemeWrapper<TCustomTextInputProps>((props) => {
    const {type = "text", label, onChange, value} = props
    return <TextField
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
    />
})
export default CustomTextInput