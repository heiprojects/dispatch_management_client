import React from 'react';
import { Typography, Box } from '@mui/material';
import EventCard from './EventCard';
import { TEvent } from '../../../types/data';
import i18n, {TI18nKeys} from "../../../shared/i18n/i18n.ts";

type EventSectionProps = {
    title: TI18nKeys;
    events: TEvent[];
    onCardClick: (event: TEvent) => void;
};

const EventSection: React.FC<EventSectionProps> = ({ title, events, onCardClick }) => {
    return (
        <div style={{ marginBottom: '20px' }}>
            <Typography variant="h5" style={{ margin: '20px 0' }}>
                {i18n.get(title)}
            </Typography>
            {events.map((event) => (
                <Box key={event.id} mb={2}>
                    <EventCard event={event} onClick={onCardClick} />
                </Box>
            ))}
        </div>
    );
};

export default EventSection;