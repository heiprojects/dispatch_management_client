import {ComponentThemeWrapper} from "../../../shared/theme";
import {Button, CircularProgress, Typography} from "@mui/material";
import i18n from "../../../shared/i18n/i18n.ts";
import getInstrumentsStore from "../../../stores/instruments";


const GetInstrumentsForm = ComponentThemeWrapper(() => {
    const isLoading = getInstrumentsStore().isLoading.get()
    const errorMessage = getInstrumentsStore().errorMessage.get()

    return (<>
        <Button
            type="submit"
            variant="contained"
            color="primary"
            size={'large'}
            onClick={() => getInstrumentsStore().getInstruments(1)}
            disabled={isLoading}
            sx={{ml: 3, mt: 2, mb: 2, minWidth: "15%"}}
        >
            {isLoading ? <CircularProgress size={24} /> : i18n.get('SHOW_INSTRUMENTS')}
        </Button>
        {
            !!errorMessage && <Typography color="error">{errorMessage}</Typography>
        }
    </>)
})
export default GetInstrumentsForm;