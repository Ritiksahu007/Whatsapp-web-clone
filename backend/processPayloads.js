require("../db"); // connect to MongoDB

const fs = require("fs");
const path = require("path");
const Message = require("../models/Message");

async function processPayloads() {
  const payloadDir = path.join(__dirname, "payloads");
  const files = fs.readdirSync(payloadDir).filter(file => file.endsWith(".json"));

  for (const file of files) {
    const filePath = path.join(payloadDir, file);
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

    if (data.type === "message") {
      await Message.create({
        meta_msg_id: data.meta_msg_id,
        wa_id: data.wa_id,
        name: data.name || "Unknown",
        message: data.message,
        status: "sent",
        timestamp: new Date(data.timestamp)
      });
      console.log(`📩 Inserted message from ${data.wa_id}`);
    } else if (data.type === "status") {
      await Message.updateOne(
        { meta_msg_id: data.meta_msg_id },
        { $set: { status: data.status } }
      );
      console.log(`✅ Updated status for ${data.meta_msg_id} → ${data.status}`);
    }
  }

  console.log("🎉 Done processing payloads");
  process.exit();
}

processPayloads();
