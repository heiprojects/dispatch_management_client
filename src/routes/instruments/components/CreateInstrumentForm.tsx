import {observer} from "mobx-react-lite";
import InstrumentForm from "./InstrumentForm.tsx";
import getInstrumentsStore from "../../../stores/instruments";

const CreateInstrumentForm = observer(({handleClose}: { handleClose: () => void }) => {
    return (
        <InstrumentForm actionLabel={"CREATE_INSTRUMENT_BUTTON"} handleClose={handleClose} onSubmit={async () => {
            getInstrumentsStore().createInstrument()
        }}/>);
});

export default CreateInstrumentForm;