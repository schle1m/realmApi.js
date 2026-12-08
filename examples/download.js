const RealmApi = require("realmapi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.download(36017594, 2)
  console.log(res)
}
main()