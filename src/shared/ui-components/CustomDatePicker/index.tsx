import i18n, {TI18nKeys} from '../../i18n/i18n';
import {TextField} from "@mui/material";
import {ChangeEvent} from "react";

type DatePickerProps = {
    label: TI18nKeys;
    selectedDate: string
    disabled?: boolean
    onChange: (date: string) => void;
};

const DatePickerComponent = (props: DatePickerProps) => {
    const {label, selectedDate, onChange, disabled = false} = props;

    const handleDateChange = (event: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        onChange(event.target.value);
    };

    return (
        <TextField
            disabled={disabled}
            margin="normal"
            required
            fullWidth
            id={i18n.get(label)}
            label={i18n.get(label)}
            name={i18n.get(label)}
            type={'date'}
            value={selectedDate}
            onChange={handleDateChange}
        />
    );
};

export default (DatePickerComponent);