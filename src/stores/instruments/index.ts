import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import { TInstrument, TStationObject} from "../../types/data.ts";
import apiAdapter from "../../api";
import dateHelper from "../../utils/dateHelper.ts";
import {TCreateInstrumentRequest, TUpdateInstrumentRequest} from "../../types/server.ts";
import getAuthStore from "../auth";
import {DEFAULT_DATE_TIME} from "../../constants/defaults.ts";
import getListsStore from "../lists";

class InstrumentsStore {
    instruments = observable.box<TInstrument[]>([])
    totalRows = observable.box<number>(0)
    previous = observable.box<number>(0)
    next = observable.box<number>(0)

    isLoading = observable.box<boolean>(false)
    errorMessage = observable.box<string>("")
    isCreateModalOpen = observable.box<boolean>(false)
    isEditModalOpen = observable.box<boolean>(false)

    id = observable.box<number>(-1);
    station = observable.box<TStationObject>({id: -1, name: "", location: "", is_active: true});
    quantity = observable.box<number>(-1);
    name = observable.box("")

    isCreateInstrumentSubmitButtonEnabled = computed(() => {
        return this.name.get().length > 0
            && this.station.get().id > -1
            && this.quantity.get() >= 0
    })

    setIsLoading = (isLoading: boolean) => {
        runInAction(() => {
            this.isLoading.set(isLoading)
        })
    }

    setErrorMessage = (errorMessage: string) => {
        runInAction(() => {
            this.errorMessage.set(errorMessage)
        })
    }

    setIsCreateModalOpen = (isOpen: boolean) => {
        runInAction(() => {
            this.isCreateModalOpen.set(isOpen)
        })
    }

    setIsEditModalOpen = (isOpen: boolean) => {
        runInAction(() => {
            this.isEditModalOpen.set(isOpen)
        })
    }

    setTotalRows = (totalRows: number) => {
        runInAction(() => {
            this.totalRows.set(totalRows)
        })
    }

    setNext = (next: number) => {
        runInAction(() => {
            this.next.set(next)
        })
    }

    setPrevious = (previous: number) => {
        runInAction(() => {
            this.previous.set(previous)
        })
    }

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

    updateInstrument = (instrument: TInstrument) => {
        const agentIndex = this.instruments.get().findIndex(a => a.id === instrument.id)
        if (agentIndex > -1) {
            runInAction(() => {
                this.instruments.get()[agentIndex] = instrument
            })
        }
    }

    setID = (id: number) => {
        runInAction(() => {
            this.id.set(id);
        });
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

    resetForm = () => {
        runInAction(() => {
            this.id.set(-1)
            this.name.set("")
            this.station.set({id: -1, name: "", location: "", is_active: true})
            this.quantity.set(-1)
        })
    }


    checkUnique = (instrument: TInstrument) => {
        const instrumentIndex = this.instruments.get().findIndex(a => a.id === instrument.id)
        return instrumentIndex === -1
    }


    createInstrument = async () => {
        const newInstrument: TCreateInstrumentRequest = {
            admin: getAuthStore().admin_id.get(),
            name: this.name.get(),
            station: this.station.get().id,
            quantity: this.quantity.get(),
            is_deleted: false,
        }
        const result = await apiAdapter.createInstrument({instrument: newInstrument})
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            runInAction(() => {
                if (result?.data) {
                    this.addInstrument(result?.data)
                    this.resetForm()
                }

            })
        }
    }

    getInstruments = async (pageNumber: number) => {
        if (this.isLoading.get()) {
            return;
        }
        this.setIsLoading(true)

        const result = await apiAdapter.getInstruments(pageNumber)
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            const instruments = result.data?.results ?? []
            const count = result.data?.count ?? 0
            const next = result.data?.next ?? "=0"
            const nextNumber = parseInt(next.split("=")[1])
            const previous = result.data?.previous ?? "=0"
            const previousNumber = parseInt(previous.split("=")[1])

            instruments.forEach(instrument => {
                const parsedInstrument=  {
                    id: instrument.id ?? -1,
                    admin: instrument.admin ?? -1,
                    name: instrument.name ?? "",
                    station: instrument.station ?? "",
                    quantity: instrument.quantity ?? -1,
                    is_deleted: instrument.is_deleted ?? false,
                    created_at: dateHelper.getFormattedDate(new Date(instrument.created_at ?? DEFAULT_DATE_TIME)),
                    updated_at: dateHelper.getFormattedDate(new Date(instrument.updated_at ?? DEFAULT_DATE_TIME)),
                }
                if (this.checkUnique(instrument)) {
                    this.addInstrument(parsedInstrument)
                } else {
                    this.updateInstrument(parsedInstrument)
                }
            })

            runInAction(() => {
                this.setNext(nextNumber)
                this.setPrevious(previousNumber)
                this.setTotalRows(count)
            })
        }else {
            const errorMessage = result.error.errorMessage ?? ""
            this.setErrorMessage(errorMessage)
        }

        this.setIsLoading(false)
    }

    loadMore = async () => {
        const next = this.next.get()
        if (next !== 0) {
            await this.getInstruments(next)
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

    closeCreateInstrumentModal = () => {
        runInAction(() => {
            this.setIsCreateModalOpen(false)
        })
    }

    showEditInstrumentModal = (row: TInstrument) => {
        const stationObject = getListsStore().getStationObject(row.station)
        console.log()
        runInAction(() => {
            this.setID(row.id)
            this.setName(row.name)
            this.setQuantity(row.quantity)
            this.setStation(stationObject)
            this.setIsEditModalOpen(true)
        })
    }

    closeEditInstrumentModal = () => {
        runInAction(() => {
            this.resetForm()
            this.setIsEditModalOpen(false)
        })
    }

    updateInstrumentData = async () => {
        const editedInstrumentID = this.id.get()
        const instrumentUpdateData: TUpdateInstrumentRequest = {
            id: editedInstrumentID,
            name: this.name.get(),
            quantity: this.quantity.get(),
            station: this.station.get().id,
            is_deleted: false
        }
        const result = await apiAdapter.updateInstrument(instrumentUpdateData)
        const status = result.status ?? 'ERROR'
        if (status === "SUCCESS") {
            const updatedAgentIndex = this.instruments.get().findIndex(agent => agent.id === editedInstrumentID)
            if (updatedAgentIndex > -1) {
                runInAction(() => {
                    this.instruments.get()[updatedAgentIndex] = Object.assign(this.instruments.get()[updatedAgentIndex], instrumentUpdateData)
                })
            }
        }
    }


}

const getInstrumentsStore = memoize(() => new InstrumentsStore(), () =>
    1
)
export default getInstrumentsStore