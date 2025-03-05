import {FormControl, InputLabel, MenuItem, Select, SelectChangeEvent, SxProps, Theme} from '@mui/material';
import i18n, {TI18nKeys} from "../../i18n/i18n.ts";
import {TListEntry} from "../../../types/ui.ts";
import {observer} from "mobx-react-lite";

const ListPicker = <T, >(props: {
    label: TI18nKeys
    items: TListEntry<T>[],
    selectedItemID: number,
    onChange?: (selectedItemValue: T) => void
    onChangeID?: (selectedItemID: number) => void
    sx?: SxProps<Theme>
    disabled?: boolean
    showDefault?: boolean
}) => {
    const {
        label, items, selectedItemID, onChange = () => {
        }, onChangeID = () => {
        }, sx, showDefault = true,
        disabled = false
    } = props;

    const handleChange = (event: SelectChangeEvent<number>) => {
        const selectedItem = items.find(item => item.id === event.target.value);
        if (selectedItem) {
            onChange(selectedItem.value);
            onChangeID(selectedItem.id)
        }
    };

    const selectedItem = items.find(item => item.id === selectedItemID) ?? {id: -1, value: "", label: ""}

    return (
        <FormControl
            disabled={disabled}
            sx={{marginTop: 2, marginBottom: 2, ...sx}}
            fullWidth>
            <InputLabel
                id="list-picker-label" color={"secondary"}>{i18n.get(label)}</InputLabel>
            <Select
                labelId="list-picker-label"
                value={selectedItem.id || ''}
                onChange={handleChange}
                label={selectedItem.label}
            >
                {
                    showDefault ? <MenuItem value="">
                        <em>{i18n.get("NONE_VALUE")}</em>
                    </MenuItem> : null
                }
                {items.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                        {item.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};

export default observer(ListPicker);