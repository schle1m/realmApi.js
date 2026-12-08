const RealmApi = require("realmapi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.restoreBackup(25168337, "01a232bc-3170-72b3-91ea-8ada5d51a000")
  console.log(res)
}
main()