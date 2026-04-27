// ── DATA ──────────────────────────────────────────────────────
const PATIENTS = [
  { id:1, client:'Araceli Santiago', status:'pending', pet:'Luna',   species:'Dog',    breed:'Labrador Retriever',  petEmoji:'🐶', vet:'Dr. Patel',  date:'April 24, 2026',
    treatments:[{name:'Annual Wellness Exam',price:85},{name:'Rabies Vaccination',price:35},{name:'DHPP Vaccination',price:45},{name:'Heartworm Test',price:45},{name:'Flea & Tick Prevention',price:35}] },
  { id:2, client:'James Pilcher',    status:'paid',    pet:'Oliver', species:'Cat',    breed:'Domestic Shorthair',  petEmoji:'🐱', vet:'Dr. Kim',    date:'April 23, 2026',
    treatments:[{name:'Wellness Exam',price:75},{name:'FVRCP Vaccination',price:55},{name:'Dental Cleaning',price:50.50}] },
  { id:3, client:'Lorena Baez',      status:'pending', pet:'Max',    species:'Dog',    breed:'Golden Retriever',    petEmoji:'🐕', vet:'Dr. Patel',  date:'April 24, 2026',
    treatments:[{name:'Orthopedic Exam',price:120},{name:'X-Ray (2 Views)',price:175},{name:'Pain Medication (30-day)',price:65},{name:'Joint Supplement',price:65}] },
  { id:4, client:'Alison Jenkins',   status:'paid',    pet:'Mochi',  species:'Rabbit', breed:'Holland Lop',         petEmoji:'🐰', vet:'Dr. Rivera', date:'April 22, 2026',
    treatments:[{name:'Exotic Pet Exam',price:65},{name:'Nail Trim',price:18},{name:'Parasite Screen',price:12}] },
  { id:5, client:'Aaron Martinez',      status:'pending', pet:'Cleo',   species:'Cat',    breed:'Siamese',             petEmoji:'🐱', vet:'Dr. Kim',    date:'April 25, 2026',
    treatments:[{name:'Emergency Exam',price:150},{name:'Blood Panel',price:85},{name:'IV Fluids',price:90},{name:'Antibiotic Injection',price:45}] },
  { id:8, client:'Rachel Tenenbaum',   status:'pending', pet:'Mango',  species:'Cat',    breed:'Maine Coon',          petEmoji:'🐱', vet:'Dr. Kim',    date:'April 26, 2026',
    treatments:[{name:'Wellness Exam',price:75},{name:'FVRCP Vaccination',price:55},{name:'Flea & Tick Prevention',price:35}] },
  { id:9, client:'Gavin Benge',         status:'paid',    pet:'Duke',   species:'Dog',    breed:'German Shepherd',     petEmoji:'🐶', vet:'Dr. Rivera', date:'April 26, 2026',
    treatments:[{name:'Annual Wellness Exam',price:85},{name:'Bordetella Vaccination',price:30},{name:'Heartworm Test',price:45}] },
  { id:7, client:'Judy Wynekoop',      status:'pending', pet:'Koda',   species:'Dog',    breed:'Siberian Husky',      petEmoji:'🐺', vet:'Dr. Patel',  date:'April 26, 2026',
    treatments:[{name:'Annual Wellness Exam',price:85},{name:'DHPP Vaccination',price:45},{name:'Rabies Vaccination',price:35},{name:'Microchipping',price:55}] },
  { id:6, client:'Omari Middleton',       status:'pending', pet:'Biscuit',species:'Dog',    breed:'Beagle',              petEmoji:'🐶', vet:'Dr. Rivera', date:'April 25, 2026',
    treatments:[{name:'Annual Exam',price:85},{name:'Bordetella Vaccination',price:30},{name:'Leptospirosis Vaccination',price:38}] },
];
PATIENTS.forEach(p => { p.total = p.treatments.reduce((s,t) => s+t.price, 0); });

// ── STATE ─────────────────────────────────────────────────────
let selectedPatient = null;
let paymentMethod = 'card';

// ── LOGIN ─────────────────────────────────────────────────────
function doLogin() {
  const user = document.getElementById('login-user').value.trim();
  const pass = document.getElementById('login-pass').value.trim();
  if (user === 'gio1' && pass === 'vet123') {
    document.getElementById('login-error').textContent = '';
    document.getElementById('nav-username').textContent = '👤 Gio';
    document.getElementById('nav-role-badge').textContent = 'Receptionist';
    document.getElementById('navbar').style.display = 'flex';
    renderPatientTable();
    renderSearchTable();
    goTo('screen-home');
  } else {
    document.getElementById('login-error').textContent = '✕ Incorrect username or password.';
  }
}

function doLogout() {
  document.getElementById('navbar').style.display = 'none';
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
  document.getElementById('login-error').textContent = '';
  goTo('screen-login');
}

// ── NAVIGATION ────────────────────────────────────────────────
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top:0, behavior:'smooth' });
}

function goHome() {
  paymentMethod = 'card';
  ['btn-card','btn-cash','btn-check'].forEach(id => document.getElementById(id).classList.remove('selected'));
  document.getElementById('btn-card').classList.add('selected');
  clearCardForm(); clearCashForm(); clearCheckForm();
  renderPatientTable();
  goTo('screen-home');
}

// ── PATIENT TABLES ────────────────────────────────────────────
function renderPatientTable(filter='') {
  const list = PATIENTS.filter(p =>
    p.client.toLowerCase().includes(filter.toLowerCase()) ||
    p.pet.toLowerCase().includes(filter.toLowerCase())
  );
  document.getElementById('patient-tbody').innerHTML = list.map(p => `
    <tr class="clickable-row" onclick="selectPatient(${p.id})">
      <td>${p.client}</td>
      <td>${p.petEmoji} ${p.pet}</td>
      <td>${p.breed}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-weight:600;">$${p.total.toFixed(2)}</td>
      <td><span class="badge ${p.status}">${p.status==='pending'?'Pending':'Paid'}</span></td>
    </tr>`).join('');
}
function filterPatients(v) { renderPatientTable(v); }

function renderSearchTable(filter='') {
  const list = PATIENTS.filter(p =>
    p.client.toLowerCase().includes(filter.toLowerCase()) ||
    p.pet.toLowerCase().includes(filter.toLowerCase())
  );
  document.getElementById('search-tbody').innerHTML = list.map(p => `
    <tr class="clickable-row" onclick="selectPatient(${p.id})">
      <td>${p.client}</td>
      <td>${p.petEmoji} ${p.pet}</td>
      <td>${p.species}</td>
      <td>${p.date}</td>
      <td><span class="badge ${p.status}">${p.status==='pending'?'Pending':'Paid'}</span></td>
    </tr>`).join('');
}
function filterSearch(v) { renderSearchTable(v); }

// ── SELECT PATIENT → INVOICE ──────────────────────────────────
function selectPatient(id) {
  selectedPatient = PATIENTS.find(p => p.id === id);
  if (!selectedPatient) return;
  const p = selectedPatient;
  const fmt = '$' + p.total.toFixed(2);

  // If already paid, show read-only view instead
  if (p.status === 'paid') {
    document.getElementById('paid-client').textContent    = p.client;
    document.getElementById('paid-pet').textContent       = p.petEmoji + ' ' + p.pet;
    document.getElementById('paid-date').textContent      = p.date;
    document.getElementById('paid-total').textContent     = fmt;
    document.getElementById('paid-pet-emoji').textContent = p.petEmoji;
    document.getElementById('paid-pet-name').textContent  = p.pet;
    document.getElementById('paid-pet-meta').textContent  = p.species + ' · ' + p.breed + ' · Vet: ' + p.vet;
    document.getElementById('paid-lines').innerHTML = p.treatments.map(t =>
      `<div class="invoice-line"><span class="svc-name">${t.name}</span><span class="svc-price">$${t.price.toFixed(2)}</span></div>`
    ).join('');
    document.getElementById('paid-total-bottom').textContent = fmt;
    goTo('screen-already-paid');
    return;
  }

  // Invoice screen
  document.getElementById('inv-client').textContent  = p.client;
  document.getElementById('inv-pet').textContent      = p.petEmoji + ' ' + p.pet;
  document.getElementById('inv-date').textContent     = p.date;
  document.getElementById('inv-total').textContent    = fmt;
  document.getElementById('inv-pet-emoji').textContent= p.petEmoji;
  document.getElementById('inv-pet-name').textContent = p.pet;
  document.getElementById('inv-pet-meta').textContent = p.species + ' · ' + p.breed + ' · Vet: ' + p.vet;
  document.getElementById('inv-lines').innerHTML = p.treatments.map(t =>
    `<div class="invoice-line"><span class="svc-name">${t.name}</span><span class="svc-price">$${t.price.toFixed(2)}</span></div>`
  ).join('');
  document.getElementById('inv-total-bottom').textContent = fmt;

  // Payment method screen
  document.getElementById('pm-client').textContent = p.client;
  document.getElementById('pm-pet').textContent    = p.petEmoji + ' ' + p.pet;
  document.getElementById('pm-amount').textContent = fmt;

  // Card / cash / check screens
  document.getElementById('card-client').textContent  = p.client;
  document.getElementById('card-pet').textContent     = p.petEmoji + ' ' + p.pet;
  document.getElementById('card-amount').textContent  = fmt;
  document.getElementById('cash-client').textContent  = p.client;
  document.getElementById('cash-pet').textContent     = p.petEmoji + ' ' + p.pet;
  document.getElementById('cash-amount').textContent  = fmt;
  document.getElementById('check-client').textContent = p.client;
  document.getElementById('check-pet').textContent    = p.petEmoji + ' ' + p.pet;
  document.getElementById('check-amount').textContent = fmt;

  goTo('screen-invoice');
}

// ── PAYMENT METHOD ────────────────────────────────────────────
function selectMethod(method) {
  paymentMethod = method;
  ['card','cash','check'].forEach(m =>
    document.getElementById('btn-'+m).classList.toggle('selected', m===method)
  );
}
function goToPaymentEntry() {
  if (paymentMethod==='cash') { goTo('screen-cash'); return; }
  const methodLabel = paymentMethod === 'card' ? 'Credit/Debit Card' : 'Check';
  const methodIcon  = paymentMethod === 'card' ? '💳' : '🖊️';
  const methodNote  = paymentMethod === 'card'
    ? 'They will need to enter their card number, expiration date, and CVV.'
    : 'They will need to enter their check routing and account number.';
  document.getElementById('handoff-method-icon').textContent  = methodIcon;
  document.getElementById('handoff-method-label').textContent = methodLabel;
  document.getElementById('handoff-method-note').textContent  = methodNote;
  document.getElementById('handoff-client').textContent = selectedPatient.client;
  document.getElementById('handoff-amount').textContent = '$' + selectedPatient.total.toFixed(2);
  goTo('screen-handoff');
}
function handoffContinue() {
  if (paymentMethod==='card')  goTo('screen-card');
  if (paymentMethod==='check') goTo('screen-check');
}

// ── CARD ──────────────────────────────────────────────────────
function formatCardNumber(input) {
  let v = input.value.replace(/\D/g,'').substring(0,16);
  input.value = v.replace(/(.{4})/g,'$1 ').trim();
}
function formatExpiry(input) {
  let v = input.value.replace(/\D/g,'').substring(0,4);
  if (v.length>=3) v = v.substring(0,2)+'/'+v.substring(2);
  input.value = v;
}
function submitCard() {
  let ok = true;
  const num = document.getElementById('card-number').value.replace(/\s/g,'');
  const exp = document.getElementById('card-exp').value;
  const cvv = document.getElementById('card-cvv').value;
  clearErr('card-number'); clearErr('card-exp'); clearErr('card-cvv');
  if (num.length!==16)            { showErr('card-number','Enter a valid 16-digit card number.'); ok=false; }
  if (!/^\d{2}\/\d{2}$/.test(exp)){ showErr('card-exp','Enter expiration as MM/YY.'); ok=false; }
  if (!/^\d{3}$/.test(cvv))       { showErr('card-cvv','CVV must be 3 digits.'); ok=false; }
  if (!ok) return;
  document.getElementById('card-spinner').style.display='flex';
  setTimeout(()=>{ document.getElementById('card-spinner').style.display='none'; completePayment('Credit/Debit Card'); }, 1800);
}
function clearCardForm() {
  ['card-number','card-exp','card-cvv'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; clearErr(id); });
  document.getElementById('card-spinner').style.display='none';
}

// ── CASH ──────────────────────────────────────────────────────
function calcChange() {
  if (!selectedPatient) return;
  const t = parseFloat(document.getElementById('cash-tendered').value)||0;
  const c = t - selectedPatient.total;
  const el = document.getElementById('change-due');
  el.textContent = c>=0 ? '$'+c.toFixed(2) : '-$'+Math.abs(c).toFixed(2);
  el.style.color = c>=0 ? 'var(--green)' : 'var(--red)';
}
function submitCash() {
  const t = parseFloat(document.getElementById('cash-tendered').value)||0;
  clearErr('cash');
  if (t<=0)                       { showErr('cash','Please enter the amount tendered.'); return; }
  if (t<selectedPatient.total)    { showErr('cash','Amount tendered is less than the total due.'); return; }
  completePayment('Cash', t - selectedPatient.total);
}
function clearCashForm() {
  const el=document.getElementById('cash-tendered'); if(el) el.value='';
  const cd=document.getElementById('change-due'); if(cd){cd.textContent='$0.00';cd.style.color='var(--green)';}
  clearErr('cash');
}

// ── CHECK ─────────────────────────────────────────────────────
function submitCheck() {
  const routing = document.getElementById('check-routing').value.trim();
  const account = document.getElementById('check-account').value.trim();
  clearErr('routing'); clearErr('account');
  let ok = true;
  if (!/^\d{9}$/.test(routing))                              { showErr('routing','Routing number must be exactly 9 digits.'); ok=false; }
  if (account.length<6||account.length>17||!/^\d+$/.test(account)){ showErr('account','Enter a valid account number (6–17 digits).'); ok=false; }
  if (!ok) return;
  completePayment('Check');
}
function clearCheckForm() {
  const r=document.getElementById('check-routing'); if(r) r.value='';
  const a=document.getElementById('check-account'); if(a) a.value='';
  clearErr('routing'); clearErr('account');
  document.getElementById('tip-box').style.display='none';
}
function showTip(type) {
  const tips = {
    routing:'The routing number is the first 9-digit number on the bottom-left of your check.',
    account:'The account number follows the routing number on the bottom of your check.'
  };
  const box = document.getElementById('tip-box');
  box.textContent = tips[type];
  box.style.display = 'block';
}

// ── COMPLETE PAYMENT → RECEIPT ────────────────────────────────
function completePayment(method, change=null) {
  const p = selectedPatient;
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
  const authCode = method==='Cash' ? 'CASH-'+randCode() : method==='Check' ? 'CHK-'+randCode() : 'AUTH-'+randCode();
  const billId   = 'VET-2026-'+String(Math.floor(Math.random()*90000)+10000);

  p.status = 'paid';
  logTransaction(p, method);

  document.getElementById('conf-bill').textContent    = billId;
  document.getElementById('conf-date').textContent    = dateStr;
  document.getElementById('conf-auth').textContent    = authCode;
  document.getElementById('conf-client').textContent  = p.client;
  document.getElementById('conf-pet').textContent     = p.petEmoji + ' ' + p.pet;
  document.getElementById('conf-species').textContent = p.species + ' · ' + p.breed;
  document.getElementById('conf-vet').textContent     = p.vet;
  document.getElementById('conf-method').textContent  = method;
  document.getElementById('conf-amount').textContent  = '$'+p.total.toFixed(2);

  document.getElementById('conf-treatments').innerHTML = p.treatments.map(t =>
    `<div class="receipt-treatment-row"><span class="t-name">${t.name}</span><span class="t-price">$${t.price.toFixed(2)}</span></div>`
  ).join('');

  const changeRow = document.getElementById('conf-change-row');
  if (change!==null) {
    changeRow.style.display='flex';
    document.getElementById('conf-change').textContent = '$'+change.toFixed(2);
  } else {
    changeRow.style.display='none';
  }

  goTo('screen-confirm');
}

function randCode() { return Math.random().toString(36).substring(2,8).toUpperCase(); }

// ── TRANSACTION LOG ──────────────────────────────────────────
// Seeded with already-paid patients so summary is populated on first load
const TRANSACTION_LOG = [];
function seedTransactions() {
  const methods = ['Credit/Debit Card', 'Cash', 'Check'];
  const times   = ['8:14 AM', '9:02 AM', '10:47 AM', '11:30 AM'];
  PATIENTS.filter(p => p.status === 'paid').forEach((p, i) => {
    TRANSACTION_LOG.push({
      client: p.client, pet: p.petEmoji + ' ' + p.pet,
      amount: p.total,
      method: methods[i % methods.length],
      time:   times[i % times.length],
      status: 'Paid'
    });
  });
}
seedTransactions();

function logTransaction(patient, method) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' });
  TRANSACTION_LOG.push({
    client: patient.client,
    pet:    patient.petEmoji + ' ' + patient.pet,
    amount: patient.total,
    method, time: timeStr, status: 'Paid'
  });
}

function openSummary() {
  const now = new Date();
  document.getElementById('summary-date').textContent =
    now.toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

  const paid    = TRANSACTION_LOG.filter(t => t.status === 'Paid');
  const pending = PATIENTS.filter(p => p.status === 'pending');

  // Totals
  const revenue = paid.reduce((s, t) => s + t.amount, 0);
  document.getElementById('sum-revenue').textContent  = '$' + revenue.toFixed(2);
  document.getElementById('sum-count').textContent    = paid.length;
  document.getElementById('sum-pending').textContent  = pending.length;

  // Pending alert
  const alertEl = document.getElementById('sum-pending-alert');
  if (pending.length > 0) {
    alertEl.style.display = 'flex';
    const names = pending.map(p => p.client).join(', ');
    document.getElementById('sum-pending-names').textContent = names;
  } else {
    alertEl.style.display = 'none';
  }

  // Method breakdown
  ['Credit/Debit Card', 'Cash', 'Check'].forEach(method => {
    const key   = method === 'Credit/Debit Card' ? 'card' : method.toLowerCase();
    const group = paid.filter(t => t.method === method);
    const total = group.reduce((s, t) => s + t.amount, 0);
    document.getElementById('sum-' + key + '-total').textContent = '$' + total.toFixed(2);
    document.getElementById('sum-' + key + '-count').textContent = group.length + ' transaction' + (group.length !== 1 ? 's' : '');
  });

  // Table
  const tbody = document.getElementById('sum-tbody');
  if (paid.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--gray-400);padding:24px;">No transactions yet today.</td></tr>';
  } else {
    tbody.innerHTML = paid.map(t => `
      <tr>
        <td>${t.client}</td>
        <td>${t.pet}</td>
        <td style="font-family:'JetBrains Mono',monospace;font-weight:600;">$${t.amount.toFixed(2)}</td>
        <td>${t.method === 'Credit/Debit Card' ? 'Card' : t.method === 'Cash' ? 'Cash' : 'Check'}</td>
        <td style="color:var(--gray-500);font-size:12px;">${t.time}</td>
        <td><span class="badge paid">Paid</span></td>
      </tr>`).join('');
  }

  goTo('screen-summary');
}

// ── RECEIPT ACTIONS ───────────────────────────────────────────
function viewPastReceipt() {
  const p = selectedPatient;
  const methods = ['Credit/Debit Card', 'Cash', 'Check'];
  const method = p.pastMethod || methods[Math.floor(Math.random() * methods.length)];
  p.pastMethod = method;
  const billId  = p.pastBillId  || ('VET-2026-' + String(Math.floor(Math.random()*90000)+10000));
  const auth    = p.pastAuth    || (method === 'Cash' ? 'CASH-' : method === 'Check' ? 'CHK-' : 'AUTH-') + randCode();
  p.pastBillId = billId;
  p.pastAuth   = auth;

  document.getElementById('past-bill').textContent    = billId;
  document.getElementById('past-date').textContent    = p.date;
  document.getElementById('past-auth').textContent    = auth;
  document.getElementById('past-client').textContent  = p.client;
  document.getElementById('past-pet').textContent     = p.petEmoji + ' ' + p.pet;
  document.getElementById('past-species').textContent = p.species + ' · ' + p.breed;
  document.getElementById('past-vet').textContent     = p.vet;
  document.getElementById('past-method').textContent  = method;
  document.getElementById('past-amount').textContent  = '$' + p.total.toFixed(2);
  document.getElementById('past-treatments').innerHTML = p.treatments.map(t =>
    `<div class="receipt-treatment-row"><span class="t-name">${t.name}</span><span class="t-price">$${t.price.toFixed(2)}</span></div>`
  ).join('');
  goTo('screen-past-receipt');
}

function printReceipt() { window.print(); }
function openEmailModal() {
  document.getElementById('email-input').value='';
  document.getElementById('err-email').textContent='';
  document.getElementById('email-success').style.display='none';
  document.getElementById('email-modal').classList.add('open');
}
function closeEmailModal() { document.getElementById('email-modal').classList.remove('open'); }
function sendEmail() {
  const email = document.getElementById('email-input').value.trim();
  document.getElementById('err-email').textContent='';
  if (!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('err-email').textContent='Please enter a valid email address.'; return;
  }
  document.getElementById('email-success').style.display='block';
  setTimeout(closeEmailModal, 1500);
}

// ── ERROR HELPERS ─────────────────────────────────────────────
function showErr(id, msg) {
  const el = document.getElementById('err-'+id);
  const inp = document.getElementById(id)||document.getElementById('card-'+id)||document.getElementById('cash-'+id)||document.getElementById('check-'+id);
  if (el) el.textContent = msg;
  if (inp) inp.classList.add('error');
}
function clearErr(id) {
  const el = document.getElementById('err-'+id);
  const inp = document.getElementById(id)||document.getElementById('card-'+id)||document.getElementById('cash-'+id)||document.getElementById('check-'+id);
  if (el) el.textContent = '';
  if (inp) inp.classList.remove('error');
}

// ── HELP MODAL ────────────────────────────────────────────────
function showHelp()  { document.getElementById('help-modal').classList.add('open'); }
function closeHelp() { document.getElementById('help-modal').classList.remove('open'); }

// ── PDF DOWNLOAD ──────────────────────────────────────────────
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });

  // Pull data from whichever receipt screen is active
  const isConfirm = document.getElementById('screen-confirm').classList.contains('active');
  const prefix = isConfirm ? 'conf' : 'past';

  const bill    = document.getElementById(prefix + '-bill').textContent;
  const date    = document.getElementById(prefix + '-date').textContent;
  const auth    = document.getElementById(prefix + '-auth').textContent;
  const client  = document.getElementById(prefix + '-client').textContent;
  const pet     = document.getElementById(prefix + '-pet').textContent;
  const species = document.getElementById(prefix + '-species').textContent;
  const vet     = document.getElementById(prefix + '-vet').textContent;
  const method  = document.getElementById(prefix + '-method').textContent;
  const amount  = document.getElementById(prefix + '-amount').textContent;

  // Treatments
  const treatRows = document.getElementById(prefix + '-treatments')
    .querySelectorAll('.receipt-treatment-row');
  const treatments = Array.from(treatRows).map(row => ({
    name:  row.querySelector('.t-name').textContent,
    price: row.querySelector('.t-price').textContent
  }));

  const margin = 60;
  const pageW  = 612;
  let y = margin;

  // Header bar
  doc.setFillColor(29, 78, 216);
  doc.rect(0, 0, pageW, 50, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Companions Veterinary Center', margin, 32);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('SmartPaws Payment Receipt', pageW - margin, 32, { align: 'right' });

  y = 80;
  doc.setTextColor(30, 30, 30);

  // Bill info row
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text('BILL ID', margin, y);
  doc.text('DATE', 240, y);
  doc.text('AUTH CODE', 400, y);
  y += 14;
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);
  doc.setFont('helvetica', 'bold');
  doc.text(bill, margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text(date, 240, y);
  doc.text(auth, 400, y);

  // Divider
  y += 22;
  doc.setDrawColor(220, 220, 220);
  doc.line(margin, y, pageW - margin, y);
  y += 18;

  // Patient & Pet
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.setFont('helvetica', 'bold');
  doc.text('PATIENT & PET INFORMATION', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 30, 30);

  const patientInfo = [
    ['Client Name', client],
    ['Pet Name',    pet],
    ['Species / Breed', species],
    ['Veterinarian', vet],
  ];
  patientInfo.forEach(([label, val]) => {
    doc.setTextColor(100, 100, 100);
    doc.text(label, margin, y);
    doc.setTextColor(30, 30, 30);
    doc.text(val, 220, y);
    y += 16;
  });

  // Divider
  y += 6;
  doc.line(margin, y, pageW - margin, y);
  y += 18;

  // Services
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.setFont('helvetica', 'bold');
  doc.text('SERVICES RENDERED', margin, y);
  y += 14;

  // Table header
  doc.setFillColor(245, 246, 247);
  doc.rect(margin, y - 12, pageW - margin * 2, 18, 'F');
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text('Service / Treatment', margin + 6, y);
  doc.text('Amount', pageW - margin - 6, y, { align: 'right' });
  y += 10;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  treatments.forEach((t, i) => {
    if (i % 2 === 0) {
      doc.setFillColor(250, 250, 252);
      doc.rect(margin, y - 11, pageW - margin * 2, 16, 'F');
    }
    doc.setTextColor(55, 65, 81);
    doc.text(t.name, margin + 6, y);
    doc.setTextColor(30, 30, 30);
    doc.text(t.price, pageW - margin - 6, y, { align: 'right' });
    y += 18;
  });

  // Total row
  doc.setFillColor(235, 242, 255);
  doc.rect(margin, y - 11, pageW - margin * 2, 22, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(29, 78, 216);
  doc.text('Total Charged', margin + 6, y + 4);
  doc.text(amount, pageW - margin - 6, y + 4, { align: 'right' });
  y += 28;

  // Divider
  doc.setDrawColor(220, 220, 220);
  doc.line(margin, y, pageW - margin, y);
  y += 18;

  // Payment summary
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.setFont('helvetica', 'bold');
  doc.text('PAYMENT SUMMARY', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text('Payment Method', margin, y);
  doc.setTextColor(30, 30, 30);
  doc.text(method, 220, y);
  y += 16;

  // Footer
  y = 740;
  doc.setFillColor(245, 246, 247);
  doc.rect(0, y, pageW, 72, 'F');
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text('Companions Veterinary Center  •  SmartPaws Billing System', pageW / 2, y + 22, { align: 'center' });
  doc.text('Thank you for trusting us with the care of your pet.', pageW / 2, y + 38, { align: 'center' });

  doc.save('receipt-' + bill + '.pdf');
}

