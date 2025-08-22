let salesInvoices = [];
let purchasesInvoices = [];
let payments = [];
let salesCounter = 1;
let purchasesCounter = 1;

function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  if(pageId === 'sales') document.getElementById('sales-invoice-number').innerText = salesCounter;
  if(pageId === 'purchases') document.getElementById('purchases-invoice-number').innerText = purchasesCounter;
}

function saveInvoice(event, type) {
  event.preventDefault();
  let invoice = {};
  if(type === 'sales') {
    invoice = {
      number: salesCounter++,
      client: document.getElementById('sales-client').value,
      paymentMethod: document.getElementById('sales-payment-method').value,
      item: document.getElementById('sales-item').value,
      qty: document.getElementById('sales-qty').value,
      price: document.getElementById('sales-price').value,
    };
    salesInvoices.push(invoice);
    renderInvoices('sales');
  } else {
    invoice = {
      number: purchasesCounter++,
      supplier: document.getElementById('purchases-supplier').value,
      paymentMethod: document.getElementById('purchases-payment-method').value,
      item: document.getElementById('purchases-item').value,
      qty: document.getElementById('purchases-qty').value,
      price: document.getElementById('purchases-price').value,
    };
    purchasesInvoices.push(invoice);
    renderInvoices('purchases');
  }
}

function renderInvoices(type) {
  let listId = type === 'sales' ? 'sales-list' : 'purchases-list';
  let invoices = type === 'sales' ? salesInvoices : purchasesInvoices;
  let html = '<ul>';
  invoices.forEach(inv => {
    html += `<li>فاتورة رقم ${inv.number} | ${inv.item} - ${inv.qty} × ${inv.price} ₪ | الدفع: ${inv.paymentMethod}</li>`;
  });
  html += '</ul>';
  document.getElementById(listId).innerHTML = html;
}

function savePayment(event) {
  event.preventDefault();
  let payment = {
    party: document.getElementById('payment-party').value,
    amount: document.getElementById('payment-amount').value,
    method: document.getElementById('payment-method').value,
  };
  payments.push(payment);
  renderPayments();
}

function renderPayments() {
  let html = '<ul>';
  payments.forEach((p, idx) => {
    html += `<li>${p.party} | ${p.amount} ₪ | ${p.method}</li>`;
  });
  html += '</ul>';
  document.getElementById('payments-list').innerHTML = html;
}

function generateProfitReport() {
  let totalSales = salesInvoices.reduce((sum, inv) => sum + (inv.qty * inv.price), 0);
  let totalPurchases = purchasesInvoices.reduce((sum, inv) => sum + (inv.qty * inv.price), 0);
  let profit = totalSales - totalPurchases;
  document.getElementById('reports-output').innerHTML =
    `💰 مجموع المبيعات: ${totalSales} ₪ <br> 🛒 مجموع المشتريات: ${totalPurchases} ₪ <br> 📈 الأرباح: ${profit} ₪`;
}

function backupData() {
  let data = {salesInvoices, purchasesInvoices, payments};
  let blob = new Blob([JSON.stringify(data)], {type: "application/json"});
  let url = URL.createObjectURL(blob);
  let a = document.createElement("a");
  a.href = url;
  a.download = "backup.json";
  a.click();
}
