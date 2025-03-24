import {memoize} from "lodash";
import {computed, observable, runInAction} from "mobx";
import {TEvent} from "../../types/data.ts";
import apiAdapter from "../../api";
import dateHelper from "../../utils/dateHelper.ts";
import {TCreateEventRequest} from "../../types/server.ts";
import getAuthStore from "../auth";


class EventsStore {
    events = observable.box<TEvent[]>([])
    totalRows = observable.box<number>(0)
    previous = observable.box<number>(0)
    next = observable.box<number>(0)

    isLoading = observable.box<boolean>(false)
    errorMessage = observable.box<string>("")
    isCreateModalOpen = observable.box<boolean>(false)
    isEditModalOpen = observable.box<boolean>(false)

    id = observable.box<number>(-1);
    eventLocation = observable.box<string>("")
    selectedPatientID = observable.box<number>(-1)
    selectedAgentsID = observable.box<number[]>([])
    selectedChiefComplaintID = observable.box<number>(-1)
    eventTime = observable.box<string>("")
    eventNote = observable.box<string>("")


    isCreateEventSubmitButtonEnabled = computed(() => {
        return this.eventTime.get().length > 0
            && this.selectedPatientID.get() !== -1
            && this.selectedChiefComplaintID.get() !== -1
            && this.selectedAgentsID.get().length > 0
    })

    setID = (id: number) => {
        runInAction(() => {
            this.id.set(id);
        });
    }

    setEvents = (events: TEvent[]) => {
        runInAction(() => {
            this.events.set(events)
        })
    }

    addEvent = (event: TEvent) => {
        runInAction(() => {
            this.events.get().push(event)
        })
    }

    updateEvent = (event: TEvent) => {
        const agentIndex = this.events.get().findIndex(e => e.id === event.id)
        if (agentIndex > -1) {
            runInAction(() => {
                this.events.get()[agentIndex] = event
            })
        }
    }

    setIsLoading = (isLoading: boolean) => {
        runInAction(() => {
            this.isLoading.set(isLoading)
        })
    }

    setTotalRows = (totalRows: number) => {
        runInAction(() => {
            this.totalRows.set(totalRows)
        })
    }

    setPrevious = (previous: number) => {
        runInAction(() => {
            this.previous.set(previous)
        })
    }

    setNext = (next: number) => {
        runInAction(() => {
            this.next.set(next)
        })
    }

    setErrorMessage = (errorMessage: string) => {
        runInAction(
            () => {
                this.errorMessage.set(errorMessage)
            }
        )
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

    setEventLocation = (eventLocation: string) => {
        runInAction(() => {
            this.eventLocation.set(eventLocation)
        })
    }

    setSelectedPatientID = (selectedPatientID: number) => {
        runInAction(() => {
            this.selectedPatientID.set(selectedPatientID)
        })
    }


    setSelectedAgentsID = (selectedAgentsID: number[]) => {
        runInAction(() => {
            this.selectedAgentsID.set(selectedAgentsID)
        })
    }


    setSelectedChiefComplaintID = (selectedChiefComplaintID: number) => {
        runInAction(() => {
            this.selectedChiefComplaintID.set(selectedChiefComplaintID)
        })
    }

    setEventTime = (eventTime: string) => {
        runInAction(() => {
            this.eventTime.set(eventTime)
        })
    }

    setEventNote = (eventNote: string) => {
        runInAction(() => {
            this.eventNote.set(eventNote)
        })
    }

    removeEvent = (agentID: number) => {
        const eventIndex = this.events.get().findIndex(a => a.id === agentID)
        if (eventIndex > -1) {
            runInAction(() => {
                this.events.set(this.events.get().filter((_, index) => index !== eventIndex));
            })
        }
    }


    checkUnique = (event: TEvent) => {
        const eventIndex = this.events.get().findIndex(e => e.id === event.id)
        return eventIndex === -1;
    }

    getEvents = async (pageNumber: number) => {
        if (this.isLoading.get()) {
            return
        }
        this.setIsLoading(true)

        const result = await apiAdapter.getEvents(pageNumber)
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            const events = result.data?.results ?? []
            const count = result.data?.count ?? 0
            const next = result.data?.next ?? "=0"
            const nextNumber = parseInt(next.split("=")[1])
            const previous = result.data?.previous ?? "=0"
            const previousNumber = parseInt(previous.split("=")[1])

            events.forEach((event: TEvent) => {
                const parsedEvent = {
                    id: event.id ?? -1,
                    time: dateHelper.getFormattedDate(new Date(event.time)) ?? "",
                    admin: event.admin ?? -1,
                    patient: event.patient ?? {},
                    agents: event.agents ?? [],
                    chief_complaint: event.chief_complaint ?? "",
                    is_deleted: event.is_deleted ?? false,
                    created_at: dateHelper.getFormattedDate(new Date(event.created_at)) ?? "",
                    updated_at: dateHelper.getFormattedDate(new Date(event.updated_at)) ?? ""
                }
                if (this.checkUnique(event)) {
                    this.addEvent(parsedEvent)
                } else {
                    this.updateEvent(parsedEvent)
                }
            })

            runInAction(() => {
                this.setNext(nextNumber)
                this.setPrevious(previousNumber)
                this.setTotalRows(count)
            })
        } else {
            const errorMessage = result.error.errorMessage ?? ""
            this.setErrorMessage(errorMessage)
        }
        this.setIsLoading(false)
    }

    loadMore = async () => {
        const next = this.next.get()
        if (next !== 0) {
            await this.getEvents(next)
        }
    }

    showEditEventModal = (row: TEvent) => {
        console.log("row",row)
        runInAction(() => {
            this.setID(row.id)
            this.setEventTime(row.time)
            this.setSelectedAgentsID(row.agents)
            this.setSelectedPatientID(row.patient)
            this.setSelectedChiefComplaintID(row.chief_complaint)
            this.setIsEditModalOpen(true)
        })
    }

    closeEditEventModal = () => {
        runInAction(() => {
            this.setIsEditModalOpen(false)
        })
    }

    createEvent = async () => {
        const newEvent: TCreateEventRequest = {
            admin: getAuthStore().admin_id.get(),
            patient: this.selectedPatientID.get(),
            agents: this.selectedAgentsID.get(),
            chief_complaint: this.selectedChiefComplaintID.get(),
            time: this.eventTime.get(),
            is_deleted: 0
        }
        console.log("newEvent", newEvent)
        const result = await apiAdapter.createEvent(newEvent)
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            if (result?.data) {
                this.addEvent(result?.data)
            }
        }
    }

    deleteEvent = async () => {
        const targetEventID = this.id.get()
        const deletedEventIndex = this.events.get().findIndex(event => event.id === targetEventID)
        if (deletedEventIndex === -1) {
            return
        }

        const result = await apiAdapter.deleteEvent({id: targetEventID})
        const status = result.status ?? 'ERROR'
        if (status === "SUCCESS") {
            if (deletedEventIndex > -1) {
                this.removeEvent(targetEventID)
            }
        }
    }

}

const getEventsStore = memoize(() => new EventsStore(), () => 1)
export default getEventsStore