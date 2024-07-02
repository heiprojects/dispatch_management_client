import {memoize} from "lodash";
import {observable, runInAction} from "mobx";
import {TEvent} from "../../types/data.ts";
import apiAdapter from "../../api";


class EventsStore {
    events = observable.box<TEvent[]>([])

    errorMessage = observable.box<string>("")
    isEditModalOpen = observable.box<boolean>(false)

    id = observable.box<number>(-1);
    selectedAgentsIDs = observable.box<number[]>([])
    selectedPatientsIDs = observable.box<number[]>([])
    isAIAssisted = observable.box<boolean>(false)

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

    setErrorMessage = (errorMessage: string) => {
        runInAction(
            () => {
                this.errorMessage.set(errorMessage)
            }
        )
    }

    setIsEditModalOpen = (isOpen: boolean) => {
        runInAction(() => {
            this.isEditModalOpen.set(isOpen)
        })
    }

    setSelectedAgentsIDs = (selectedAgentsIDs: number[]) => {
        runInAction(() => {
            this.selectedAgentsIDs.set(selectedAgentsIDs)
        })
    }

    setSelectedPatientsIDs = (selectedPatientsIDs: number[]) => {
        runInAction(() => {
            this.selectedPatientsIDs.set(selectedPatientsIDs)
        })
    }

    setIsAIAssisted = (isAIAssisted: boolean) => {
        runInAction(() => {
            this.isAIAssisted.set(isAIAssisted)
        })
    }

    getEvents = async () => {
        const result = await apiAdapter.getEvents()
        const code = result.status ?? "ERROR"
        if (code === "SUCCESS") {
            const eventsData = result.data
            const events = eventsData?.results ?? []
            this.setEvents(events)
        } else {
            const errorMessage = result.error.errorMessage ?? ""
            this.setErrorMessage(errorMessage)
        }
    }

    showEditEventModal = (row: TEvent) => {
        runInAction(() => {
            this.setID(row.id)
            this.setIsEditModalOpen(true)
        })
    }

    closeEditEventModal = () => {
        runInAction(() => {
            this.setIsEditModalOpen(false)
        })
    }

    deleteEvent = async (row: TEvent) => {
        const targetEventID = row.id
        const deactivatedEventIndex = this.events.get().findIndex(agent => agent.id === targetEventID)
        console.log("deactivatedEventIndex", deactivatedEventIndex)
        if (deactivatedEventIndex === -1) {
            return
        }

        const result = await apiAdapter.deleteEvent({id: targetEventID})
        const status = result.status ?? 'ERROR'
        if (status === "SUCCESS") {
            if (deactivatedEventIndex > -1) {
                runInAction(() => {
                    this.events.get()[deactivatedEventIndex].is_deleted = true
                })
            }
        }
    }

}

const getEventsStore = memoize(() => new EventsStore(), () => 1)
export default getEventsStore