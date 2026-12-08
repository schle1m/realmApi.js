const RealmApi = require("realmapi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  let res = await realmApi.leaveRealm(36017594)
  console.log(res)
}
main()