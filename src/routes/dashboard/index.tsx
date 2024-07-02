import {ComponentThemeWrapper} from "../../shared/theme";
import {Container} from "@mui/material";
import EventSection from "./components/EventSection.tsx";
import getDashboardStore from "../../stores/dashboard";


const DashboardRoute = ComponentThemeWrapper(() => {
    const events = getDashboardStore().data.get();

    const happeningNowEvents = events.filter((event) => event.event_status === 'Happening Now');
    const completedEvents = events.filter((event) => event.event_status === 'Completed');

    return (
        <Container maxWidth={false}>
            <EventSection title={"HAPPENING_NOW"} events={happeningNowEvents}
                          onCardClick={getDashboardStore().handleCardClick}/>
            <EventSection title={"COMPLETED_EVENTS"} events={completedEvents}
                          onCardClick={getDashboardStore().handleCardClick}/>
        </Container>
    );
})
export default DashboardRoute
