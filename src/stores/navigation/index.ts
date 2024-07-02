import memoize from "lodash/memoize";
import {observable, runInAction} from "mobx";
import {NavigateFunction} from "react-router-dom";
import {TPageName} from "../../types/ui.ts";

class NavigationStore {
    navigator = observable.box<NavigateFunction | null>(null)
    selectedTab = observable.box<number>(0)

    setNavigator = (navigator: NavigateFunction) => {
        runInAction(() => {
            this.navigator.set(navigator)
        })
    }

    setSelectedTab = (selectedTab: number) => {
        runInAction((() => {
            this.selectedTab.set(selectedTab)
        }))
    }

    navigateTo(pageName: TPageName) {
        const navigator = this.navigator.get()
        if (navigator) {
            navigator(pageName);
        }
    }

    replacePage(pageName: TPageName) {
        const navigator = this.navigator.get()
        if (navigator) {
            navigator(pageName, {replace: true});
        }
    }


}

const getNavigationStore = memoize(() => new NavigationStore(), () => 1);
export default getNavigationStore