import React, {useState} from 'react';
import {
    Box,
    Card,
    CardContent,
    TextField,
    Avatar,
    IconButton,
    FormControlLabel,
    Switch,
    Typography,
    Autocomplete
} from '@mui/material';
import Map from '@mui/icons-material/Map';
import AddIcon from '@mui/icons-material/Add';
import {ComponentThemeWrapper} from "../../../shared/theme";
import {TI18nKeys} from "../../../shared/i18n/i18n.ts";
import getEventsStore from "../../../stores/events";

interface Agent {
    id: number;
    name: string;
}

interface Patient {
    id: number;
    name: string;
}

const agents: Agent[] = [
    {id: 1, name: 'Alice Johnson'},
    {id: 2, name: 'Bob Smith'},
    {id: 3, name: 'Charlie Brown'},
    // Add more agents as needed
];

const patients: Patient[] = [
    {id: 1, name: 'John Doe'},
    {id: 2, name: 'Jane Roe'},
    {id: 3, name: 'Richard Roe'},
    // Add more patients as needed
];

const EventForm = ComponentThemeWrapper(({}: {
    actionLabel: TI18nKeys,
    handleClose: () => void,
    onSubmit: () => Promise<void>
}) => {
    const [selectedAgents, setSelectedAgents] = useState<Agent[]>([]);
    const [selectedPatients, setSelectedPatients] = useState<Patient[]>([]);

    const handleAgentChange = (_: React.ChangeEvent<object>, value: Agent[]) => {
        setSelectedAgents(value);
    };

    const handlePatientChange = (_: React.ChangeEvent<object>, value: Patient[]) => {
        setSelectedPatients(value);
    };

    const handleAddAgent = () => {
    };

    const handleAddPatient = () => {
    };


    return (
        <Card style={{display: 'flex', flexDirection: 'row', padding: '20px', gap: '20px'}}>
            <CardContent style={{flex: 2, display: 'flex', flexDirection: 'column', gap: '20px'}}>
                <TextField label="Event Title" variant="outlined" fullWidth/>
                <TextField label="Category" variant="outlined" fullWidth/>
                <Box display="flex" justifyContent="center" alignItems="center" height="200px" bgcolor="#f0f0f0">
                    <Map/>
                    <Typography variant="body2">Map Component</Typography>
                </Box>
            </CardContent>
            <CardContent style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '20px'}}>
                <Box style={{border: '1px solid #ccc', padding: '10px', borderRadius: '5px'}}>
                    <Box style={{display: 'flex', gap: '10px', marginBottom: '10px'}}>
                        {selectedAgents.map(agent => (
                            <Avatar key={agent.id} style={{backgroundColor: '#2196f3', color: '#fff'}}>
                                {agent.name.split(' ').map(n => n[0]).join('')}
                            </Avatar>
                        ))}
                    </Box>
                    <Box style={{display: 'flex', alignItems: 'center'}}>
                        <Autocomplete
                            multiple
                            options={agents}
                            getOptionLabel={option => option.name}
                            onChange={handleAgentChange}
                            renderInput={params => <TextField {...params} label="Search Agents" variant="outlined"/>}
                            style={{flexGrow: 1}}
                        />
                        <IconButton onClick={handleAddAgent} style={{marginLeft: '10px'}}>
                            <AddIcon/>
                        </IconButton>
                    </Box>
                </Box>
                <Box style={{border: '1px solid #ccc', padding: '10px', borderRadius: '5px'}}>
                    <Box style={{display: 'flex', gap: '10px', marginBottom: '10px'}}>
                        {selectedPatients.map(patient => (
                            <Avatar key={patient.id} style={{backgroundColor: '#4caf50', color: '#fff'}}>
                                {patient.name.split(' ').map(n => n[0]).join('')}
                            </Avatar>
                        ))}
                    </Box>
                    <Box style={{display: 'flex', alignItems: 'center'}}>
                        <Autocomplete
                            multiple
                            options={patients}
                            getOptionLabel={option => option.name}
                            onChange={handlePatientChange}
                            renderInput={params => <TextField {...params} label="Search Patients" variant="outlined"/>}
                            style={{flexGrow: 1}}
                        />
                        <IconButton onClick={handleAddPatient} style={{marginLeft: '10px'}}>
                            <AddIcon/>
                        </IconButton>
                    </Box>
                </Box>
                <FormControlLabel
                    control={<Switch checked={getEventsStore().isAIAssisted.get()} onChange={(_, newValue) => {
                        getEventsStore().setIsAIAssisted(newValue);
                    }}/>}
                    label="AI Assisted"
                />
            </CardContent>
        </Card>
    );
});

export default EventForm;