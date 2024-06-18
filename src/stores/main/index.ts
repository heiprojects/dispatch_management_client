import memoize from "lodash/memoize";

class MainStore {

}
const getMainStore = memoize(() => new MainStore(), () => 1);
export default  getMainStore