/* ================= بيانات الصيدلية: عدّل هنا فقط ================= */
const WHATSAPP = "201063399487";      // رقم واتساب الصيدلية (بدون + أو أصفار)
const PHARMACY = "صيدلية د. محمد خضير";
// الأسعار الحقيقية (سعر الجمهور) من تقرير أصناف الصيدلية
const PRICES_ARE_REAL = true;
// الأقسام (الترتيب مهم: الرقم في كل صنف هو رقم القسم هنا)
const CATEGORIES = ["أقراص وكبسولات", "شراب ومعلقات وقطرات", "الجلدية: كريمات ومراهم وجل", "حقن وأمبولات وفيالات", "العناية بالبشرة والجسم", "العناية بالشعر", "فيتامينات ومكملات غذائية", "بخاخات وقطرات الأنف", "حفاضات وألبان ومستلزمات الأطفال", "أعشاب وزيوت طبيعية", "المضادات الحيوية ومضادات العدوى", "مسكنات وخافضات حرارة", "محاليل ومطهرات", "مستلزمات نسائية وصحة الأم", "سرنجات ومستلزمات طبية", "قطرات العين والأذن", "أدوية البرد والحساسية والكحة", "لبوس وتحاميل", "أدوية السكر والأنسولين", "أدوية المعدة والقولون والهضم", "أدوية الضغط والقلب", "العناية بالفم والأسنان", "الأعصاب والنفسية والنوم", "البروستاتا والمسالك والهرمونات", "اختبارات وأجهزة القياس", "العظام والمفاصل والعضلات", "أدوية وأصناف أخرى"];
const GLY={"pill": "<g transform=\"rotate(45 12 12)\"><rect x=\"8\" y=\"3\" width=\"8\" height=\"18\" rx=\"4\"/><path d=\"M8 12h8\"/></g>", "bottle": "<path d=\"M9 3h6v3H9zM8 6h8v14a1 1 0 01-1 1H9a1 1 0 01-1-1zM8 12h8\"/>", "tube": "<path d=\"M6 3h12v3H6zM7 6l1.5 15h7L17 6M10 11h4\"/>", "syringe": "<path d=\"M14 4l6 6M12 6l6 6-7 7-6-6zM4 20l3.5-3.5M9 9l5 5\"/>", "drop": "<path d=\"M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z\"/>", "leaf": "<path d=\"M5 19C5 9 11 5 20 4c0 9-4 15-13 15M5 19l8-8\"/>", "heart": "<path d=\"M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z\"/>", "shield": "<path d=\"M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM12 9v6M9 12h6\"/>", "bandage": "<rect x=\"2\" y=\"9\" width=\"20\" height=\"6\" rx=\"3\" transform=\"rotate(-40 12 12)\"/><path d=\"M10.5 10.5h.01M13.5 13.5h.01\"/>", "eye": "<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "box": "<path d=\"M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10\"/>", "face": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 14c1 2 7 2 8 0M9 9.5h.01M15 9.5h.01\"/>"};
const CAT_ICON = ["pill", "bottle", "tube", "syringe", "drop", "tube", "pill", "bottle", "face", "leaf", "shield", "pill", "bottle", "heart", "syringe", "eye", "shield", "pill", "drop", "pill", "heart", "face", "heart", "shield", "bandage", "bandage", "box"].map(k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+GLY[k]+'</svg>');
// الأصناف: [الاسم, رقم القسم, السعر بالجنيه أو null = السعر عند الاستفسار]
// لتعديل سعر أو اسم صنف: غيّره في السطر الخاص به. لا توجد أي بيانات تكلفة أو كميات هنا.
/* ================= نهاية البيانات ================= */

const $=id=>document.getElementById(id);
const EMO=["💊","🧴","🧪","💉","🧼","💇","🍊","👃","👶","🌿","🦠","🌡️","🧫","🤰","🩹","👁️","🤧","🕯️","🩸","🍽️","❤️","🦷","🧠","🚻","📟","🦴","📦"];
let cat="الكل",cart={},full=false;
try{cart=JSON.parse(localStorage.getItem("cart7")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("cart7",JSON.stringify(cart))}catch(e){}};
const nf=n=>n.toLocaleString("ar-EG",{maximumFractionDigits:2});
$("pn").textContent="الأسعار هي سعر الجمهور وقابلة للتغيير، والتوفر والسعر النهائي بيتأكدوا معاك على واتساب. الصور متاحة لبعض الأصناف بس، والباقي الأيقونة بتمثل القسم.";
function priceHTML(p){if(p.price==null)return '<div class="price">السعر عند الاستفسار</div>';return '<div class="price">'+nf(p.price)+' ج.م'+(PRICES_ARE_REAL?'':'<small>سعر تقريبي (مثال)</small>')+'</div>'}
const ALL="الكل";
const PRODUCTS=(typeof DATA!=="undefined"?DATA:[]).map(d=>({name:d[0],cat:CATEGORIES[d[1]],ci:d[1],price:d[2],icon:CAT_ICON[d[1]]}));
const nz=s=>s.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u0652]/g,"").toLowerCase();
PRODUCTS.forEach(p=>p.k=nz(p.name));
const PAGE=48;let shown=PAGE;
function render(reset){
 if(reset!==false)shown=PAGE;
 if(!$("chips").children.length){$("chips").innerHTML=[ALL].concat(CATEGORIES).map((c,k)=>'<button class="chip" data-c="'+c+'"><i>'+(k?EMO[k-1]:"🏠")+'</i>'+c+'</button>').join("");
  $("chips").onclick=e=>{const b=e.target.closest(".chip");if(b){cat=b.dataset.c;full=false;$("q").value="";hideSg();$("cq").value="";render();window.scrollTo(0,0)}}}
 document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("on",b.dataset.c===cat));
 const inCat=cat!==ALL;$("cv").hidden=!inCat;if(inCat)$("cvt").textContent=EMO[CATEGORIES.indexOf(cat)]+" "+cat;
 document.body.classList.toggle("act",inCat||full);
 const qs=nz(inCat?$("cq").value.trim():(full?$("q").value.trim():"")).split(/\s+/).filter(Boolean);
 const list=[];
 for(let i=0;i<PRODUCTS.length;i++){const p=PRODUCTS[i];if(cat!==ALL&&p.cat!==cat)continue;let ok=true;for(const t of qs)if(p.k.indexOf(t)<0){ok=false;break}if(ok)list.push(i)}
 $("pc").textContent=nf(list.length)+" منتج";
 const part=list.slice(0,shown);
 $("grid").innerHTML=part.length?part.map(i=>{const p=PRODUCTS[i];return '<div class="pcard"><div class="ic">'+(window.IMG&&IMG[i]?'<img src="'+IMG[i]+'" alt="'+esc(p.name)+'" loading="lazy">':p.icon)+'</div><span class="cat">'+p.cat+'</span><h3>'+esc(p.name)+'</h3>'+priceHTML(p)+(cart[i]?'<div class="qty"><button onclick="chg('+i+',1)">+</button><b>'+nf(cart[i])+'</b><button onclick="chg('+i+',-1)">−</button></div>':'<button class="add" onclick="chg('+i+',1)">أضف للسلة</button>')+'</div>'}).join("")+(list.length>shown?'<button class="more" onclick="shown+=PAGE;render(false)">عرض المزيد ('+nf(list.length-shown)+' منتج)</button>':''):'<div class="empty">مفيش منتج بالاسم ده. اسأل الصيدلي من زر الاستفسار.</div>';
 const n=Object.values(cart).reduce((a,b)=>a+b,0);$("cnt1").textContent=$("cnt2").textContent=nf(n);
}
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function chg(i,d){cart[i]=(cart[i]||0)+d;if(cart[i]<=0)delete cart[i];save();render();if($("ovc").classList.contains("show"))drawCart()}
function total(){let t=0,unk=false;for(const i in cart){const p=PRODUCTS[i];if(p.price==null)unk=true;else t+=p.price*cart[i]}return{t,unk}}
function drawCart(){
 const ks=Object.keys(cart);
 $("cl").innerHTML=ks.length?ks.map(i=>'<div class="row"><span class="n">'+PRODUCTS[i].name+'</span><div class="qty"><button onclick="chg('+i+',1)">+</button><b>'+nf(cart[i])+'</b><button onclick="chg('+i+',-1)">−</button></div></div>').join(""):'<div class="empty">السلة فاضية</div>';
 $("cf").style.display=ks.length?"block":"none";
 const r=total();$("tl").textContent=PRICES_ARE_REAL?"الإجمالي":"الإجمالي التقريبي (أمثلة)";$("tv").textContent=nf(r.t)+" ج.م"+(r.unk?" + بعض الأسعار عند الاستفسار":"");
}
function openCart(){drawCart();$("ovc").classList.add("show")}
function openInq(){$("ovi").classList.add("show")}
function closeAll(){$("ovc").classList.remove("show");$("ovi").classList.remove("show")}
const PM={cod:["الدفع عند الاستلام",""],insta:["إنستاباي (InstaPay)","01021816464"],wallet:["محفظة إلكترونية","01030143906"]};
const pmv=()=>{const r=document.querySelector('input[name=pm]:checked');return r?r.value:"cod"};
function pmUpd(){const v=pmv();document.querySelectorAll(".po").forEach(l=>l.classList.toggle("on",l.querySelector("input").checked));const b=$("pmi");if(v==="cod"){b.style.display="none";return}b.style.display="block";b.innerHTML='حوّل المبلغ على الرقم <span class="nn">'+PM[v][1].replace(/(\d{3})(\d{4})(\d{4})/,"$1 $2 $3")+'</span> <button class="cp" type="button" onclick="cpy(\''+PM[v][1]+'\',this)">نسخ</button><br>وابعت صورة التحويل على واتساب مع الطلب.'}
document.querySelectorAll('input[name=pm]').forEach(r=>r.onchange=pmUpd);
function cpy(t,b){const d=()=>{const o=b.textContent;b.textContent="تم النسخ ✓";setTimeout(()=>b.textContent=o,1500)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(d,d);else d()}
$("wafab").href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent("مرحبا، عندي استفسار من موقع "+PHARMACY);
function wa(msg){window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(msg),"_blank")}
function sendOrder(){
 const nm=$("nm").value.trim(),ad=$("ad").value.trim(),ph=$("ph").value.trim();
 if(!nm||!ad||!ph){alert("من فضلك اكتب الاسم والعنوان ورقم الموبايل");return}
 let m="طلب جديد من موقع "+PHARMACY+"\n\n";
 for(const i in cart){const p=PRODUCTS[i];m+="• "+p.name+" × "+cart[i]+(p.price!=null?" ("+p.price*cart[i]+" ج.م"+(PRICES_ARE_REAL?"":" تقريبي")+")":"")+"\n"}
 const r=total();m+="\n"+(PRICES_ARE_REAL?"الإجمالي: ":"الإجمالي التقريبي: ")+r.t+" ج.م"+(r.unk?" + منتجات بسعر عند الاستفسار":"")+"\nطريقة الدفع: "+PM[pmv()][0]+(pmv()!=="cod"?" ("+PM[pmv()][1]+") - هبعت صورة التحويل":"")+"\nبرجاء تأكيد الأسعار والتوفر.\n\nالاسم: "+nm+"\nالعنوان: "+ad+"\nالموبايل: "+ph;
 wa(m);
}
function sendInq(){
 const n=$("in").value.trim(),p=$("ip").value.trim(),q=$("im").value.trim();
 if(!q){alert("اكتب سؤالك أولاً");return}
 wa("استفسار من موقع "+PHARMACY+"\n\n"+q+(n?"\nالاسم: "+n:"")+(p?"\nالموبايل: "+p:""));
}
function hideSg(){$("sg").classList.remove("show");$("qx").hidden=$("q").value===""}
function suggest(){
 const v=$("q").value.trim();$("qx").hidden=v==="";
 if(!v){$("sg").classList.remove("show");return}
 const qs=nz(v).split(/\s+/).filter(Boolean),hit=[];let tot=0;
 for(let i=0;i<PRODUCTS.length;i++){const p=PRODUCTS[i];let ok=true;for(const t of qs)if(p.k.indexOf(t)<0){ok=false;break}if(ok){tot++;if(hit.length<10)hit.push(i)}}
 const r=$("q").closest(".search").getBoundingClientRect(),s=$("sg");
 s.style.top=(r.bottom+window.scrollY+4)+"px";s.style.left=(r.left+window.scrollX)+"px";s.style.width=r.width+"px";
 s.innerHTML=hit.length?hit.map(i=>{const p=PRODUCTS[i];return '<div class="sr" data-i="'+i+'"><div class="th">'+(window.IMG&&IMG[i]?'<img src="'+IMG[i]+'" alt="">':p.icon)+'</div><div class="nm">'+esc(p.name)+'</div><div class="pr">'+(p.price==null?'عند الاستفسار':nf(p.price)+' ج.م')+(cart[i]?'<em>في السلة ×'+nf(cart[i])+'</em>':'')+'</div></div>'}).join("")+(tot>hit.length?'<div class="sr all" data-all="1">عرض كل النتائج ('+nf(tot)+')</div>':''):'<div class="sr all">مفيش منتج بالاسم ده. اسأل الصيدلي من زر الاستفسار.</div>';
 s.classList.add("show");
}
$("q").oninput=()=>{cat=ALL;full=false;$("cq").value="";render();suggest()};
$("q").onfocus=()=>{if($("q").value.trim())suggest()};
$("q").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();showAll()}};
function showAll(){if(!$("q").value.trim())return;full=true;$("sg").classList.remove("show");$("q").blur();render();window.scrollTo(0,0)}
$("qx").onclick=()=>{$("q").value="";full=false;$("sg").classList.remove("show");$("qx").hidden=true;render();$("q").focus()};
$("sg").onclick=e=>{const r=e.target.closest(".sr");if(!r)return;if(r.dataset.all){showAll();return}if(r.dataset.i!==undefined){chg(+r.dataset.i,1);suggest()}};
document.addEventListener("click",e=>{if(!e.target.closest("#sg")&&!e.target.closest(".search"))$("sg").classList.remove("show")});
$("cq").oninput=render;$("cvb").onclick=()=>{cat=ALL;full=false;$("cq").value="";render()};render();if(!PRODUCTS.length)$("grid").innerHTML='<div class="empty">تعذر تحميل المنتجات. حدّث الصفحة أو اتصل بالصيدلية.</div>';
