import {ComponentThemeWrapper} from "../../shared/theme";
import {Box, Typography} from "@mui/material";
import CustomModal from "../../shared/ui-components/CustomModal";
import GetInstrumentsForm from "./components/GetInstrumentsForm.tsx";
import InstrumentTable from "./components/InstrumentsTable.tsx";
import CreateInstrumentForm from "./components/CreateInstrumentForm.tsx";
import FloatingAddButton from "../../shared/ui-components/FloatingAddButton";
import getInstrumentsStore from "../../stores/instruments";
import UpdateInstrumentForm from "./components/UpdateInstrumentForm.tsx";
import {useEffect} from "react";

const InstrumentsRoute = ComponentThemeWrapper(() => {
    useEffect(() => {
        getInstrumentsStore().getInstruments(1);
    }, []);

    return (
        <>
            <Typography component="h1" variant="h4" gutterBottom sx={{mt: 2}}>
                Instruments Management
            </Typography>
            <Box sx={{width: '100%'}}>
                <GetInstrumentsForm/>
            </Box>
            <Box sx={{width: '100%', mt: 4}}>
                <InstrumentTable/>
            </Box>
            <FloatingAddButton onClick={() => getInstrumentsStore().setIsCreateModalOpen(true)}/>
            <CustomModal content={
                <CreateInstrumentForm handleClose={getInstrumentsStore().closeCreateInstrumentModal}/>
            } modalTitle={"CREATE_INSTRUMENT_MODAL_TITLE"}
                         handleClose={getInstrumentsStore().closeCreateInstrumentModal}
                         isOpen={getInstrumentsStore().isCreateModalOpen.get()}
            />
            <CustomModal content={
                <UpdateInstrumentForm handleClose={getInstrumentsStore().closeEditInstrumentModal}/>
            } modalTitle={"UPDATE_INSTRUMENT_MODAL_TITLE"} handleClose={getInstrumentsStore().closeEditInstrumentModal}
                         isOpen={getInstrumentsStore().isEditModalOpen.get()}
            />
        </>
    );
});
export default InstrumentsRoute