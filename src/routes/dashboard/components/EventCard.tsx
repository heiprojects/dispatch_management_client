import React from 'react';
import { Card, CardContent, Typography, Box, Avatar, Tooltip } from '@mui/material';
import { TEvent } from '../../../types/data';

type EventCardProps = {
    event: TEvent;
    onClick: (event: TEvent) => void;
};

const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
    const getInitials = (name: string) => {
        const [firstName, lastName] = name.split(' ');
        return `${firstName[0]}${lastName ? lastName[0] : ''}`.toUpperCase();
    };

    return (
        <Card onClick={() => onClick(event)} style={{ margin: '10px', cursor: 'pointer', width: '100%' }}>
            <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6">{event.patient.name}</Typography>
                    <Box display="flex">
                        {event.agents.slice(0, 3).map((agent) => (
                            <Tooltip key={agent.id} title={agent.name}>
                                <Avatar style={{ marginLeft: 5 }}>{getInitials(agent.name)}</Avatar>
                            </Tooltip>
                        ))}
                        {event.agents.length > 3 && (
                            <Tooltip title={`${event.agents.length - 3} more agents`}>
                                <Avatar style={{ marginLeft: 5 }}>+{event.agents.length - 3}</Avatar>
                            </Tooltip>
                        )}
                    </Box>
                </Box>
                <Typography variant="body2">{event.category}</Typography>
                <Box display="flex" justifyContent="space-between" mt={1}>
                    <Typography variant="body2">{event.time.toDateString()}</Typography>
                    <Typography variant="body2">{event.event_status}</Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default EventCard;