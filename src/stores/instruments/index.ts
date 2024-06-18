import memoize from "lodash/memoize";
import {observable, runInAction} from "mobx";
import {TInstrument} from "../../types/data.ts";
import apiAdapter from "../../api";
import dateHelper from "../../utils/dateHelper.ts";

class InstrumentsStore {
    instruments = observable.box<TInstrument[]>([])

    station = observable.box("");
    quantity = observable.box<number>(-1);
    name = observable.box("");


    setInstruments = (instruments: TInstrument[]) => {
        runInAction(() => {
            this.instruments.set(instruments)
        })
    }

    addInstrument = (instrument: TInstrument) => {
        runInAction(() => {
            this.instruments.get().push(instrument)
        })
    }

    setLocation = (station: string) => {
        runInAction(() => {
            this.station.set(station);
        });
    }

    setQuantity = (quantity: number) => {
        runInAction(() => {
            this.quantity.set(quantity);
        });
    }

    setName = (value: string) => {
        runInAction(() => {
            this.name.set(value);
        });
    }


    createInstrument = async () => {
        const newInstrument: TInstrument = {
            id: -1,
            admin_id: -1,
            name: this.name.get(),
            station: this.station.get(),
            quantity: this.quantity.get(),
            is_deleted: false,
            created_at: dateHelper.getCurrentDate(),
            updated_at: dateHelper.getCurrentDate(),
        }
        const result = await apiAdapter.createInstrument(newInstrument)
        const code = result.code ?? "ERROR"
        if (code === "SUCCESS") {
            this.addInstrument(newInstrument)
        }
    }

    getInstruments = async () => {
        const result = await apiAdapter.getInstruments({})
        const code = result.code ?? "ERROR"
        if (code === "SUCCESS") {
            const instruments = result.data ?? []
            this.setInstruments(instruments)
        }
    }

    deleteInstrument = async (id: number) => {
        const result = await apiAdapter.deleteInstrument({id})
        const code = result.code ?? "ERROR"
        if (code === "SUCCESS") {
            runInAction(() => {
                this.instruments.get().filter(instrument => instrument.id !== id)
            })
        }
    }

    showEditInstrumentModal = (row: TInstrument) => {
        console.log("row",row)
    }

}

const getInstrumentsStore = memoize(() => new InstrumentsStore(), () =>
    1
)
export default getInstrumentsStore