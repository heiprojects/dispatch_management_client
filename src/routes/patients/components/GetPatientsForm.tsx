import {ComponentThemeWrapper} from "../../../shared/theme";
import {Button, CircularProgress, Typography} from "@mui/material";
import i18n from "../../../shared/i18n/i18n.ts";
import getPatientsStore from "../../../stores/patients";


const GetPatientsForm = ComponentThemeWrapper(() => {
    const isLoading = getPatientsStore().isLoading.get()
    const errorMessage = getPatientsStore().errorMessage.get()

    return <Button
        type="submit"
        variant="contained"
        color="primary"
        size={'large'}
        onClick={() => getPatientsStore().getPatients(1)}
        disabled={isLoading}
        sx={{ml: 3,mt: 2, mb: 2, minWidth: "15%"}}
    >
        {isLoading ? <CircularProgress size={24} /> : i18n.get('SHOW_PATIENTS')}
        {!!errorMessage && <Typography color="error">{errorMessage}</Typography>}
    </Button>
})
export default GetPatientsForm;