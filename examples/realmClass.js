const RealmApi = require("realmApi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.getInfo(36017594)
  console.log(res)
  const ipData = await res.realm.getIp()
  console.log(ipData)
}
main()