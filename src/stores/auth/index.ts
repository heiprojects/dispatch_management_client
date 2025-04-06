import memoize from "lodash/memoize";
import {computed, observable, runInAction} from "mobx";
import getNavigationStore from "../navigation";
import apiAdapter from "../../api";
import getListsStore from "../lists";

class AuthStore {
    admin_id = observable.box<number>(-1)

    username = observable.box<string>("");
    password = observable.box<string>("");
    isLoading = observable.box<boolean>(false)
    errorMessage = observable.box<string>("")

    isLoggedIn = computed(() => {
        return this.admin_id.get() !== -1
    })


    setAdminID = (adminID: number) => {
        runInAction(() => {
            this.admin_id.set(adminID)
        })
    }

    setUsername = (username: string) => {
        runInAction(() => {
            this.username.set(username);
        })
    }

    setPassword = (password: string) => {
        runInAction(() => {
            this.password.set(password);
        })
    }

    setIsLoading = (isLoading: boolean) => {
        runInAction(() => {
            this.isLoading.set(isLoading)
        })
    }


    setErrorMessage = (errorMessage: string) => {
        runInAction(() => {
            this.errorMessage.set(errorMessage);
        })
    }

    checkIsLoggedIn = async () => {
        this.setIsLoading(true)
        try {
            const result = await apiAdapter.checkIsLoggedIn();
            if (result.status === "SUCCESS") {
                const adminID = result.data?.id ?? -1
                this.setAdminID(adminID)
                getNavigationStore().replacePage("events")
                await getListsStore().initLists()
            }else {
                this.destroySession()
            }
            this.setIsLoading(false)
        } catch (exception) {
            this.setIsLoading(false)
        }
    }

    login = async () => {
        try {
            this.setIsLoading(true)
            this.setErrorMessage("")

            const username = this.username.get();
            const password = this.password.get();
            const result = await apiAdapter.login({username, password});
            if (result.status === "SUCCESS") {
                const adminID = result.data?.user_id ?? -1
                this.setAdminID(adminID)
                getNavigationStore().replacePage("events")
                await getListsStore().initLists()
            } else {
                this.setErrorMessage("Username or Password incorrect")
            }
            this.setIsLoading(false)
        } catch (exception) {
            console.log("exception", exception)
            this.setIsLoading(false)
        }
    }

    logout = async () => {
        this.setIsLoading(true)
        try {
            const result = await apiAdapter.logout();
            if (result.status === "SUCCESS") {
                this.setAdminID(-1)
                getNavigationStore().replacePage("")
            }
            this.setIsLoading(false)
        } catch (exception) {
            this.setIsLoading(false)
        }
    }

    destroySession = () => {
        getNavigationStore().replacePage("")
        this.setAdminID(-1)
    }
}

const getAuthStore = memoize(() => new AuthStore(), () => 1);
export default getAuthStore

