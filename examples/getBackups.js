const RealmApi = require("realmApi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.getBackups(25168337)
  console.log(res)
  console.log(res.json.backups[0])
}
main()