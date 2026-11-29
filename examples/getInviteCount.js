const RealmApi = require("realmApi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.getInviteCount()
  console.log(res)
}
main()