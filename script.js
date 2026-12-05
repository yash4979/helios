const panelOptions = [
  { brand: "Adani", watts: 545 },
  { brand: "Adani", watts: 620 },
  { brand: "APS", watts: 550 },
  { brand: "APS", watts: 600 },
  { brand: "Waaree", watts: 540 },
  { brand: "Waaree", watts: 580 },
];
const salesContacts = [
  { name: "Rishil Patel", phone: "+91 9998651061" },
  { name: "Yash Patel", phone: "+91 915744051" },
  { name: "Bansi Patel", phone: "+91 9104677444" },
];

async function loadProposal() {
  const res = await fetch("./data.json");
  if (!res.ok)
    throw new Error(
      "Could not load data.json. Run this folder using a local server.",
    );
  const d = await res.json();
  configureProposal(d);
  document.title = `${d.company.name} - Solar Proposal`;
  document.getElementById("companyName").textContent = d.company.name;
  configureSalesContact();
  document.getElementById("proposalTitle").textContent = d.proposal.title;
  document.getElementById("programme").textContent = d.proposal.programme;
  document.getElementById("preparedFor").value = d.proposal.prepared_for;
  document.getElementById("address").value = d.proposal.address;
  renderProposal(d);
  document.getElementById("warranty").innerHTML = d.warranty_terms
    .map((v) => `<li>${escapeHTML(v)}</li>`)
    .join("");
  document.getElementById("additional").innerHTML = d.additional_terms
    .map((v) => `<li>${escapeHTML(v)}</li>`)
    .join("");
  document.getElementById("footerTagline").textContent = d.company.tagline;
  document.getElementById("signatory").textContent = d.footer.signatory;
  document.getElementById("designation").textContent = d.footer.designation;
}
function configureSalesContact() {
  const salesContact = document.getElementById("salesContact");
  salesContact.innerHTML = salesContacts
    .map(
      (person, index) =>
        `<option value="${index}">${escapeHTML(person.name)} : ${escapeHTML(person.phone)}</option>`,
    )
    .join("");

  const updateContact = () => {
    const person = salesContacts[Number(salesContact.value)];
    const contactText = `${person.name}  |  ${person.phone}`;
    document.getElementById("contact").textContent = contactText;
    document.getElementById("footerContact").textContent = contactText;
  };

  salesContact.addEventListener("change", updateContact);
  updateContact();
}
function configureProposal(d) {
  const panelSelection = document.getElementById("panelSelection");
  const panelCount = document.getElementById("panelCount");
  const netSystemCost = document.getElementById("netSystemCost");
  const subsidyAmount = document.getElementById("subsidyAmount");
  const quantityFields = document.getElementById("quantityFields");
  const currentPanel = d.items[0][2].match(/(Adani|APS|Waaree).*?(\d{3})\s*W/i);
  const selectedOption = currentPanel
    ? panelOptions.findIndex(
        (option) =>
          option.brand.toLowerCase() === currentPanel[1].toLowerCase() &&
          option.watts === Number(currentPanel[2]),
      )
    : 0;

  panelSelection.innerHTML = panelOptions
    .map(
      (option, index) =>
        `<option value="${index}">${escapeHTML(option.brand)} ${option.watts}</option>`,
    )
    .join("");
  panelSelection.value = String(selectedOption >= 0 ? selectedOption : 0);
  panelCount.value = Number.parseInt(d.items[0][3], 10) || 1;
  netSystemCost.value = parseCurrency(d.costs[1][1]);
  subsidyAmount.value = parseCurrency(d.costs[2][1]);
  quantityFields.innerHTML = d.items
    .slice(1)
    .map((item, index) => {
      const itemIndex = index + 1;
      return `<label class="config-field"><span>${escapeHTML(item[1])}</span><input type="text" data-item-quantity="${itemIndex}" value="${escapeHTML(item[3])}" aria-label="${escapeHTML(item[1])} quantity"></label>`;
    })
    .join("");

  const updateProposalAmounts = () => {
    const option = panelOptions[Number(panelSelection.value)];
    const count = Math.max(1, Number.parseInt(panelCount.value, 10) || 1);
    panelCount.value = count;
    d.items[0][2] = `${option.brand.toUpperCase()} (${option.watts}W), 25-year performance warranty`;
    d.items[0][3] = `${count} Panels`;
    const capacity = Number(((option.watts * count) / 1000).toFixed(2));
    d.proposal.capacity = `${capacity.toFixed(2)} kW`;
    d.costs[0][1] = d.proposal.capacity;
    const systemCost = Math.max(0, Number(netSystemCost.value) || 0);
    const subsidy = Math.max(0, Number(subsidyAmount.value) || 0);
    d.costs[1][1] = formatCurrency(systemCost);
    d.costs[2][1] = formatCurrency(subsidy);
    d.costs[3][1] = formatCurrency(Math.max(0, systemCost - subsidy));
    d.costs[4][1] = formatCurrency(systemCost);
    renderProposal(d);
  };

  panelSelection.addEventListener("change", updateProposalAmounts);
  panelCount.addEventListener("input", updateProposalAmounts);
  netSystemCost.addEventListener("input", updateProposalAmounts);
  subsidyAmount.addEventListener("input", updateProposalAmounts);
  quantityFields.addEventListener("input", (event) => {
    const field = event.target.closest("[data-item-quantity]");
    if (!field) return;
    d.items[Number(field.dataset.itemQuantity)][3] = field.value;
    renderItems(d);
  });
  updateProposalAmounts();
}
function parseCurrency(value) {
  return Number(String(value).replace(/[^\d.]/g, "")) || 0;
}
function formatCurrency(value) {
  return `₹ ${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value)}`;
}
function renderProposal(d) {
  document.getElementById("capacity").textContent = d.proposal.capacity;
  renderItems(d);
  document.getElementById("costs").innerHTML = d.costs
    .map(
      (r) =>
        `<div class="cost-row"><div class="cost-label">${escapeHTML(r[0])}</div><div class="cost-value">${escapeHTML(r[1])} ${r[2] ? `<span class="cost-note">${escapeHTML(r[2])}</span>` : ""}</div></div>`,
    )
    .join("");
}
function renderItems(d) {
  document.getElementById("items").innerHTML = d.items
    .map(
      (r) => `<tr>${r.map((v) => `<td>${escapeHTML(v)}</td>`).join("")}</tr>`,
    )
    .join("");
}
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
async function downloadProposal() {
  const btn = document.getElementById("downloadBtn");
  btn.disabled = true;
  btn.textContent = "Preparing high-quality image…";
  try {
    await document.fonts.ready;
    const node = document.getElementById("proposal");
    const canvas = await html2canvas(node, {
      scale: 3,
      backgroundColor: "#ffffff",
      useCORS: true,
      logging: false,
      windowWidth: node.scrollWidth,
    });
    const a = document.createElement("a");
    a.download = "Helios-Solutions-Solar-Proposal.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  } catch (e) {
    alert(
      "Image export failed. Please try Chrome or use the Print / Save as PDF option.",
    );
    console.error(e);
  } finally {
    btn.disabled = false;
    btn.textContent = "⬇ Download Proposal (PNG)";
  }
}
loadProposal().catch((err) => {
  console.error(err);
  alert(err.message);
});
