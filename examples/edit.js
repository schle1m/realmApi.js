const RealmApi = require("realmApi.js")
async function main() {
  const realmApi = new RealmApi("./auth")
  const response = await realmApi.edit()
  console.log(response)
}
main()