console.log("✅ app.js loaded and running!");

import { SuiClient, getFullnodeUrl, TransactionBlock } from "https://cdn.jsdelivr.net/npm/@mysten/sui.js@latest/dist/index.esm.js";

// connect to DEVNET
const client = new SuiClient({ url: getFullnodeUrl("devnet") });

// 👇 Replace these with your real values
const PACKAGE_ID = "0xYOUR_PACKAGE_ID";
const NOTEBOOK_ID = "0xYOUR_NOTEBOOK_OBJECT_ID";

// 📝 Add a page
async function addPage() {
  const content = document.getElementById("content").value;
  document.getElementById("status").innerText = "⏳ Sending transaction...";

  try {
    const tx = new TransactionBlock();
    tx.moveCall({
      target: `${PACKAGE_ID}::notebook::add_page`,
      arguments: [
        tx.object(NOTEBOOK_ID),   // notebook object
        tx.pure.string(content),  // page content
        tx.object("0x6"),         // TxContext system object
      ],
    });

    const result = await window.suiWallet.signAndExecuteTransactionBlock({
      transactionBlock: tx,
      options: { showEffects: true },
    });

    document.getElementById("status").innerText =
      "✅ Page added! Tx: " + result.digest;
    console.log("Tx Result:", result);
  } catch (err) {
    console.error(err);
    document.getElementById("status").innerText = "❌ Error: " + err.message;
  }
}

// 📖 Read total pages
async function getPageCount() {
  document.getElementById("status").innerText = "⏳ Fetching notebook...";
  try {
    const notebook = await client.getObject({
      id: NOTEBOOK_ID,
      options: { showContent: true },
    });

    const fields = notebook.data?.content?.fields;
    const count = fields?.pages?.length || 0;

    document.getElementById("status").innerText = "📖 Total pages: " + count;
    console.log("Notebook:", fields);
  } catch (err) {
    console.error(err);
    document.getElementById("status").innerText =
      "❌ Error fetching notebook";
  }
}

// ✅ Attach functions to buttons after DOM loads
document.addEventListener("DOMContentLoaded", () => {
    if (!window.suiWallet) {
  alert("Slush Wallet not found! Please install it and switch to Devnet.");
}
  document.getElementById("addBtn").addEventListener("click", addPage);
  document.getElementById("countBtn").addEventListener("click", getPageCount);
});
