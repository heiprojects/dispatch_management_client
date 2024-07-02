import {useState} from 'react';
import {Typography, Fab, Box} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AgentTable from "./components/AgentsTable.tsx";
import CustomModal from "../../shared/ui-components/CustomModal";
import GetAgentsForm from "./components/GetAgentsForm.tsx";
import CreateAgentForm from "./components/CreateAgentForm.tsx";
import {ComponentThemeWrapper} from "../../shared/theme";
import getAgentsStore from "../../stores/agents";
import UpdateAgentForm from "./components/UpdateAgentForm.tsx";

const AgentsPage = ComponentThemeWrapper(() => {
    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <>
            <Typography component="h1" variant="h4" gutterBottom sx={{mt: 2}}>
                Agent Management
            </Typography>
            <Box sx={{width: '100%'}}>
                <GetAgentsForm/>
            </Box>
            <Box sx={{width: '100%', mt: 4}}>
                <AgentTable/>
            </Box>
            <Fab
                color="primary"
                aria-label="add"
                onClick={handleClickOpen}
                sx={{position: 'fixed', bottom: 16, right: 16, width: 65, height: 65}}
            >
                <AddIcon fontSize="large"/>
            </Fab>
            <CustomModal content={
                <CreateAgentForm handleClose={handleClose}/>
            } modalTitle={"CREATE_AGENT_MODAL_TITLE"} handleClose={handleClose} isOpen={open}
            />
            <CustomModal content={
                <UpdateAgentForm handleClose={getAgentsStore().closeEditAgentModal}/>
            } modalTitle={"UPDATE_AGENT_MODAL_TITLE"} handleClose={getAgentsStore().closeEditAgentModal} isOpen={getAgentsStore().isEditModalOpen.get()}
            />
        </>
    );
});

export default AgentsPage;