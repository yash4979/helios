async function loadProposal(){
  const res = await fetch('./data.json');
  if(!res.ok) throw new Error('Could not load data.json. Run this folder using a local server.');
  const d = await res.json();
  document.title = `${d.company.name} - Solar Proposal`;
  document.querySelectorAll('.company-name').forEach(node => { node.textContent = d.company.name; });
  document.querySelectorAll('.company-contact').forEach(node => { node.textContent = `${d.company.contact_name}  |  ${d.company.phone}`; });
  document.getElementById('capacity').textContent = d.proposal.capacity;
  document.getElementById('proposalTitle').textContent = d.proposal.title;
  document.getElementById('programme').textContent = d.proposal.programme;
  document.getElementById('preparedFor').value = d.proposal.prepared_for;
  document.getElementById('address').value = d.proposal.address;
  document.getElementById('items').innerHTML = d.items.map(r => `<tr>${r.map(v=>`<td>${escapeHTML(v)}</td>`).join('')}</tr>`).join('');
  document.getElementById('costs').innerHTML = d.costs.map(r => `<div class="cost-row"><div class="cost-label">${escapeHTML(r[0])}</div><div class="cost-value">${escapeHTML(r[1])} ${r[2] ? `<span class="cost-note">${escapeHTML(r[2])}</span>` : ''}</div></div>`).join('');
  document.getElementById('warranty').innerHTML = d.warranty_terms.map(v=>`<li>${escapeHTML(v)}</li>`).join('');
  document.getElementById('additional').innerHTML = d.additional_terms.map(v=>`<li>${escapeHTML(v)}</li>`).join('');
  document.querySelectorAll('.footer-company').forEach(node => { node.textContent = d.company.name; });
  document.querySelectorAll('.footer-tagline').forEach(node => { node.textContent = d.company.tagline; });
  document.querySelectorAll('.footer-contact-details').forEach(node => { node.textContent = `${d.company.contact_name}  |  ${d.company.phone}`; });
  document.querySelectorAll('.signatory').forEach(node => { node.textContent = d.footer.signatory; });
  document.querySelectorAll('.designation').forEach(node => { node.textContent = d.footer.designation; });
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
async function downloadProposalPDF(){
  const btn=document.getElementById('downloadBtn');
  const label=document.getElementById('downloadLabel');
  btn.disabled=true; label.textContent='Preparing page 1 of 2…';
  document.body.classList.add('pdf-export');
  try{
    const JsPDF = window.jspdf?.jsPDF;
    if(typeof html2canvas !== 'function' || typeof JsPDF !== 'function'){
      throw new Error('PDF export tools could not be loaded. Check your internet connection and try again.');
    }

    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const pdf=new JsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
    const pages=['proposalPageOne','proposalPageTwo'];
    const pageWidth=pdf.internal.pageSize.getWidth();
    const pageHeight=pdf.internal.pageSize.getHeight();

    for(let i=0;i<pages.length;i++){
      label.textContent=`Preparing page ${i+1} of 2…`;
      const node=document.getElementById(pages[i]);
      const canvas=await html2canvas(node,{
        scale:1.5,
        backgroundColor:'#ffffff',
        useCORS:true,
        logging:false,
        width:794,
        height:1123,
        windowWidth:794,
        windowHeight:1123
      });
      const image=canvas.toDataURL('image/png');

      if(i>0) pdf.addPage('a4','portrait');
      pdf.setFillColor(255,255,255);
      pdf.rect(0,0,pageWidth,pageHeight,'F');
      pdf.addImage(image,'PNG',0,0,pageWidth,pageHeight,undefined,'FAST');
    }

    pdf.save('Helios-Solutions-Solar-Proposal.pdf');
  }catch(e){
    alert(e instanceof Error ? e.message : 'PDF export failed. Please try again.');
    console.error(e);
  }finally{
    document.body.classList.remove('pdf-export');
    btn.disabled=false; label.textContent='Download proposal PDF';
  }
}
loadProposal().catch(err=>{console.error(err);alert(err.message);});
