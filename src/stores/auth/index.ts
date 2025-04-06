import memoize from "lodash/memoize";
import {observable, runInAction} from "mobx";
import getNavigationStore from "../navigation";
import apiAdapter from "../../api";
import getListsStore from "../lists";

class AuthStore {
    admin_id = observable.box<number>(-1)
    isSignedIn = observable.box<boolean>(false)

    username = observable.box<string>("");
    password = observable.box<string>("");
    shouldShowPassword = observable.box<boolean>(false)
    isLoading = observable.box<boolean>(false)
    errorMessage = observable.box<string>("")


    setAdminID = (adminID: number) => {
        runInAction(() => {
            this.admin_id.set(adminID)
        })
    }

    setIsSignedIn = (isSignedIn: boolean) => {
        runInAction(() => {
            this.isSignedIn.set(isSignedIn)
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

    setShowPassword = (showPassword: boolean) => {
        runInAction(() => {
            this.shouldShowPassword.set(showPassword);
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
                const adminID = result.data?.user_id ?? -1
                this.setAdminID(adminID)
                getNavigationStore().replacePage("events")
                this.setIsSignedIn(true)
                await getListsStore().initLists()
            }
            this.setIsLoading(false)
        } catch (exception){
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
                this.setIsSignedIn(true)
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
                this.setIsSignedIn(false)
                this.setAdminID(-1)
                getNavigationStore().replacePage("")
            }
            this.setIsLoading(false)
        } catch (exception){
            this.setIsLoading(false)
        }
    }

    destroySession = () => {
        getNavigationStore().replacePage("")
        this.setAdminID(-1)
        this.setIsSignedIn(false)
    }
}

const getAuthStore = memoize(() => new AuthStore(), () => 1);
export default getAuthStore

