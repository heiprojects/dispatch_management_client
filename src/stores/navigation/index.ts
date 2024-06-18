import memoize from "lodash/memoize";

class NavigationStore {

}
const getNavigationStore = memoize(() => new NavigationStore(), () => 1);
export default  getNavigationStore