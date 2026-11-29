const RealmApi = require("realmApi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  let res = await realmApi.close(25168337)
  console.log(res)
}
main()