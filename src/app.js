(function(){var G=window.GstLogic,$=function(id){return document.getElementById(id)};
var mode="exclusive",supply="intra",last=null;
$("slabs").innerHTML=G.SLABS.map(function(s){return '<button type="button" data-slab="'+s+'">'+s+'%</button>'}).join("");
function seg(id,set){document.querySelectorAll("#"+id+" button").forEach(function(b){b.onclick=function(){
 document.querySelectorAll("#"+id+" button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");set(b.dataset.v);update()}})}
seg("mode",function(v){mode=v});seg("supply",function(v){supply=v});
document.querySelectorAll("[data-slab]").forEach(function(b){b.onclick=function(){$("rate").value=b.dataset.slab;update()}});
function row(k,v){return "<tr><td>"+k+"</td><td>"+v+"</td></tr>"}
function update(){try{var r=G.calculate({amount:$("amount").value,rate:$("rate").value,mode:mode,supply:supply});last=r;
 document.querySelectorAll("[data-slab]").forEach(function(b){b.classList.toggle("on",Number(b.dataset.slab)===r.rate)});
 var rows=row("Base amount",G.formatINR(r.base))+row("GST ("+r.rate+"%)",G.formatINR(r.gst));
 rows+=r.supply==="inter"?row("IGST ("+r.rate+"%)",G.formatINR(r.igst))
   :row("CGST ("+(r.rate/2)+"%)",G.formatINR(r.cgst))+row("SGST ("+(r.rate/2)+"%)",G.formatINR(r.sgst));
 $("out").innerHTML="<table>"+rows+"</table><p class='muted'>Total payable</p><div class='total'>"+G.formatINR(r.total)+"</div>";
 $("status").textContent="";}catch(e){$("out").innerHTML='<p class="muted">'+e.message+"</p>";last=null}}
["amount","rate"].forEach(function(id){$(id).addEventListener("input",update)});
$("copy").onclick=function(){if(!last)return;navigator.clipboard.writeText(G.summaryText(last)).then(
 function(){$("status").textContent="Summary copied — paste it into WhatsApp or your invoice notes."},
 function(){$("status").textContent="Copy failed in this browser."})};
update();})();
