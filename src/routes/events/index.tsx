import {useEffect} from 'react';
import {Typography, Box} from '@mui/material';
import EventTable from "./components/EventsTable.tsx";
import CustomModal from "../../shared/ui-components/CustomModal";
import {ComponentThemeWrapper} from "../../shared/theme";
import getEventsStore from "../../stores/events";
import i18n from "../../shared/i18n/i18n.ts";
import GetEventsForm from "./components/GetEventsForm.tsx";
import AddEventForm from "./components/AddEventForm.tsx";
import UpdateEventForm from "./components/UpdateEventForm.tsx";
import FloatingAddButton from "../../shared/ui-components/FloatingAddButton";

const EventsPage = ComponentThemeWrapper(() => {
    useEffect(() => {
        getEventsStore().getEvents(1)
    }, []);

    return (
        <>
            <Typography component="h1" variant="h4" gutterBottom sx={{mt: 2}}>
                {i18n.get("EVENT_MANAGEMENT")}
            </Typography>
            <Box sx={{width: '100%'}}>
                <GetEventsForm/>
            </Box>
            <Box sx={{width: '100%', mt: 4}}>
                <EventTable/>
            </Box>
            <FloatingAddButton onClick={() => getEventsStore().setIsCreateModalOpen(true)}/>
            <CustomModal content={
                <AddEventForm handleClose={() => getEventsStore().setIsCreateModalOpen(false)}/>
            } modalTitle={"CREATE_EVENT_MODAL_TITLE"} handleClose={() => getEventsStore().setIsCreateModalOpen(false)}
                         isOpen={getEventsStore().isCreateModalOpen.get()}
            />
            <CustomModal content={
                <UpdateEventForm handleClose={getEventsStore().closeEditEventModal}/>
            } modalTitle={"UPDATE_EVENT_MODAL_TITLE"} handleClose={getEventsStore().closeEditEventModal}
                         isOpen={getEventsStore().isEditModalOpen.get()}
            />
        </>
    );
});

export default EventsPage;