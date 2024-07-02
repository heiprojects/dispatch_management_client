import {FormControl, InputLabel, MenuItem, Select, SelectChangeEvent} from '@mui/material';
import i18n, {TI18nKeys} from "../../i18n/i18n.ts";
import {TListEntry} from "../../../types/ui.ts";
import {observer} from "mobx-react-lite";

const ListPicker = <T, >(props: {
    label: TI18nKeys
    items: TListEntry<T>[],
    selectedItemID: number,
    onChange: (selectedItemID: number) => void
}) => {
    const {label, items, selectedItemID, onChange} = props;

    const handleChange = (event: SelectChangeEvent<number>) => {
        const selectedItem = items.find(item => item.id === event.target.value);
        if (selectedItem) {
            onChange(selectedItem.id);
        }
    };

    const selectedItem = items.find(item => item.id === selectedItemID) ?? {id: -1, value: "", label: ""}

    return (
        <FormControl
            sx={{marginTop: 2, marginBottom: 2}}
            fullWidth>
            <InputLabel
                id="list-picker-label" color={"secondary"}>{i18n.get(label)}</InputLabel>
            <Select
                labelId="list-picker-label"
                value={selectedItem.id || ''}
                onChange={handleChange}
                label={selectedItem.label}
            >
                <MenuItem value="">
                    <em>None</em>
                </MenuItem>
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