import {ComponentThemeWrapper} from "../../../shared/theme";
import {Button, Typography} from "@mui/material";
import i18n from "../../../shared/i18n/i18n.ts";
import getAgentsStore from "../../../stores/agents";
import getEventsStore from "../../../stores/events";


const GetEventsForm = ComponentThemeWrapper(() => {
    const errorMessage = getAgentsStore().errorMessage.get()
    return (<>
        <Button
            type="submit"
            variant="contained"
            color="primary"
            size={'large'}
            onClick={() => getEventsStore().getEvents(1)}
            sx={{ml: 3, mt: 2, mb: 2, minWidth: "15%"}}
        >
            {i18n.get('SHOW_EVENTS')}
        </Button>
        {!!errorMessage && <Typography color="error">{errorMessage}</Typography>}
    </>)
})
export default GetEventsForm;