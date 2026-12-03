async function loadProposal(){
  const res = await fetch('./data.json');
  if(!res.ok) throw new Error('Could not load data.json. Run this folder using a local server.');
  const d = await res.json();
  document.title = `${d.company.name} - Solar Proposal`;
  document.getElementById('companyName').textContent = d.company.name;
  document.getElementById('contact').textContent = `${d.company.contact_name}  |  ${d.company.phone}`;
  document.getElementById('capacity').textContent = d.proposal.capacity;
  document.getElementById('proposalTitle').textContent = d.proposal.title;
  document.getElementById('programme').textContent = d.proposal.programme;
  document.getElementById('preparedFor').value = d.proposal.prepared_for;
  document.getElementById('address').value = d.proposal.address;
  document.getElementById('items').innerHTML = d.items.map(r => `<tr>${r.map(v=>`<td>${escapeHTML(v)}</td>`).join('')}</tr>`).join('');
  document.getElementById('costs').innerHTML = d.costs.map(r => `<div class="cost-row"><div class="cost-label">${escapeHTML(r[0])}</div><div class="cost-value">${escapeHTML(r[1])} ${r[2] ? `<span class="cost-note">${escapeHTML(r[2])}</span>` : ''}</div></div>`).join('');
  document.getElementById('warranty').innerHTML = d.warranty_terms.map(v=>`<li>${escapeHTML(v)}</li>`).join('');
  document.getElementById('additional').innerHTML = d.additional_terms.map(v=>`<li>${escapeHTML(v)}</li>`).join('');
  document.getElementById('footerTagline').textContent = d.company.tagline;
  document.getElementById('footerContact').textContent = `${d.company.contact_name}  |  ${d.company.phone}`;
  document.getElementById('signatory').textContent = d.footer.signatory;
  document.getElementById('designation').textContent = d.footer.designation;
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
async function downloadProposal(){
  const btn=document.getElementById('downloadBtn');
  btn.disabled=true; btn.textContent='Preparing high-quality image…';
  try{
    await document.fonts.ready;
    const node=document.getElementById('proposal');
    const canvas=await html2canvas(node,{scale:3,backgroundColor:'#ffffff',useCORS:true,logging:false,windowWidth:node.scrollWidth});
    const a=document.createElement('a');
    a.download='Helios-Solutions-Solar-Proposal.png';
    a.href=canvas.toDataURL('image/png');
    a.click();
  }catch(e){
    alert('Image export failed. Please try Chrome or use the Print / Save as PDF option.');
    console.error(e);
  }finally{
    btn.disabled=false; btn.textContent='⬇ Download Proposal (PNG)';
  }
}
loadProposal().catch(err=>{console.error(err);alert(err.message);});
