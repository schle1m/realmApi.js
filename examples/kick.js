const RealmApi = require("realmapi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  let res = await realmApi.kick()
  console.log(res)
}
main()