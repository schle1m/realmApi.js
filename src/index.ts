import * as handlers from "./handlers/index.js"
import { init } from "./util/init"
import { assertRequiredOptions } from "./util/requiredOptions.js"
import type { Client, Handler, Methods, ApiOptions } from "./typings/index.js"

export * from "./typings/index.js"
export { Realm } from "./struc/realm.js"
export type { RealmClass } from "./struc/realm.js"
export {error} from "./util/error"

class RealmApi {
  client: Client
  constructor(path: string, options: ApiOptions = {}) {
    assertRequiredOptions("RealmApi", [path], 1);
    this.client = init(path, options).client
  }
}
interface RealmApi extends Methods {};

for (const [name, fn] of Object.entries(handlers) as [string, Handler][]) {
  Object.defineProperty(RealmApi.prototype, name, {
    value(this: RealmApi, ...args: unknown[]) {
      assertRequiredOptions(name, args, Math.max(0, fn.length - 1));
      return fn(this.client,  ...args);
    }
  })
}
export default RealmApi