const RealmApi = require("realmapi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.editDefaultPermissions(36017594, "member")
  console.log(res)
}
main()