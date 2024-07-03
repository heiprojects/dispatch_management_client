import {ComponentThemeWrapper} from "../../../shared/theme";
import {Button} from "@mui/material";
import i18n from "../../../shared/i18n/i18n.ts";
import getInstrumentsStore from "../../../stores/instruments";


const GetInstrumentsForm = ComponentThemeWrapper(() => {

    return <Button
        type="submit"
        variant="contained"
        color="primary"
        size={'large'}
        onClick={() => getInstrumentsStore().getInstruments()}
        sx={{ml: 3,mt: 2, mb: 2, minWidth: "15%"}}
    >
        {i18n.get('SHOW_INSTRUMENTS')}
    </Button>
})
export default GetInstrumentsForm;