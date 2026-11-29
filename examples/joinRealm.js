const RealmApi = require("realmApi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  let res = await realmApi.joinRealm("gvdQugsgstrHdfY")
  console.log(res)
}
main()