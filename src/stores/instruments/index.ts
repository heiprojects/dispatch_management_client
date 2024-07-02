import memoize from "lodash/memoize";
import {observable, runInAction} from "mobx";
import {TInstrument, TStationObject} from "../../types/data.ts";
import apiAdapter from "../../api";
import dateHelper from "../../utils/dateHelper.ts";
import {TCreateInstrumentRequest} from "../../types/server.ts";
import getAuthStore from "../auth";

class InstrumentsStore {
    instruments = observable.box<TInstrument[]>([])

    station = observable.box<TStationObject>({id: -1, name: "", location: "", is_active: true});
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

    setStation = (station: TStationObject) => {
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
        const newInstrument: TCreateInstrumentRequest = {
            admin: getAuthStore().admin.get(),
            name: this.name.get(),
            station: this.station.get(),
            quantity: this.quantity.get(),
            is_deleted: false,
        }
        const result = await apiAdapter.createInstrument({instrument: newInstrument})
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            this.addInstrument({
                id: -1,
                admin_id: -1,
                name: this.name.get(),
                station: this.station.get().name,
                quantity: this.quantity.get(),
                is_deleted: false,
                created_at: dateHelper.getCurrentDate(),
                updated_at: dateHelper.getCurrentDate(),
            })
        }
    }

    getInstruments = async () => {
        const result = await apiAdapter.getInstruments()
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            const instruments = result.data?.results ?? []
            const parsedInstruments = instruments.map(instrument => {
                return {
                    id: instrument.id ?? -1,
                    admin_id: instrument.admin_id ?? -1,
                    name: instrument.name ?? "",
                    station: instrument.station ?? "",
                    quantity: instrument.quantity ?? -1,
                    is_deleted: instrument.is_deleted ?? false,
                    created_at: instrument.created_at ?? "",
                    updated_at: instrument.updated_at ?? "",
                }
            })
            this.setInstruments(parsedInstruments)
        }
    }

    deleteInstrument = async (id: number) => {
        const result = await apiAdapter.deleteInstrument({id})
        console.log("result", result)
        const status = result.status ?? "ERROR"
        if (status === "SUCCESS") {
            runInAction(() => {
                const updatedInstruments = this.instruments.get().filter(instrument => instrument.id !== id)
                this.setInstruments(updatedInstruments)
            })
        }
    }

    showEditInstrumentModal = (row: TInstrument) => {
        console.log("row", row)
    }

}

const getInstrumentsStore = memoize(() => new InstrumentsStore(), () =>
    1
)
export default getInstrumentsStore