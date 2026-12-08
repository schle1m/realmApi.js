import RealmApi from "realmApi.js"

let testRealmId = 1989031
let realmApi = new RealmApi("/auth")
const response = await realmApi.getInfo(testRealmId)
console.log(response.status)
const realm = response.realm
const ip = await realm?.getIp()