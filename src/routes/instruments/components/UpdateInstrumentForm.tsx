import {observer} from "mobx-react-lite";
import InstrumentForm from "./InstrumentForm.tsx";
import getInstrumentsStore from "../../../stores/instruments";

const UpdateInstrumentForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <InstrumentForm actionLabel={"UPDATE_INSTRUMENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
            await getInstrumentsStore().updateInstrumentData()
        }}/>);
});

export default UpdateInstrumentForm;