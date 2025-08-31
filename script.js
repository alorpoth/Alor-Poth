08.31 11:50 am
// Popup Open/Close
const popup = document.getElementById("donatePopup");
const openBtn = document.getElementById("openPopup");
const closeBtn = document.querySelector(".close");

openBtn.onclick = () => popup.style.display = "block";
closeBtn.onclick = () => popup.style.display = "none";
window.onclick = (e) => { if (e.target == popup) popup.style.display = "none"; };

// Amount Buttons
document.querySelectorAll(".amount-buttons button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("amount").value = btn.dataset.amount;
  });
});

// Form Submit
document.getElementById("donationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  const amount = document.getElementById("amount").value;
  const trxid = document.getElementById("trxid").value;
  const method = document.getElementById("method").value;

  document.getElementById("donationDetails").innerHTML = `
    <h2>আপনার ডোনেশন তথ্য</h2>
    <p><b>নাম:</b> ${name}</p>
    <p><b>মোবাইল নাম্বার:</b> ${phone}</p>
    <p><b>ঠিকানা:</b> ${address}</p>
    <p><b>ডোনেট এর পরিমাণ:</b> ${amount} টাকা</p>
    <p><b>ট্রানজেকশন আইডি:</b> ${trxid}</p>
    <p><b>পেমেন্ট মেথড:</b> ${method}</p>
    <p><b>Status:</b> <span class="pending">Pending</span></p>
  `;

  popup.style.display = "none";
});
