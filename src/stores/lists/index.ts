import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import {TGenderObject, TRoleObject, TAdmin, TChiefComplaint} from "../../types/data.ts";
import apiAdapter from "../../api";
import {TListEntry} from "../../types/ui.ts";
import dateHelper from "../../utils/dateHelper.ts";


class ListsStore {
    admins = observable.box<TAdmin[]>([])
    genders = observable.box<TGenderObject[]>([])
    roles = observable.box<TRoleObject[]>([])
    chiefComplaints = observable.box<TChiefComplaint[]>([])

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

    rolesList = computed(() => {
        const rolesList: TListEntry<string>[] = this.roles.get().map((role) => {
            const listEntry: TListEntry<string> = {
                id: role.id,
                label: role.role,
                value: role.role
            }
            return listEntry
        })
        return rolesList
    })

    chiefComplaintList = computed(() => {
        const chiefComplaintList: TListEntry<string>[] = this.chiefComplaints.get().map((role) => {
            const listEntry: TListEntry<string> = {
                id: role.id,
                label: role.type,
                value: role.type
            }
            return listEntry
        })
        return chiefComplaintList
    })

    setGenders = (genders: TGenderObject[]) => {
        runInAction(() => {
            this.genders.set(genders)
        })
    }

    setRoles = (roles: TRoleObject[]) => {
        runInAction(() => {
            this.roles.set(roles)
        })
    }

    setAdmins = (admins: TAdmin[]) => {
        runInAction(() => {
            this.admins.set(admins)
        })
    }

    setChiefComplaints = (chiefComplaintList: TChiefComplaint[]) => {
        runInAction(() => {
            this.chiefComplaints.set(chiefComplaintList)
        })
    }

    getGenderObject = (id: number): TGenderObject => {
        return this.genders.get().find(genderObject => genderObject.id === id) ?? {id: -1, gender: ""}
    }


    getRoleObject = (id: number): TRoleObject => {
        return this.roles.get().find(roleObject => roleObject.id === id) ?? {id: -1, role: ""}
    }

    getChiefComplaintObject = (id: number): TChiefComplaint => {
        return this.chiefComplaints.get().find(chiefComplainObject => chiefComplainObject.id === id) ?? {
            id: -1,
            type: ""
        }
    }

    getAdminObject = (id: number): TAdmin => {
        return this.admins.get().find(admin => admin.id === id) ?? {
            id: -1,
            username: "",
            password: "",
            is_active: true,
            created_at: dateHelper.getFormattedDate(new Date()),
            updated_at: dateHelper.getFormattedDate(new Date()),
            role: -1,
            station: -1
        }
    }

    initLists = async () => {
        await Promise.all([
            this.getGenders(),
            this.getRoles(),
            this.getAdmins(),
            this.getChiefComplaints()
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

    getRoles = async () => {
        const result = await apiAdapter.getRoles()
        if (result.status === "SUCCESS") {
            const roles = result.data?.results ?? []
            const parsedRoles = roles.map((role) => {
                    return {
                        id: role.id ?? -1,
                        role: role.role ?? "",
                    }
                }
            )
            this.setRoles(parsedRoles)
        }
    }

    getChiefComplaints = async () => {
        const result = await apiAdapter.getChiefComplaints();
        if (result.status === "SUCCESS") {
            const chiefComplaints = result.data?.results ?? []
            const parsedChiefComplaints = chiefComplaints.map((role) => {
                    return {
                        id: role.id ?? -1,
                        type: role.type ?? "",
                    }
                }
            )
            this.setChiefComplaints(parsedChiefComplaints)
        }
    }


    getAdmins = async () => {
        const result = await apiAdapter.getAdmins()
        if (result.status === "SUCCESS") {
            const admins = result.data?.results ?? []
            const parsedAdmins: TAdmin[] = admins.map((admin) => {
                    const parsedAdmin: TAdmin = {
                        id: admin.id ?? -1,
                        username: admin.username ?? "",
                        password: admin.password ?? "",
                        is_active: admin.is_active ?? true,
                        created_at: admin.created_at ?? dateHelper.getFormattedDate(new Date()),
                        updated_at: admin.updated_at ?? dateHelper.getFormattedDate(new Date()),
                        role: admin.role ?? -1,
                        station: admin.station ?? -1
                    }
                    return parsedAdmin
                }
            )
            this.setAdmins(parsedAdmins)
        }
    }
}

const getListsStore = memoize(() => new ListsStore(), () => 1)
export default getListsStore