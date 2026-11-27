/* ================= بيانات الصيدلية: عدّل هنا فقط ================= */
const WHATSAPP = "201063399487";      // رقم واتساب الصيدلية (بدون + أو أصفار)
const PHARMACY = "صيدلية د. محمد خضير";
// الأسعار الحقيقية (سعر الجمهور) من تقرير أصناف الصيدلية
const PRICES_ARE_REAL = true;
// الأقسام (الترتيب مهم: الرقم في كل صنف هو رقم القسم هنا)
const CATEGORIES = ["أقراص وكبسولات", "شراب ومعلقات وقطرات", "الجلدية: كريمات ومراهم وجل", "حقن وأمبولات وفيالات", "العناية بالبشرة والجسم", "العناية بالشعر", "فيتامينات ومكملات غذائية", "بخاخات وقطرات الأنف", "حفاضات وألبان ومستلزمات الأطفال", "أعشاب وزيوت طبيعية", "المضادات الحيوية ومضادات العدوى", "مسكنات وخافضات حرارة", "محاليل ومطهرات", "مستلزمات نسائية وصحة الأم", "سرنجات ومستلزمات طبية", "قطرات العين والأذن", "أدوية البرد والحساسية والكحة", "لبوس وتحاميل", "أدوية السكر والأنسولين", "أدوية المعدة والقولون والهضم", "أدوية الضغط والقلب", "العناية بالفم والأسنان", "الأعصاب والنفسية والنوم", "البروستاتا والمسالك والهرمونات", "اختبارات وأجهزة القياس", "العظام والمفاصل والعضلات", "أدوية وأصناف أخرى"];
const CAT_ICON = ["💊", "🧴", "🧴", "💉", "🧼", "💇", "🍊", "💨", "👶", "🌿", "🦠", "💊", "🧪", "🤰", "🩹", "👁️", "🤧", "💊", "🩸", "🍽️", "❤️", "🦷", "🧠", "🧬", "🩺", "🦴", "📦"];
// الأصناف: [الاسم, رقم القسم, السعر بالجنيه أو null = السعر عند الاستفسار]
// لتعديل سعر أو اسم صنف: غيّره في السطر الخاص به. لا توجد أي بيانات تكلفة أو كميات هنا.
/* ================= نهاية البيانات ================= */

const $=id=>document.getElementById(id);
let cat="الكل",cart={};
try{cart=JSON.parse(localStorage.getItem("cart7")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("cart7",JSON.stringify(cart))}catch(e){}};
const nf=n=>n.toLocaleString("ar-EG",{maximumFractionDigits:2});
$("pn").textContent="الأسعار هي سعر الجمهور وقابلة للتغيير، والتوفر والسعر النهائي بيتأكدوا معاك على واتساب. الصور لسه مش متاحة، والأيقونة بتمثل القسم.";
function priceHTML(p){if(p.price==null)return '<div class="price">السعر عند الاستفسار</div>';return '<div class="price">'+nf(p.price)+' ج.م'+(PRICES_ARE_REAL?'':'<small>سعر تقريبي (مثال)</small>')+'</div>'}
const ALL="الكل";
const PRODUCTS=(typeof DATA!=="undefined"?DATA:[]).map(d=>({name:d[0],cat:CATEGORIES[d[1]],ci:d[1],price:d[2],icon:CAT_ICON[d[1]]}));
const nz=s=>s.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u0652]/g,"").toLowerCase();
PRODUCTS.forEach(p=>p.k=nz(p.name));
const PAGE=48;let shown=PAGE;
function render(reset){
 if(reset!==false)shown=PAGE;
 if(!$("chips").children.length){$("chips").innerHTML=[ALL].concat(CATEGORIES).map(c=>'<button class="chip" data-c="'+c+'">'+c+'</button>').join("");
  $("chips").onclick=e=>{const b=e.target.closest(".chip");if(b){cat=b.dataset.c;render()}}}
 document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("on",b.dataset.c===cat));
 const qs=nz($("q").value.trim()).split(/\s+/).filter(Boolean);
 const list=[];
 for(let i=0;i<PRODUCTS.length;i++){const p=PRODUCTS[i];if(cat!==ALL&&p.cat!==cat)continue;let ok=true;for(const t of qs)if(p.k.indexOf(t)<0){ok=false;break}if(ok)list.push(i)}
 $("pc").textContent=nf(list.length)+" منتج";
 const part=list.slice(0,shown);
 $("grid").innerHTML=part.length?part.map(i=>{const p=PRODUCTS[i];return '<div class="pcard"><div class="ic">'+p.icon+'</div><span class="cat">'+p.cat+'</span><h3>'+esc(p.name)+'</h3>'+priceHTML(p)+(cart[i]?'<div class="qty"><button onclick="chg('+i+',1)">+</button><b>'+nf(cart[i])+'</b><button onclick="chg('+i+',-1)">−</button></div>':'<button class="add" onclick="chg('+i+',1)">أضف للسلة</button>')+'</div>'}).join("")+(list.length>shown?'<button class="more" onclick="shown+=PAGE;render(false)">عرض المزيد ('+nf(list.length-shown)+' منتج)</button>':''):'<div class="empty">مفيش منتج بالاسم ده. اسأل الصيدلي من زر الاستفسار.</div>';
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
function wa(msg){window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(msg),"_blank")}
function sendOrder(){
 const nm=$("nm").value.trim(),ad=$("ad").value.trim(),ph=$("ph").value.trim();
 if(!nm||!ad||!ph){alert("من فضلك اكتب الاسم والعنوان ورقم الموبايل");return}
 let m="طلب جديد من موقع "+PHARMACY+"\n\n";
 for(const i in cart){const p=PRODUCTS[i];m+="• "+p.name+" × "+cart[i]+(p.price!=null?" ("+p.price*cart[i]+" ج.م"+(PRICES_ARE_REAL?"":" تقريبي")+")":"")+"\n"}
 const r=total();m+="\n"+(PRICES_ARE_REAL?"الإجمالي: ":"الإجمالي التقريبي: ")+r.t+" ج.م"+(r.unk?" + منتجات بسعر عند الاستفسار":"")+"\nبرجاء تأكيد الأسعار والتوفر.\n\nالاسم: "+nm+"\nالعنوان: "+ad+"\nالموبايل: "+ph;
 wa(m);
}
function sendInq(){
 const n=$("in").value.trim(),p=$("ip").value.trim(),q=$("im").value.trim();
 if(!q){alert("اكتب سؤالك أولاً");return}
 wa("استفسار من موقع "+PHARMACY+"\n\n"+q+(n?"\nالاسم: "+n:"")+(p?"\nالموبايل: "+p:""));
}
$("q").oninput=render;render();if(!PRODUCTS.length)$("grid").innerHTML='<div class="empty">تعذر تحميل المنتجات. حدّث الصفحة أو اتصل بالصيدلية.</div>';
