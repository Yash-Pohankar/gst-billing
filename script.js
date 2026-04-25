// let currentBillId = null;
// let allBills = [];

// // ---------------- FIREBASE ----------------
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
// import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// const firebaseConfig = {
//     apiKey: "AIzaSyBlyXKJtwDYsL_WpVWYXY_HfSlpeB8_hxA",
//     authDomain: "gst-app-90de2.firebaseapp.com",
//     projectId: "gst-app-90de2",
//     storageBucket: "gst-app-90de2.firebasestorage.app",
//     messagingSenderId: "401549518440",
//     appId: "1:401549518440:web:7f110fcfc94bb77ea8fddd"
// };

// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);


// // ---------------- GLOBAL STATE ----------------
// let row = 0;

// // ---------------- INIT ----------------
// document.addEventListener("DOMContentLoaded", () => {

//     loadBills();

//     allBills = [];

//     snapshot.forEach(docSnap => {
//         const b = docSnap.data();

//         allBills.push({
//             id: docSnap.id,
//             ...b
//         });
//     });
//     generateInvoiceNumber();

//     //   // Test Firebase Button
//     //   const testBtn = document.getElementById("testBtn");
//     //   if (testBtn) {
//     //     testBtn.addEventListener("click", async () => {
//     //       await addDoc(collection(db, "test"), {
//     //         msg: "Firebase Connected",
//     //         time: Date.now()
//     //       });

//     //       alert("Firebase working!");
//     //     });
//     //   }

//     // Customer autofill
//     const customerInput = document.getElementById("customer");
//     if (customerInput) {
//         customerInput.addEventListener("change", handleCustomerSelect);
//     }

//     // Add first row
//     addItem();
// });

// // ---------------- LOAD BILLS ----------------
// async function loadBills() {
//     const list = document.getElementById("billList");
//     list.innerHTML = "";

//     const { getDocs, collection } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

//     const snapshot = await getDocs(collection(db, "bills"));

//     snapshot.forEach(docSnap => {
//         const b = docSnap.data();

//         const div = document.createElement("div");

//         div.innerHTML = `
//       <b>${b.customer}</b> - ₹${b.total}
//       <button onclick="editBill('${docSnap.id}')">Edit</button>
//       <button onclick="deleteBill('${docSnap.id}')">Delete</button>
//       <hr>
//     `;

//         list.appendChild(div);
//     });
// }

// // ---------------- GENERATE INVOICE NUMBER ----------------
// async function generateInvoiceNumber() {
//     const { getDocs, collection } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

//     const snapshot = await getDocs(collection(db, "bills"));

//     const count = snapshot.size + 1;

//     const invoiceNo = "INV-" + String(count).padStart(3, "0");

//     document.getElementById("invoiceNo").value = invoiceNo;
// }

// // ---------------- ADD ITEM ----------------
// window.addItem = function () {
//     row++;

//     const tr = document.createElement("tr");

//     tr.innerHTML = `
//     <td><input></td>
//     <td><input class="hsn"></td>
//     <td><input class="qty"></td>
//     <td><input class="rate"></td>
//     <td>
//       <select class="gst">
//         <option value="0">0%</option>
//         <option value="5">5%</option>
//         <option value="12">12%</option>
//         <option value="18">18%</option>
//       </select>
//     </td>
//     <td class="amt">0</td>
//   `;

//     document.getElementById("itemBody").appendChild(tr);

//     // Attach events (IMPORTANT - no inline JS)
//     tr.querySelector(".qty").addEventListener("input", calc);
//     tr.querySelector(".rate").addEventListener("input", calc);
//     tr.querySelector(".gst").addEventListener("change", calc);
//     tr.querySelector(".hsn").addEventListener("input", function () {
//         autoGST(this);
//     });
// };

// // ---------------- CALCULATE ----------------
// window.calc = function () {
//     let subtotal = 0;
//     let cgstTotal = 0;
//     let sgstTotal = 0;

//     document.querySelectorAll("#itemBody tr").forEach(r => {
//         const qty = Number(r.querySelector(".qty").value) || 0;
//         const rate = Number(r.querySelector(".rate").value) || 0;
//         const gst = Number(r.querySelector(".gst").value) || 0;

//         const amount = qty * rate;
//         const tax = (amount * gst) / 100;

//         subtotal += amount;
//         cgstTotal += tax / 2;
//         sgstTotal += tax / 2;

//         r.querySelector(".amt").innerText = amount.toFixed(2);
//     });

//     document.getElementById("subtotal").innerText = subtotal.toFixed(2);
//     document.getElementById("cgst").innerText = cgstTotal.toFixed(2);
//     document.getElementById("sgst").innerText = sgstTotal.toFixed(2);
//     document.getElementById("grand").innerText =
//         (subtotal + cgstTotal + sgstTotal).toFixed(2);
// };

// // ---------------- HSN AUTO GST ----------------
// const hsnGST = {
//     "1001": 5,
//     "3004": 12,
//     "7208": 18
// };

// window.autoGST = function (input) {
//     const hsn = input.value;
//     const row = input.closest("tr");

//     if (hsnGST[hsn]) {
//         row.querySelector(".gst").value = hsnGST[hsn];
//         calc();
//     }
// };

// // ---------------- CUSTOMER DATA ----------------
// const customers = [
//     { name: "ABC Traders", gst: "27ABCDE1234F1Z5" }
// ];

// function handleCustomerSelect() {
//     const name = document.getElementById("customer").value;
//     const found = customers.find(c => c.name === name);

//     if (found) {
//         document.getElementById("gst").value = found.gst;
//     }
// }

// // ---------------- EDIT BILL ----------------
// window.editBill = async function (id) {

//     document.getElementById("invoiceNo").value = b.invoiceNo;

//     currentBillId = id; // ⭐ VERY IMPORTANT

//     const { getDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

//     const snap = await getDoc(doc(db, "bills", id));
//     const b = snap.data();

//     document.getElementById("customer").value = b.customer;
//     document.getElementById("gst").value = b.gst;
//     document.getElementById("date").value = b.date;

//     document.getElementById("itemBody").innerHTML = "";
//     row = 0;

//     b.items.forEach(item => {
//         addItem();
//         const r = document.querySelector("#itemBody tr:last-child");

//         r.cells[0].querySelector("input").value = item.name;
//         r.querySelector(".hsn").value = item.hsn;
//         r.querySelector(".qty").value = item.qty;
//         r.querySelector(".rate").value = item.rate;
//         r.querySelector(".gst").value = item.gst;
//     });

//     calc();
// };

// // ---------------- DELETE BILL ----------------
// window.deleteBill = async function (id) {
//     const { deleteDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

//     await deleteDoc(doc(db, "bills", id));
//     loadBills();
// };

// // ---------------- SAVE BILL ----------------
// window.saveBill = async function () {

//     const { doc, updateDoc } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

//     let items = [];

//     invoiceNo: document.getElementById("invoiceNo").value,

//         document.querySelectorAll("#itemBody tr").forEach(r => {
//             items.push({
//                 name: r.cells[0].querySelector("input")?.value || "",
//                 hsn: r.querySelector(".hsn").value,
//                 qty: Number(r.querySelector(".qty").value) || 0,
//                 rate: Number(r.querySelector(".rate").value) || 0,
//                 gst: Number(r.querySelector(".gst").value) || 0
//             });
//         });

//     const bill = {
//         customer: document.getElementById("customer").value,
//         gst: document.getElementById("gst").value,
//         date: document.getElementById("date").value,
//         items,
//         subtotal: document.getElementById("subtotal").innerText,
//         cgst: document.getElementById("cgst").innerText,
//         sgst: document.getElementById("sgst").innerText,
//         total: document.getElementById("grand").innerText,
//         updatedAt: Date.now()
//     };

//     if (currentBillId) {
//         // ✏️ UPDATE EXISTING
//         await updateDoc(doc(db, "bills", currentBillId), bill);
//         alert("Bill updated!");
//     } else {
//         // ➕ CREATE NEW
//         await addDoc(collection(db, "bills"), {
//             ...bill,
//             createdAt: Date.now()
//         });
//         alert("Bill created!");
//     }

//     // Reset state
//     currentBillId = null;

//     loadBills();
// };

// // ---------------- NEW BILL ----------------
// window.newBill = function () {
//     currentBillId = null;

//     document.getElementById("customer").value = "";
//     document.getElementById("gst").value = "";
//     document.getElementById("date").value = "";

//     document.getElementById("itemBody").innerHTML = "";
//     row = 0;

//     addItem();
//     calc();
// };

// // ---------------- Render Function ----------------
// function renderBills(bills) {
//   const list = document.getElementById("billList");
//   list.innerHTML = "";

//   bills.forEach(b => {
//     const div = document.createElement("div");

//     div.innerHTML = `
//       <b>${b.customer}</b> (${b.invoiceNo}) - ₹${b.total}
//       <button onclick="editBill('${b.id}')">Edit</button>
//       <button onclick="deleteBill('${b.id}')">Delete</button>
//       <hr>
//     `;

//     list.appendChild(div);
//   });
// }

// ---------------- FIREBASE ----------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "AIzaSyBlyXKJtwDYsL_WpVWYXY_HfSlpeB8_hxA",
    authDomain: "gst-app-90de2.firebaseapp.com",
    projectId: "gst-app-90de2",
    storageBucket: "gst-app-90de2.firebasestorage.app",
    messagingSenderId: "401549518440",
    appId: "1:401549518440:web:7f110fcfc94bb77ea8fddd"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ---------------- GLOBAL STATE ----------------
let row = 0;
let currentBillId = null;
let allBills = [];

// ---------------- INIT ----------------
document.addEventListener("DOMContentLoaded", () => {
  addItem();
  loadBills();
  generateInvoiceNumber();

  document.getElementById("search")?.addEventListener("input", handleSearch);

  const customerInput = document.getElementById("customer");
  if (customerInput) {
    customerInput.addEventListener("change", handleCustomerSelect);
  }
});

// ---------------- ADD ITEM ----------------
window.addItem = function () {
  row++;

  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td><input></td>
    <td><input class="hsn"></td>
    <td><input class="qty"></td>
    <td><input class="rate"></td>
    <td>
      <select class="gst">
        <option value="0">0%</option>
        <option value="5">5%</option>
        <option value="12">12%</option>
        <option value="18">18%</option>
      </select>
    </td>
    <td class="amt">0</td>
  `;

  document.getElementById("itemBody").appendChild(tr);

  tr.querySelector(".qty").addEventListener("input", calc);
  tr.querySelector(".rate").addEventListener("input", calc);
  tr.querySelector(".gst").addEventListener("change", calc);
  tr.querySelector(".hsn").addEventListener("input", function () {
    autoGST(this);
  });
};

// ---------------- CALCULATION ----------------
window.calc = function () {
  let subtotal = 0;
  let cgstTotal = 0;
  let sgstTotal = 0;

  document.querySelectorAll("#itemBody tr").forEach(r => {
    const qty = Number(r.querySelector(".qty").value) || 0;
    const rate = Number(r.querySelector(".rate").value) || 0;
    const gst = Number(r.querySelector(".gst").value) || 0;

    const amount = qty * rate;
    const tax = (amount * gst) / 100;

    subtotal += amount;
    cgstTotal += tax / 2;
    sgstTotal += tax / 2;

    r.querySelector(".amt").innerText = amount.toFixed(2);
  });

  document.getElementById("subtotal").innerText = subtotal.toFixed(2);
  document.getElementById("cgst").innerText = cgstTotal.toFixed(2);
  document.getElementById("sgst").innerText = sgstTotal.toFixed(2);
  document.getElementById("grand").innerText =
    (subtotal + cgstTotal + sgstTotal).toFixed(2);
};

// ---------------- HSN AUTO GST ----------------
const hsnGST = {
  "1001": 5,
  "3004": 12,
  "7208": 18
};

window.autoGST = function (input) {
  const hsn = input.value;
  const row = input.closest("tr");

  if (hsnGST[hsn]) {
    row.querySelector(".gst").value = hsnGST[hsn];
    calc();
  }
};

// ---------------- CUSTOMER ----------------
const customers = [
  { name: "ABC Traders", gst: "27ABCDE1234F1Z5" }
];

function handleCustomerSelect() {
  const name = document.getElementById("customer").value;
  const found = customers.find(c => c.name === name);

  if (found) {
    document.getElementById("gst").value = found.gst;
  }
}

// ---------------- SAVE / UPDATE ----------------
window.saveBill = async function () {
  let items = [];

  document.querySelectorAll("#itemBody tr").forEach(r => {
    items.push({
      name: r.cells[0].querySelector("input")?.value || "",
      hsn: r.querySelector(".hsn").value,
      qty: Number(r.querySelector(".qty").value) || 0,
      rate: Number(r.querySelector(".rate").value) || 0,
      gst: Number(r.querySelector(".gst").value) || 0
    });
  });

  const bill = {
    invoiceNo: document.getElementById("invoiceNo").value,
    customer: document.getElementById("customer").value,
    gst: document.getElementById("gst").value,
    date: document.getElementById("date").value,
    items,
    subtotal: document.getElementById("subtotal").innerText,
    cgst: document.getElementById("cgst").innerText,
    sgst: document.getElementById("sgst").innerText,
    total: document.getElementById("grand").innerText,
    updatedAt: Date.now()
  };

  if (currentBillId) {
    await updateDoc(doc(db, "bills", currentBillId), bill);
    alert("Bill updated!");
  } else {
    await addDoc(collection(db, "bills"), {
      ...bill,
      createdAt: Date.now()
    });
    alert("Bill created!");
  }

  currentBillId = null;
  loadBills();
  newBill();
  showPage("dashboard");
};

// ---------------- LOAD BILLS ----------------
async function loadBills() {
  const snapshot = await getDocs(collection(db, "bills"));

  allBills = [];

  snapshot.forEach(docSnap => {
    allBills.push({
      id: docSnap.id,
      ...docSnap.data()
    });
  });

  renderBills(allBills);
}

// ---------------- RENDER ----------------
function renderBills(bills) {
  const list = document.getElementById("billList");
  list.innerHTML = "";

  bills.forEach(b => {
    const div = document.createElement("div");

    div.innerHTML = `
      <b>${b.customer}</b> (${b.invoiceNo}) - ₹${b.total}
      <button onclick="editBill('${b.id}')">Edit</button>
      <button onclick="deleteBill('${b.id}')">Delete</button>
      <hr>
    `;

    list.appendChild(div);
  });
}

// ---------------- SEARCH ----------------
function handleSearch(e) {
  const value = e.target.value.toLowerCase();

  const filtered = allBills.filter(b =>
    b.customer.toLowerCase().includes(value)
  );

  renderBills(filtered);
}

// ---------------- EDIT ----------------
window.editBill = async function (id) {
      showPage("create");

  currentBillId = id;

  const snap = await getDoc(doc(db, "bills", id));
  const b = snap.data();

  document.getElementById("invoiceNo").value = b.invoiceNo;
  document.getElementById("customer").value = b.customer;
  document.getElementById("gst").value = b.gst;
  document.getElementById("date").value = b.date;

  document.getElementById("itemBody").innerHTML = "";
  row = 0;

  b.items.forEach(item => {
    addItem();
    const r = document.querySelector("#itemBody tr:last-child");

    r.cells[0].querySelector("input").value = item.name;
    r.querySelector(".hsn").value = item.hsn;
    r.querySelector(".qty").value = item.qty;
    r.querySelector(".rate").value = item.rate;
    r.querySelector(".gst").value = item.gst;
  });

  calc();
};

// ---------------- DELETE ----------------
window.deleteBill = async function (id) {
  await deleteDoc(doc(db, "bills", id));
  loadBills();
};

// ---------------- NEW BILL ----------------
window.newBill = function () {
  currentBillId = null;

  document.getElementById("invoiceNo").value = "";
  document.getElementById("customer").value = "";
  document.getElementById("gst").value = "";
  document.getElementById("date").value = "";

  document.getElementById("itemBody").innerHTML = "";
  row = 0;

  addItem();
  calc();
  generateInvoiceNumber();
  showPage("create");
};

// ---------------- INVOICE NUMBER ----------------
async function generateInvoiceNumber() {
  const snapshot = await getDocs(collection(db, "bills"));
  const count = snapshot.size + 1;

  const invoiceNo = "DM/26-27/" + String(count).padStart(3, "0");

  document.getElementById("invoiceNo").value = invoiceNo;
}

window.showPage = function (page) {
  document.getElementById("dashboardPage").style.display = "none";
  document.getElementById("createPage").style.display = "none";

  if (page === "dashboard") {
    document.getElementById("dashboardPage").style.display = "block";
    loadBills();
  } else {
    document.getElementById("createPage").style.display = "block";
  }
};