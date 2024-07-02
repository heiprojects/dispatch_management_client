import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import {TGenderObject, TStationObject} from "../../types/data.ts";
import apiAdapter from "../../api";
import {TListEntry} from "../../types/ui.ts";


class ListsStore {
    genders = observable.box<TGenderObject[]>([])
    stations = observable.box<TStationObject[]>([])

    gendersList = computed(() => {
        const gendersList: TListEntry<string>[] = this.genders.get().map((gender) => {
            const listEntry: TListEntry<string> = {
                id: gender.id,
                label: gender.gender,
                value: gender.gender
            }
            return listEntry
        })
        return gendersList
    })

    stationsList = computed(() => {
        const stationsList: TListEntry<string>[] = this.stations.get().map((station) => {
            const listEntry: TListEntry<string> = {
                id: station.id,
                label: station.name,
                value: station.name
            }
            return listEntry
        })
        return stationsList
    })

    setGenders = (genders: TGenderObject[]) => {
        runInAction(() => {
            this.genders.set(genders)
        })
    }

    setStations = (stations: TStationObject[]) => {
        runInAction(() => {
            this.stations.set(stations)
        })
    }

    getGenderObject = (id: number): TGenderObject => {
        return this.genders.get().find(genderObject => genderObject.id === id) ?? {id: -1, gender: ""}
    }


    getStationObject = (id: number): TStationObject => {
        return this.stations.get().find(stationObject => stationObject.id === id) ?? {
            id: -1,
            location: "",
            name: "",
            is_active: true
        }
    }

    initLists = async () => {
        await Promise.all([
            this.getGenders(),
            this.getStations()
        ])
    }

    getGenders = async () => {
        const result = await apiAdapter.getGenders()
        if (result.status === "SUCCESS") {
            const stations = result.data?.results ?? []
            const parsedGenders = stations.map((gender) => {
                    return {
                        id: gender.id ?? -1,
                        gender: gender.gender ?? "",
                    }
                }
            )
            this.setGenders(parsedGenders)
        }
    }

    getStations = async () => {
        const result = await apiAdapter.getStations()
        if (result.status === "SUCCESS") {
            const stations = result.data?.results ?? []
            const parsedStations = stations.map((station) => {
                    return {
                        id: station.id ?? -1,
                        name: station.name ?? "",
                        location: station.location ?? "",
                        is_active: station.is_active ?? true
                    }
                }
            )
            this.setStations(parsedStations)
        }
    }

}

const getListsStore = memoize(() => new ListsStore(), () => 1)
export default getListsStore