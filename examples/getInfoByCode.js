const RealmApi = require("realmapi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.getInfoByCode("Eo4WWqgYd3c")
  console.log(res)
}
main()