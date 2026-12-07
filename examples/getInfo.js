const RealmApi = require("realmApi.js")

async function main() {
  const realmApi = new RealmApi("./auth");
  const res = await realmApi.getInfo(36017594)
  console.log(res)
  const realm = res.realm;
  const ip = await realm.getIp()
  console.log(ip)
}
main()