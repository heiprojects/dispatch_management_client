import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import {TGenderObject} from "../../types/data.ts";
import apiAdapter from "../../api";
import {TListEntry} from "../../types/ui.ts";

class ListsStore {
    genders = observable.box<TGenderObject[]>([])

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


    setGenders = (genders: TGenderObject[]) => {
        runInAction(() => {
            this.genders.set(genders)
        })
    }


    getGenderObject = (id: number): TGenderObject => {
        return this.genders.get().find(genderObject => genderObject.id === id) ?? {id: -1, gender: ""}
    }

    initLists = async () => {
        await Promise.all([
            this.getGenders()
        ])
    }

    getGenders = async () => {
        const result = await apiAdapter.getGenders()
        if (result.status === "SUCCESS") {
            const genders = result.data?.results ?? []
            const parsedGenders = genders.map((gender) => {
                    return {
                        id: gender.id ?? -1,
                        gender: gender.gender ?? "",
                    }
                }
            )
            this.setGenders(parsedGenders)
        }
    }
}

const getListsStore = memoize(() => new ListsStore(), () => 1)
export default getListsStore