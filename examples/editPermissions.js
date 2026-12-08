const RealmApi = require("realmapi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.editPermissions(36017594, "2535471142409669", "member")
  console.log(res)
}
main()