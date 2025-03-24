import React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import i18n, {TI18nKeys} from "../../i18n/i18n.ts";

interface CustomAutocompleteProps {
    isLoading: boolean;
    isEnabled: boolean;
    options: { id: number, name: string }[];
    queryString: string;
    setQueryString: (query: string) => void;
    setOptions: (options: { id: number, name: string }[]) => void;
    shouldShowAddNewOption: boolean;
    onAddNewValuePressed: () => void
    label: TI18nKeys
}

const CustomAutocomplete: React.FC<CustomAutocompleteProps> = ({
                                                                   isEnabled,
                                                                   isLoading,
                                                                   options,
                                                                   queryString,
                                                                   setQueryString,
                                                                   setOptions,
                                                                   shouldShowAddNewOption = false,
                                                                   onAddNewValuePressed = () => {
                                                                   },
                                                                   label
                                                               }) => {
    const handleInputChange = (_: React.ChangeEvent<object>, value: string) => {
        setQueryString(value);
    };

    const handleOptionSelect = (_: React.ChangeEvent<object>, value: string | { id: number, name: string } | null) => {
        if (typeof value === "string") {
            if (value === 'Add New Option') {
                onAddNewValuePressed()
            }
        } else if (value) {
            setOptions([value]);
        }
    };

    return (
        <Autocomplete
            disabled={!isEnabled}
            options={shouldShowAddNewOption ? [...options, 'Add New Option'] : options}
            getOptionLabel={(option) => {
                if (typeof option === "string") {
                    return option
                } else if ("name" in option) {
                    return option.name
                } else {
                    return ""
                }
            }}
            onInputChange={handleInputChange}
            inputValue={queryString}
            onChange={handleOptionSelect}
            loading={isLoading}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={i18n.get(label)}
                    variant="outlined"
                    InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                            <>
                                {isLoading ? <CircularProgress color="inherit" size={20}/> : null}
                                {params.InputProps.endAdornment}
                            </>
                        ),
                    }}
                />
            )}
            sx={{minWidth: 300}}
        />
    );
};

export default CustomAutocomplete;
