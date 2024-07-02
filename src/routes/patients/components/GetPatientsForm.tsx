import {ComponentThemeWrapper} from "../../../shared/theme";
import {Button} from "@mui/material";
import i18n from "../../../shared/i18n/i18n.ts";
import getPatientsStore from "../../../stores/patients";


const GetPatientsForm = ComponentThemeWrapper(() => {

    return <Button
        type="submit"
        variant="contained"
        color="primary"
        size={'large'}
        onClick={() => getPatientsStore().getPatients(1)}
        sx={{mt: 2, mb: 2}}
    >
        {i18n.get('SHOW_PATIENTS')}
    </Button>
})
export default GetPatientsForm;