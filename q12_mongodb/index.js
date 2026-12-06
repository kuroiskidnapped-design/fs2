const { MongoClient } = require("mongodb");
const fs = require("fs");

async function main() {
  const client = new MongoClient("mongodb://localhost:27017");
  await client.connect();
  const col = client.db("CompanyDB").collection("employees");

  const data = JSON.parse(fs.readFileSync("employees.json", "utf8"));   // 1
  await col.deleteMany({});                                              // avoid duplicates on re-run
  await col.insertMany(data);                                            // 2
  await col.updateOne({ empId: 101 }, { $set: { designation: "Senior Developer" } }); // 3

  const all = await col.find({}, { projection: { _id: 0 } }).toArray();  // 4
  fs.writeFileSync("updated_employees.json", JSON.stringify(all, null, 2));

  console.log("Export completed successfully");                         // 5
  await client.close();
}
main().catch(console.error);
// Setup: npm install mongodb   Run: node q12_mongo.js
