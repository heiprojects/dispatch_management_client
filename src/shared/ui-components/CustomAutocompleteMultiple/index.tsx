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
    onAddNewValuePressed: () => void;
    label: TI18nKeys;
}

const CustomAutocompleteMultiple: React.FC<CustomAutocompleteProps> = ({
                                                                           isLoading,
                                                                           isEnabled,
                                                                           options,
                                                                           queryString,
                                                                           setQueryString,
                                                                           setOptions,
                                                                           onAddNewValuePressed,
                                                                           label
                                                                       }) => {
    const handleInputChange = (_: React.ChangeEvent<object>, value: string) => {
        setQueryString(value);
    };

    const handleOptionSelect = (_: React.ChangeEvent<object>, value: {
        id: number,
        name: string
    }[]) => {
        if (value.some(option => option.id === -1)) {
            onAddNewValuePressed()
        } else {
            setOptions(value);
        }
    };

    return (
        <Autocomplete
            multiple
            disabled={!isEnabled}
            options={options.length === 0 ? [{id: -1, name: 'Add New Option'}] : options}
            getOptionLabel={(option) => {
                return option.name;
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

export default CustomAutocompleteMultiple;