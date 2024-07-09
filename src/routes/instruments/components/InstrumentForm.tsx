import {
    Button,
    Box,
    Grid
} from '@mui/material';
import getInstrumentsStore from "../../../stores/instruments";
import {observer} from "mobx-react-lite";
import CustomTextInput from "../../../shared/ui-components/CustomTextInput";
import i18n, {TI18nKeys} from "../../../shared/i18n/i18n.ts";
import CustomListPicker from "../../../shared/ui-components/CustomListPicker";
import getListsStore from "../../../stores/lists";

const InstrumentForm = observer(({actionLabel, handleClose, onSubmit}: {
    actionLabel: TI18nKeys,
    handleClose: () => void,
    onSubmit: () => Promise<void>
}) => {
    return (
        <Box component="form"
             onSubmit={async (e) => {
                 e.preventDefault()
                 await onSubmit()
                 handleClose()
             }}
             noValidate
             sx={{mt: 1, display: "flex", flexDirection: "column", justifyContent: "center"}}>
            <Grid container spacing={2}>
                <Grid item xs={4}>
                    <CustomTextInput
                        label={"NAME_INPUT_LABEL"}
                        value={getInstrumentsStore().name.get()}
                        onChange={(e) => {
                            getInstrumentsStore().setName(e.target.value)
                        }}
                    />
                </Grid>
                <Grid item xs={4}>
                    <CustomListPicker
                        label={"STATION_INPUT_LABEL"}
                        items={getListsStore().stationsList.get()}
                        selectedItemID={getInstrumentsStore().station.get().id}
                        onChange={(selectedItemID) => {
                            const stationObject = getListsStore().getStationObject(selectedItemID)
                            getInstrumentsStore().setStation(stationObject)
                        }}/>
                </Grid>
                <Grid item xs={4}>
                    <CustomTextInput
                        label={"QUANTITY_INPUT_LABEL"}
                        value={`${getInstrumentsStore().quantity.get()}`}
                        type={"number"}
                        onChange={(e) => {
                            getInstrumentsStore().setQuantity(parseInt(e.target.value))
                        }}/>
                </Grid>
            </Grid>
            {/*{error && <Typography color="error">{error}</Typography>}*/}
            <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={!getInstrumentsStore().isCreateInstrumentSubmitButtonEnabled.get()}
                sx={{mt: 3, mb: 2}}
            >
                {i18n.get(actionLabel)}
            </Button>
        </Box>
    );
});

export default InstrumentForm;