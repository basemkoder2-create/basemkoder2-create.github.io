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

/* ===== برنامج الوزن (تخسيس / زيادة وزن): بدون تخزين، الرسالة تتبعت واتساب فقط ===== */
const WZ={goal:"",step:0,d:{}};
const WN=7;
const CH=["سكر","ضغط","غدة درقية","قلب","كلى","كبد","كوليسترول ودهون","قولون","أنيميا","لا يوجد"];
const WSEC=(id,arr)=>'<div class="wc" id="'+id+'">'+arr.map(v=>'<label><input type="checkbox" value="'+v+'">'+v+'</label>').join("")+'</div>';
const WRAD=(id,arr)=>'<div class="wc" id="'+id+'">'+arr.map(v=>'<label><input type="radio" name="'+id+'" value="'+v+'">'+v+'</label>').join("")+'</div>';
const wv=id=>{const e=$(id);return e?e.value.trim():""};
const wchk=id=>[...document.querySelectorAll("#"+id+" input:checked")].map(i=>i.value);
function wsave(){const g=(k,v)=>{if(v!==undefined)WZ.d[k]=v};
 const s=WZ.step;
 if(s===1){["wn","wa","wh","ww","wt"].forEach(k=>g(k,wv(k)));g("wsx",wchk("wsx")[0]||"")}
 if(s===2){g("chr",wchk("wch"));["wch2","wal","wmed","wsur"].forEach(k=>g(k,wv(k)));g("preg",wchk("wpg")[0]||"");g("doc",wchk("wdoc")[0]||"")}
 if(s===3){g("act",wchk("wact")[0]||"");["wml","wdis","wprev","wsup"].forEach(k=>g(k,wv(k)));g("chg3",wchk("wc3")[0]||"")}
 if(s===7){["wal","wmed","wdis"].forEach(k=>g(k,wv(k)));g("preg",wchk("wpg")[0]||"");g("act",wchk("wact")[0]||"")}
 if(s===4){g("tf",wchk("wtf")[0]||"")}
 if(s===5){g("wvd",wv("wvd"));g("wvt",wchk("wvt")[0]||"");g("wtm",wv("wtm"))}}
function wrestore(){const d=WZ.d;
 for(const k of ["wn","wa","wh","ww","wt","wch2","wal","wmed","wsur","wml","wdis","wprev","wsup","wtm","wvd"])if($(k)&&d[k])$(k).value=d[k];
 const pick=(id,v)=>{(Array.isArray(v)?v:[v]).forEach(x=>{const i=document.querySelector('#'+id+' input[value="'+x+'"]');if(i)i.checked=true})};
 pick("wsx",d.wsx||[]);pick("wch",d.chr||[]);pick("wpg",d.preg||[]);pick("wdoc",d.doc||[]);pick("wact",d.act||[]);pick("wc3",d.chg3||[]);pick("wtf",d.tf||[]);pick("wvt",d.wvt||[]);
 document.querySelectorAll("#wzb .wc label").forEach(l=>l.classList.toggle("on",l.querySelector("input").checked));bmi()}
function bmi(){const h=+wv("wh"),w=+wv("ww"),t=+wv("wt"),b=$("bmi");if(!b)return;
 if(h>80&&w>10){const m=h/100,x=w/(m*m);let c=x<18.5?"نحافة":x<25?"وزن طبيعي":x<30?"زيادة وزن":"سمنة";let s="مؤشر كتلة الجسم الحالي: <b>"+x.toFixed(1)+"</b> ("+c+")";if(t>10)s+="<br>مؤشر الوزن المستهدف: <b>"+(t/(m*m)).toFixed(1)+"</b>";b.innerHTML=s;b.style.display="block"}else b.style.display="none"}
function bmiTxt(){const d=WZ.d,h=+d.wh,w=+d.ww,t=+d.wt;if(!(h>80&&w>10))return "";const m=h/100;let s=(w/(m*m)).toFixed(1);return t>10?s+" (الحالي) / "+(t/(m*m)).toFixed(1)+" (المستهدف)":s}

function planOf(){if(WZ.goal==="cond")return condPlan();const P=weightPlan(),cs=WZ.conds||[];if(!cs.length)return P;
 const C=condPlan(true);if(cs.indexOf("kid")>=0){C.notes.unshift("اخترت هدف وزن مع حالة كلى: مش هنعرض خطة، والدكتور هيحدد كل حاجة في الزيارة.");return C}
 P.title=P.title+" + نظام حسب الحالة";P.sum=P.sum+" | "+C.sum;P.notes=P.notes.concat(C.notes);P.meals=P.meals.concat(C.meals);C.tips.forEach(t=>{if(P.tips.indexOf(t)<0)P.tips.push(t)});P.conds=true;return P}
function weightPlan(){const d=WZ.d,w=+d.ww,t=+d.wt,fem=d.wsx==="أنثى",dia=(d.chr||[]).indexOf("سكر")>=0||(WZ.conds||[]).indexOf("dia")>=0;
 const sweet=s=>/عسل|تمر|حلاوة|مفتتة|بلح/.test(s);const fl=arr=>dia?arr.filter(x=>!sweet(x)):arr;
 const P={dia,notes:[],meals:[],tips:[]};
 if(WZ.goal==="lose"){const diff=Math.max(0,w-t),wk=Math.max(1,Math.round(diff/0.75));const pr=diff>15?100:diff>7?120:150;
  P.title="خطة تخسيس";P.sum="المطلوب نزوله "+diff.toFixed(1)+" كجم، تقريبًا "+wk+" أسبوع بمعدل آمن حوالي نص لـ١ كجم في الأسبوع، والبروتين "+pr+" جم للوجبة";
  P.notes.push("المطلوب نزوله: "+diff.toFixed(1)+" كجم، وده تقريبًا "+wk+" أسبوع بمعدل آمن حوالي ٠٫٥ لـ ١ كجم في الأسبوع.");
  P.meals=[{t:"🌅 الفطار (٧ - ١٠ صباحًا)",o:["كوب قهوة خضراء أو شاي أخضر","بيضة مسلوقة + خضار (خيار أو طماطم)","١٠٠ جم جبنة قليلة الدسم + طماطم + زيت زيتون","علبتين زبادي سادة قليل الدسم"],all:true},
   {t:"☀️ الغدا (٢ - ٦ عصرًا)",pre:"ملعقة خل التفاح في كوب مية قبل الأكل. اختار واحدة:",o:[pr+" جم لحمة مشوية أو مسلوقة + سلطة خضراء","٥ أصابع كفتة ("+pr+" جم) + سلطة","نص كيلو سمك مشوي + سلطة","صدر فراخ مسلوق أو مشوي من غير جلد + ٦ حبات كوسة أو فلفل محشي","علبة تونة من غير زيت + خل وليمون وطماطم وزيت زيتون","٣ شرايح كبدة مشوية + سلطة","باذنجان مشوي"]},
   {t:"🌙 العشا",o:["كوب زنجبيل بالليمون","فاكهتين (من غير مانجو وعنب وتين وبلح وموز)","زبادي قليل الدسم بالليمون"],all:true}];
  P.tips=["المشي ٥ ساعات في الأسبوع","اشرب "+(fem?"٨":"١٠")+" أكواب مية يوميًا","سكر لا يزيد عن معلقتين صغيرتين في اليوم، والأفضل بديل سكر"];
 }else{const gain=Math.max(0,t-w),f=gain>10?1.25:gain>5?1.1:1,r5=Math.round(5*f),ch=Math.round(200*f/10)*10,mt=Math.round(100*f/10)*10,wk=Math.max(1,Math.round(gain/0.35));
  P.title="خطة زيادة وزن";P.sum="المطلوب زيادته "+gain.toFixed(1)+" كجم، تقريبًا "+wk+" أسبوع، والفراخ "+ch+" جم والرز "+r5+" معالق";
  P.notes.push("المطلوب زيادته: "+gain.toFixed(1)+" كجم، وده تقريبًا "+wk+" أسبوع بمعدل آمن حوالي ٠٫٢٥ لـ ٠٫٥ كجم في الأسبوع.");
  if(!fem)P.notes.push("الجدول الأصلي متجهز للسيدات، والدكتور هيظبط الكميات للرجال في الزيارة.");
  P.meals=[{t:"🌅 الفطار (٧ - ١٠ صباحًا)",pre:"اختار واحدة:",o:fl(["بيضتين + جبنة + توست أسمر + أفوكادو","نص كوب شوفان بلبن كامل الدسم + موزة + عسل","جبنة بيضاء + ٣ معالق زبدة فول سوداني + عيش بلدي","لبن رايب كامل الدسم + ٣ تمرات + مكسرات"]),opt:"سناك اختياري: عصير طبيعي + مكسرات، أو لبن رايب بموز "+(dia?"":"وعسل")},
   {t:"☀️ الغدا (١ - ٦ عصرًا)",pre:"اختار واحدة:",o:[ch+" جم فراخ + سلطة + "+r5+" معالق رز أو ربع رغيف",mt+" جم لحمة أو كفتة + سلطة + رز","ربع كيلو سمك + رز","بيضتين + جبنة + نص رغيف","كبدة + سلطة","تونة من غير زيت"]},
   {t:"🍎 سناك (٤ - ٥ عصرًا)",pre:"اختار واحدة:",o:fl(["زبادي + عسل + سمسم","ساندوتش جبنة + طحينة","فاكهة + زبدة فول سوداني أو حلاوة طحينية أو مفتتة"])},
   {t:"🌙 العشا (٧ - ٨:٣٠ مساءً)",pre:"اختار واحدة:",o:fl(["لبن رايب كامل الدسم + موزة + عسل","أومليت بيضتين + جبنة + خضار + نص رغيف","تونة + زيت زيتون + نص رغيف + سلطة","شوربة عدس + جبنة + خضار + نص رغيف"]),opt:"قبل النوم (اختياري"+(gain>10?"، ويُفضّل":"")+"): لبن دافي"+(dia?"":" بعسل")+" أو زبدة فول سوداني"}];
  P.tips=["٥ - ٦ وجبات في اليوم","٢٫٥ - ٣ لتر مية","نوم ٧ - ٨ ساعات","تمارين مقاومة","ابعد عن الأكل المصنّع والمشروبات الغازية"];}
 if(dia)P.notes.push("لأنك اخترت السكر، شلنا العسل والتمر والحلويات من الخيارات، والدكتور هيحدد الأنسب لحالتك.");
 if((d.chr||[]).some(x=>x!=="لا يوجد")||(WZ.conds||[]).length||d.preg&&d.preg!=="لا")P.notes.push("عندك حالة صحية أو حمل/رضاعة: لازم الدكتور يراجع الخطة قبل ما تبدأ.");
 return P}
function planHTML(){const P=planOf();let h='<div class="pl"><h3>'+P.title+' مقترحة ليك</h3>'+P.notes.map(n=>'<p class="pn2">'+n+'</p>').join("");
 P.meals.forEach(m=>{h+='<div class="pm2"><b>'+m.t+'</b>'+(m.pre?'<small>'+m.pre+'</small>':'')+'<ul>'+m.o.map(x=>'<li>'+x+'</li>').join("")+'</ul>'+(m.opt?'<small>'+m.opt+'</small>':'')+'</div>'});
 h+='<div class="pm2"><b>💡 نصايح</b><ul>'+P.tips.map(x=>'<li>'+x+'</li>').join("")+'</ul></div><p class="pn2">⚠️ الخطة عامة وهي مش علاج، ومفيهاش أي أدوية أو مكملات. الدكتور هو اللي يثبّتها معاك في الزيارة.</p></div>';return h}
/* ===== أنظمة غذائية حسب الحالة (معلومات عامة، مش علاج، من غير أدوية) ===== */
const CONDS=[
{id:"dia",n:"السكر",e:"🩸",intro:"الهدف: وجبات منتظمة وكربوهيدرات معتدلة موزعة على اليوم، وطبق فيه نص خضار.",
 eat:["خضار كتير بدون نشا: سلطة، خيار، جرجير، كوسة، فاصوليا، بامية","بروتين خفيف: فراخ من غير جلد، سمك، بيض، جبنة قريش","فول وعدس وحمص بكمية معتدلة","عيش بلدي أسمر أو شوفان أو رز بني بحصة صغيرة","زيت زيتون ومكسرات بكمية صغيرة"],
 limit:["السكر والعسل والتمر والحلويات والعصائر والمشروبات الغازية","الرز والمكرونة والعيش الأبيض بكميات كبيرة (حصة معتدلة بس)","المقليات والسمنة"],
 day:["الفطار: فول بزيت الزيتون + سلطة + نص رغيف بلدي أسمر، أو بيضتين + جبنة قريش + خيار","الغدا: فراخ مشوية + سلطة + خضار مطبوخ + ٣ معالق رز","سناك: تفاحة صغيرة أو جوافة، أو حفنة مكسرات","العشا: زبادي سادة + خيار، أو تونة من غير زيت + سلطة"],
 tips:["مواعيد ثابتة للوجبات وماتسيبش وجبة","اشرب مية بدل العصير","مشي خفيف بعد الأكل","ماتغيّرش أي علاج بنفسك، الدكتور هو اللي يقرر"],w:1},
{id:"bp",n:"الضغط المرتفع",e:"❤️",intro:"الهدف: أكل قليل الملح وغني بالخضار والفاكهة (على طريقة DASH).",
 eat:["خضار وفاكهة كتير كل يوم","عيش بلدي أسمر وشوفان وحبوب كاملة","لبن وزبادي قليل الدسم","فراخ من غير جلد وسمك وعدس وفول","مكسرات بدون ملح بكمية صغيرة","ليمون وثوم وخل وأعشاب بدل الملح في الطعم"],
 limit:["الملح الزيادة: الأفضل أقل من ملعقة صغيرة في اليوم من كل المصادر","المخلل والزيتون المملح والجبنة الرومي والمملحة والفسيخ والرنجة","الشوربة الجاهزة والمكعبات والشيبسي والأكل المعلب","الكافيين الكتير"],
 day:["الفطار: فول بدون ملح زيادة + طماطم وخيار + نص رغيف أسمر","الغدا: سمك أو فراخ مشوية + سلطة + خضار + رز بحصة صغيرة","سناك: فاكهة وزبادي قليل الدسم","العشا: شوفان بلبن قليل الدسم، أو سلطة + جبنة قريش"],
 tips:["شيل الملحاية من على السفرة وذوّق الأكل قبل ما تملّحه","قِس ضغطك بانتظام","مشي منتظم","ماتوقفش أي علاج بنفسك"],w:1},
{id:"chol",n:"الكوليسترول والدهون",e:"🫀",intro:"الهدف: تقليل الدهون المشبعة وزيادة الألياف.",
 eat:["شوفان وعدس وفول وحمص وبقوليات","سمك (سردين، ماكريل) مرتين في الأسبوع","خضار وفاكهة كتير","زيت زيتون ومكسرات بكمية صغيرة","فراخ من غير جلد"],
 limit:["السمنة البلدي والسمن والزبدة والقشطة","المقليات واللحوم الدسمة والمحشي الدسم","الكبدة والكلاوي والممبار والمخ","الفطير والبسكويت والحلويات والمعجنات"],
 day:["الفطار: شوفان بلبن قليل الدسم + تفاحة، أو فول + سلطة + نص رغيف أسمر","الغدا: سمك مشوي أو فراخ مسلوقة + سلطة + خضار + حصة رز صغيرة","سناك: حفنة مكسرات أو فاكهة","العشا: عدس أو شوربة خضار + زبادي"],
 tips:["اشوي أو اسلق بدل ما تقلي","مشي ٣٠ دقيقة في اليوم","تحليل الدهون بعد فترة مع الدكتور"],w:1},
{id:"gout",n:"النقرس وحمض اليوريك",e:"🦶",intro:"الهدف: تقليل الأطعمة الغنية بالبيورين وشرب مية كتير.",
 eat:["مية كتير: ٨ - ١٠ أكواب في اليوم","لبن وزبادي قليل الدسم","خضار وفاكهة وحبوب كاملة","بيض وجبنة قريش","فول وعدس بكمية معتدلة"],
 limit:["الكبدة والكلاوي والممبار والمخ","اللحمة الحمرا بكميات كبيرة والبط والإوز","السردين والجمبري والمأكولات البحرية الدسمة","البيرة والكحول","العصائر والمشروبات المحلاة"],
 day:["الفطار: زبادي + خيار + عيش أسمر، أو بيضتين + جبنة قريش","الغدا: فراخ مسلوقة أو مشوية صغيرة + سلطة + خضار + رز","سناك: فاكهة","العشا: لبن + شوفان، أو سلطة + جبنة قريش"],
 tips:["نزّل الوزن بالتدريج، من غير جوع أو صيام قاسي","اشرب مية على مدار اليوم","ابعد عن الأكل الزيادة في الليلة الواحدة"],w:1},
{id:"ibs",n:"القولون العصبي",e:"🌀",intro:"الهدف: وجبات صغيرة منتظمة وتحديد الأطعمة اللي بتتعبك. مفيش نظام واحد يناسب الكل.",
 eat:["٣ وجبات منتظمة ووجبات صغيرة بينهم، وكل بهدوء","شوفان وموز ناضج ورز وبطاطس مسلوقة","فراخ وسمك مسلوقين أو مشويين","زبادي سادة","جزر وكوسة ويقطين مسلوقين","مية كفاية: ٨ أكواب"],
 limit:["الأكل الدسم والمقلي والحار","الشاي والقهوة الكتير والمشروبات الغازية","المحليات الصناعية والعلكة","الأكل اللي بيسبب غازات عندك: فول، كرنب، بصل وثوم كتير","وجبات كبيرة مرة واحدة"],
 day:["الفطار: شوفان بلبن أو ماية + موزة، أو بيضة مسلوقة + عيش توست","الغدا: فراخ مسلوقة + جزر وكوسة مسلوقة + رز","سناك: زبادي سادة أو موزة","العشا: بطاطس مسلوقة + جبنة قريش، أو شوربة خضار"],
 tips:["اكتب الأكل اللي بيتعبك وورّيه للدكتور","زوّد الألياف بالتدريج","حركة ومشي منتظم وتقليل التوتر"],w:0},
{id:"anem",n:"الأنيميا (نقص الحديد)",e:"🩸",intro:"الهدف: أكل غني بالحديد مع حاجة فيها فيتامين سي، والتحاليل عند الدكتور تحدد السبب.",
 eat:["كبدة ولحمة حمرا بكميات معتدلة","عدس وفول وحمص","سبانخ وملوخية وجرجير وبقدونس","برتقال وليمون وطماطم مع الوجبة (بيساعد على امتصاص الحديد)","تمر وزبيب بكمية صغيرة"],
 limit:["الشاي والقهوة مع الأكل أو بعده بساعتين","كميات كبيرة من اللبن والجبن مع وجبات الحديد"],
 day:["الفطار: فول بالليمون + سلطة طماطم وجرجير + نص رغيف أسمر","الغدا: لحمة أو فراخ + ملوخية أو سبانخ + سلطة + رز","سناك: برتقالة أو جوافة","العشا: عدس + طماطم، أو بيض + بقدونس"],
 tips:["اعمل صورة دم وتحليل الحديد عند الدكتور","الدكتور هو اللي يحدد لو محتاج علاج"],w:0},
{id:"liver",n:"دهون على الكبد",e:"🟡",intro:"الهدف: نزول وزن تدريجي وأكل أخف في السكر والدهون.",
 eat:["خضار وفاكهة","سمك وفراخ من غير جلد وبقوليات","عيش بلدي أسمر وشوفان","زيت زيتون بكمية صغيرة","لبن وزبادي قليل الدسم","مية كتير"],
 limit:["السكر والمشروبات الغازية والعصائر والحلويات","المقليات والسمنة","اللحوم المصنعة: سجق وبسطرمة وبرجر","الرز والمكرونة والعيش الأبيض بكميات كبيرة","الكحول"],
 day:["الفطار: فول بزيت الزيتون + سلطة + نص رغيف أسمر","الغدا: سمك أو فراخ مشوية + سلطة + خضار + ٣ معالق رز","سناك: فاكهة أو زبادي","العشا: شوفان بلبن قليل الدسم، أو تونة + سلطة"],
 tips:["نزول الوزن بالتدريج (حوالي نص لـ١ كجم في الأسبوع)","رياضة منتظمة","الدكتور يتابع التحاليل والسونار"],w:1},
{id:"gerd",n:"الحموضة والارتجاع",e:"🔥",intro:"الهدف: وجبات صغيرة وتجنب الأكل اللي بيزوّد الأعراض عندك.",
 eat:["وجبات صغيرة على مدار اليوم","شوفان وموز وعيش أسمر","خضار مسلوقة أو مطبوخة","فراخ وسمك مشويين أو مسلوقين","زبادي"],
 limit:["المقليات والأكل الدسم","الحار والتوابل الكتير","الشيكولاتة والنعناع","الشاي والقهوة والمشروبات الغازية","الطماطم والحمضيات لو بتزوّد الأعراض عندك","الأكل قبل النوم بساعتين لـ٣"],
 day:["الفطار: شوفان بلبن + موزة، أو بيضة مسلوقة + عيش أسمر","الغدا: فراخ مشوية + خضار مسلوق + رز","سناك: زبادي أو موزة","العشا: بدري (قبل النوم بـ٣ ساعات): شوربة خضار + جبنة قريش"],
 tips:["ماتنامش بعد الأكل مباشرة وارفع راس السرير","نزّل الوزن لو فيه زيادة","لو الأعراض مستمرة أو في صعوبة بلع أو نزول وزن، راجع الدكتور"],w:1},
{id:"kid",n:"الكلى (مراجعة الدكتور فقط)",e:"🧪",review:true,intro:"",eat:[],limit:[],day:[],tips:[],w:0}];
const CNOTE="الخطة عامة وليست علاجًا ومفيهاش أي أدوية أو مكملات. الدكتور هو اللي يثبّتها ويعدّلها في الزيارة.";
function condPlan(comb){const d=WZ.d,sel=(WZ.conds||[]).map(i=>CONDS.find(c=>c.id===i)).filter(Boolean);
 const P={dia:false,notes:[],meals:[],tips:[],title:"نظام غذائي حسب الحالة",sum:""};
 const ids=sel.map(c=>c.id),dia=ids.indexOf("dia")>=0,gout=ids.indexOf("gout")>=0,chol=ids.indexOf("chol")>=0,kid=ids.indexOf("kid")>=0;
 P.sum="الحالات المختارة: "+sel.map(c=>c.n.replace(" (مراجعة الدكتور فقط)","")).join("، ");
 const h=+d.wh,w=+d.ww,bm=h>80&&w>10?w/((h/100)*(h/100)):0;
 if(kid){P.notes.push("التغذية مع أمراض الكلى بتتحدد بالتحاليل (البوتاسيوم والفوسفور والسوائل) ومفيش نظام عام آمن. مش هنعرض خطة غذائية، والدكتور هيراجع حالتك ويحدد النظام في الزيارة.");return P}
 if(d.preg&&d.preg!=="لا")P.notes.push("حمل أو رضاعة: لازم الدكتور يراجع أي نظام غذائي قبل ما تبدأ.");
 if(+d.wa&&(+d.wa<18||+d.wa>65))P.notes.push("السن ده محتاج مراجعة الدكتور للنظام قبل البدء.");
 if(!comb&&bm>=25&&sel.some(c=>c.w))P.notes.push("وزنك أعلى من الطبيعي (BMI "+bm.toFixed(1)+")، ونزول الوزن التدريجي بيفيد حالتك. الدكتور هيحدد الهدف المناسب.");
 if(d.wal)P.notes.push("حساسية: "+d.wal+". شيل أي صنف بتتحسس منه من الخطة.");
 if(d.wdis)P.notes.push("أكل مش بتحبه: "+d.wdis+". بدّله بصنف قريب منه.");
 if(gout&&ids.indexOf("anem")>=0)P.notes.push("لأن عندك نقرس، شلنا الكبدة والكلاوي من أكل الأنيميا، والدكتور هيحدد البديل.");
 if(ids.length>1)P.notes.push("اخترت أكتر من حالة، وفي ورقة واحدة ممكن تلاقي اختلاف بسيط بين النصايح، والدكتور هيوفّق بينهم في الزيارة.");
 const sweet=s=>/عسل|تمر|زبيب|حلاو/.test(s),organ=s=>/كبدة|كلاوي|ممبار|مخ/.test(s);
 const fl=(arr,c)=>arr.filter(x=>!((dia&&sweet(x)&&c.id!=="dia")||(gout&&c.id==="anem"&&organ(x))||(chol&&c.id==="anem"&&organ(x))));
 const many=sel.length>2;
 sel.forEach(c=>{const pre=sel.length>1?c.n+" - ":"";if(c.intro)P.notes.push("الهدف مع "+c.n+": "+c.intro.replace(/^الهدف: /,""));
  P.meals.push({t:pre+"كُل",o:fl(c.eat,c)});P.meals.push({t:pre+"قلل أو تجنب",o:fl(c.limit,c)});
  if(!many&&!comb)P.meals.push({t:pre+"نموذج يوم",o:fl(c.day,c)});
  c.tips.forEach(t=>{if(P.tips.indexOf(t)<0)P.tips.push(t)})});
 return P}
let CZ=0;
function togC(id){const a=WZ.conds=WZ.conds||[],i=a.indexOf(id);if(i>=0)a.splice(i,1);else{if(id==="kid"){WZ.conds=["kid"]}else{if(a.indexOf("kid")>=0)a.splice(a.indexOf("kid"),1);if(a.length>=3){alert("اختار لحد ٣ حالات");return}a.push(id)}}wview()}
function condPick(){const a=WZ.conds||[];return '<p style="color:var(--m);font-size:14px;margin-bottom:10px">اختار حالتك (لحد ٣). هنجهزلك نظام غذائي عام بالأكل المصري، والدكتور يثبّته معاك في الزيارة.</p><div class="wc">'+CONDS.map(c=>'<label class="'+(a.indexOf(c.id)>=0?"on":"")+'" style="font-size:15px;padding:10px 14px" onclick="togC(\''+c.id+'\')">'+c.e+" "+c.n+'</label>').join("")+'</div><div class="wnav"><button class="go" onclick="wgo(1)">التالي</button></div>'}
function step0(){const a=WZ.conds||[],g=WZ.goal;const B=(k,e,t)=>'<button class="wb '+(g===k?"on":"")+'" onclick="WZ.goal=\''+k+'\';wview()"><span>'+e+'</span>'+t+'</button>';
 return '<p style="color:var(--m);font-size:14px;margin-bottom:10px">جاوب على كام سؤال ونجهزلك خطة غذائية واحدة بالأكل المصري، والدكتور يثبّتها معاك في الزيارة.</p><label class="wl">١) هدفك من الوزن</label><div class="wg">'+B("lose","🏃","تخسيس")+B("gain","💪","زيادة وزن")+B("cond","🥗","بدون هدف وزن")+'</div><label class="wl" style="margin-top:14px">٢) عندك حالة صحية؟ <small>(اختياري، لحد ٣)</small></label><div class="wc">'+CONDS.map(c=>'<label class="'+(a.indexOf(c.id)>=0?"on":"")+'" style="font-size:15px;padding:10px 14px" onclick="togC(\''+c.id+'\')">'+c.e+" "+c.n+'</label>').join("")+'</div><div class="wnav"><button class="go" onclick="wgo(1)">التالي</button></div>'}
function openCz(){openWz()}
function cmsg(){const d=WZ.d,L=[],add=(k,v)=>{if(v&&String(v).length)L.push("• "+k+": "+v)};const P=condPlan();
 L.push("طلب نظام غذائي حسب الحالة من موقع "+PHARMACY);L.push("");L.push("*الحالات*");L.push("• "+P.sum.replace("الحالات المختارة: ",""));L.push("");
 L.push("*البيانات الأساسية*");add("الاسم",d.wn);add("السن",d.wa);add("النوع",d.wsx);if(d.wh)add("الطول",d.wh+" سم");if(d.ww)add("الوزن",d.ww+" كجم");add("مؤشر كتلة الجسم (BMI)",bmiTxt());L.push("");
 L.push("*تفاصيل*");add("حساسية",d.wal||"لا يوجد");add("أدوية حالية",d.wmed||"لا يوجد");if(d.wsx==="أنثى")add("حمل / رضاعة",d.preg);add("أكل مش بيحبه",d.wdis);add("مستوى النشاط",d.act);L.push("");
 L.push("*طلب حجز زيارة*");const dt=d.wvd?new Date(d.wvd+"T12:00:00").toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long"}):"";add("اليوم المطلوب",dt+(d.wvd?" ("+d.wvd+")":""));add("الوقت",d.wvt);add("ملاحظات",d.wtm);L.push("");
 L.push("برجاء تأكيد ميعاد الزيارة، والدكتور يثبّت النظام المناسب لحالتي. شكرًا.");return L.join("\n")}
function cn(){return (WZ.conds||[]).map(i=>(CONDS.find(c=>c.id===i)||{}).n).filter(Boolean).map(x=>x.replace(" (مراجعة الدكتور فقط)",""))}
function wmsg(){if(WZ.goal==="cond")return cmsg();const d=WZ.d,L=[];const add=(k,v)=>{if(v&&String(v).length)L.push("• "+k+": "+v)};
 L.push("طلب برنامج "+(WZ.goal==="lose"?"تخسيس (إنقاص وزن)":"زيادة وزن")+" من موقع "+PHARMACY);L.push("");
 L.push("*البيانات الأساسية*");add("الاسم",d.wn);add("السن",d.wa);add("النوع",d.wsx);add("الطول",d.wh+" سم");add("الوزن الحالي",d.ww+" كجم");add("الوزن المستهدف",d.wt?d.wt+" كجم":"");add("مؤشر كتلة الجسم (BMI)",bmiTxt());L.push("");
 L.push("*الحالة الصحية*");const ch=cn().concat(d.wch2?[d.wch2]:[]);add("حالات صحية / أمراض",ch.length?ch.join("، "):"لا يوجد");add("حساسية",d.wal||"لا يوجد");add("أدوية حالية",d.wmed||"لا يوجد");if(d.wsx==="أنثى")add("حمل / رضاعة",d.preg);add("عمليات سابقة",d.wsur||"لا يوجد");add("متابع مع دكتور",d.doc);L.push("");
 L.push("*نمط الحياة*");add("مستوى النشاط",d.act);add("عدد الوجبات في اليوم",d.wml);add("أكل مش بيحبه",d.wdis);add("محاولات سابقة",d.wprev);add("تغيّر الوزن آخر ٣ شهور",d.chg3);add("مكملات جرّبها",d.wsup);L.push("");
 L.push("*الهدف*");add("المدة المطلوبة",d.tf);L.push("");L.push("*طلب حجز زيارة*");const dt=d.wvd?new Date(d.wvd+"T12:00:00").toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long"}):"";add("اليوم المطلوب",dt+(d.wvd?" ("+d.wvd+")":""));add("الوقت",d.wvt);add("ملاحظات",d.wtm);L.push("");L.push("*الخطة اللي ظهرتلي في الموقع*");L.push("• "+planOf().sum);L.push("");L.push("برجاء تأكيد ميعاد الزيارة، والدكتور يثبّت الخطة المناسبة لحالتي. شكرًا.");return L.join("\n")}
function wview(){const s=WZ.step;let h="";
 const SQ=WZ.goal==="cond"?[0,1,7,5,6]:[0,1,2,3,4,5,6],ix=SQ.indexOf(s);$("wpi").style.width=(ix/(SQ.length-1)*100)+"%";
 if(s===0)h=step0();
 if(false)h='<p style="color:var(--m);font-size:14px;margin-bottom:12px">اختار هدفك وجاوب على كام سؤال. الصيدلي هيراجع حالتك ويجهزلك خطة مناسبة.</p><div class="wg"><button class="wb '+(WZ.goal==="lose"?"on":"")+'" onclick="WZ.goal=\'lose\';wgo(1)"><span>🏃</span>تخسيس</button><button class="wb '+(WZ.goal==="gain"?"on":"")+'" onclick="WZ.goal=\'gain\';wgo(1)"><span>💪</span>زيادة وزن</button></div>';
 if(s===1)h='<label class="wl">الاسم</label><input class="f" id="wn" placeholder="الاسم بالكامل"><div class="wr"><div><label class="wl">السن</label><input class="f" id="wa" inputmode="numeric" placeholder="سنة"></div></div><label class="wl">النوع</label>'+WRAD("wsx",["ذكر","أنثى"])+'<div class="wr"><div><label class="wl">الطول <small>(سم)</small></label><input class="f" id="wh" inputmode="numeric" oninput="bmi()"></div><div><label class="wl">الوزن الحالي <small>(كجم)</small></label><input class="f" id="ww" inputmode="decimal" oninput="bmi()"></div></div><label class="wl">الوزن المستهدف <small>(كجم)</small></label><input class="f" id="wt" inputmode="decimal" oninput="bmi()"><div class="bmi" id="bmi"></div>';
 if(s===7)h='<label class="wl">حساسية <small>(أكل أو أدوية)</small></label><input class="f" id="wal" placeholder="لا يوجد / اكتب النوع"><label class="wl">أدوية بتاخدها حاليًا <small>(عشان الدكتور يعرف)</small></label><input class="f" id="wmed" placeholder="لا يوجد / اكتب الأسماء"><div id="wpgw">'+(WZ.d.wsx==="أنثى"?'<label class="wl">حمل أو رضاعة؟</label>'+WRAD("wpg",["لا","حامل","مرضعة"]):'')+'</div><label class="wl">أكل مش بتحبه</label><input class="f" id="wdis" placeholder="اختياري"><label class="wl">مستوى النشاط</label>'+WRAD("wact",["قليل (مكتبي)","متوسط","عالي (رياضة)"]);
 if(s===2)h='<label class="wl">أمراض أخرى <small>(غير اللي اخترتها)</small></label><input class="f" id="wch2" placeholder="اختياري"><label class="wl">حساسية <small>(أكل أو أدوية)</small></label><input class="f" id="wal" placeholder="لا يوجد / اكتب النوع"><label class="wl">أدوية بتاخدها حاليًا</label><input class="f" id="wmed" placeholder="لا يوجد / اكتب الأسماء"><div id="wpgw">'+(WZ.d.wsx==="أنثى"?'<label class="wl">حمل أو رضاعة؟</label>'+WRAD("wpg",["لا","حامل","مرضعة"]):'')+'</div><label class="wl">عمليات جراحية سابقة</label><input class="f" id="wsur" placeholder="لا يوجد / اكتب النوع"><label class="wl">متابع مع دكتور بخصوص الوزن؟</label>'+WRAD("wdoc",["نعم","لا"]);
 if(s===3)h='<label class="wl">مستوى النشاط</label>'+WRAD("wact",["قليل (مكتبي)","متوسط","عالي (رياضة)"])+'<label class="wl">عدد الوجبات في اليوم</label><input class="f" id="wml" inputmode="numeric" placeholder="مثلاً 3"><label class="wl">أكل مش بتحبه</label><input class="f" id="wdis" placeholder="اختياري"><label class="wl">محاولات سابقة</label><input class="f" id="wprev" placeholder="رجيم أو علاج جرّبته قبل كده (اختياري)"><label class="wl">تغيّر وزنك آخر ٣ شهور</label>'+WRAD("wc3",["زاد","نقص","ثابت"])+'<label class="wl">مكملات جرّبتها</label><input class="f" id="wsup" placeholder="اختياري">';
 if(s===4)h='<label class="wl">المدة اللي عايز توصل فيها لهدفك</label>'+WRAD("wtf",["شهر","٣ شهور","٦ شهور","أكتر من كده"]);
 if(s===5)h='<p style="font-size:14px;color:var(--m);margin-bottom:6px">احجز ميعاد زيارة في الصيدلية. الدكتور هيراجع حالتك ويثبّت الخطة معاك وقت الزيارة.</p><label class="wl">يوم الزيارة المناسب</label><input class="f" id="wvd" type="date" min="'+new Date().toISOString().slice(0,10)+'"><label class="wl">الوقت المناسب</label>'+WRAD("wvt",["صباحًا","ظهرًا","عصرًا","مساءً"])+'<label class="wl">ملاحظات على الميعاد <small>(اختياري)</small></label><input class="f" id="wtm" placeholder="مثلاً: بعد الساعة ٥ العصر">';
 if(s===6)h=planHTML()+'<p style="font-size:14px;color:var(--m);margin:14px 0 8px">دي الرسالة اللي هتتبعت للصيدلية على واتساب:</p><div class="pre" id="wpre"></div>';
 h+='<div class="dis">⚠️ المعلومات هنا عامة وليست علاجًا. الخطة بتتحدد بعد ما الصيدلي أو الدكتور يراجع حالتك. لو عندك مرض مزمن أو حامل أو مرضعة، لازم المراجعة قبل أي برنامج.</div>';
 if(s>0)h+=(s===6?'<button class="go" style="background:#fff;border:2px solid var(--d);color:var(--d)" onclick="wpdf()">① مشاركة / تنزيل ورقة PDF</button><p style="font-size:12px;color:var(--m);margin:6px 2px">الورقة فيها بياناتك والخطة في صفحة واحدة. ابعتها للصيدلية في المحادثة (اختار واتساب أو ارفقها بالمشبك) عشان تتطبع في الزيارة.</p>':'')+'<div class="wnav"><button class="bk" onclick="wgo(-1)">رجوع</button><button class="go" onclick="'+(s===6?'wsend()':'wgo(1)')+'">'+(s===6?'② إرسال البيانات وحجز الزيارة على واتساب':'التالي')+'</button></div>';
 if(WZ.goal==="cond")h=h.replace('<label class="wl">الوزن المستهدف <small>(كجم)</small></label><input class="f" id="wt" inputmode="decimal" oninput="bmi()">',"");
 $("wzb").innerHTML=h;$("wzt").textContent=("🥗 برنامجك الغذائي")+(s?" · "+ix+"/"+(SQ.length-1):"");
 if(s>0&&s<6||s===7)wrestore();if(s===6)$("wpre").textContent=wmsg();
 document.querySelectorAll("#wzb .wc input").forEach(i=>i.onchange=()=>{const w=i.closest(".wc");if(i.type==="radio")w.querySelectorAll("label").forEach(l=>l.classList.remove("on"));if(i.id!==undefined&&w.id==="wch"&&i.value==="لا يوجد"&&i.checked)w.querySelectorAll("input").forEach(x=>{if(x!==i)x.checked=false});if(w.id==="wch"&&i.value!=="لا يوجد"&&i.checked){const n=w.querySelector('input[value="لا يوجد"]');if(n)n.checked=false}w.querySelectorAll("label").forEach(l=>l.classList.toggle("on",l.querySelector("input").checked));if(w.id==="wsx"){WZ.d.wsx=i.value}});
 $("wz").querySelector(".sheet").scrollTop=0}
function wgo(n){
 if(n>0&&WZ.step===0&&!WZ.goal){alert("اختار هدفك من الوزن (أو بدون هدف وزن)");return}
 if(n>0&&WZ.step===0&&WZ.goal==="cond"&&!(WZ.conds||[]).length){alert("لو مفيش هدف وزن، اختار حالة صحية واحدة على الأقل");return}
 wsave();
 if(n>0&&WZ.step===1&&WZ.goal==="cond"){const d=WZ.d;if(!d.wn||!d.wa||!d.wsx){alert("من فضلك اكتب الاسم والسن والنوع");return}}
 if(n>0&&WZ.step===1&&WZ.goal!=="cond"){const d=WZ.d;if(!d.wn||!d.wa||!d.wsx||!(+d.wh>80)||!(+d.ww>10)){alert("من فضلك اكتب الاسم والسن والنوع والطول والوزن الحالي");return}}
 if(n>0&&WZ.step===1&&WZ.goal!=="cond"){const d=WZ.d,w=+d.ww,t=+d.wt;if(t>10&&((WZ.goal==="lose"&&t>=w)||(WZ.goal==="gain"&&t<=w))){alert(WZ.goal==="lose"?"الوزن المستهدف لازم يكون أقل من الوزن الحالي":"الوزن المستهدف لازم يكون أكتر من الوزن الحالي");return}if(!(t>10)){alert("اكتب الوزن المستهدف عشان نجهزلك الخطة");return}}
 if(n>0&&WZ.step===4&&!WZ.d.tf){alert("اختار المدة المطلوبة");return}
 if(n>0&&WZ.step===5&&(!WZ.d.wvd||!WZ.d.wvt)){alert("اختار يوم ووقت الزيارة");return}
 const SQ=WZ.goal==="cond"?[0,1,7,5,6]:[0,1,2,3,4,5,6];WZ.step=SQ[Math.max(0,Math.min(SQ.length-1,SQ.indexOf(WZ.step)+n))];wview()}
function openWz(){WZ.step=0;wview();$("wz").classList.add("show")}
function closeWz(){wsave();$("wz").classList.remove("show")}

/* ===== ورقة PDF (صفحة A4 واحدة) تتولد في الجهاز، مفيش رفع ولا تخزين ===== */
function sheetData(){const d=WZ.d,P=planOf(),cd=WZ.goal==="cond",goal=cd?"نظام غذائي حسب الحالة":(WZ.goal==="lose"?"تخسيس (إنقاص وزن)":"زيادة وزن")+((WZ.conds||[]).length?" + نظام حسب الحالة":"");
 const ch=cn().concat(d.wch2?[d.wch2]:[]);
 const dt=d.wvd?new Date(d.wvd+"T12:00:00").toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):"";
 const rows=cd?[["الاسم",d.wn],["السن",d.wa],["النوع",d.wsx],["الحالات",P.sum.replace("الحالات المختارة: ","")],["الطول",d.wh?d.wh+" سم":""],["الوزن",d.ww?d.ww+" كجم":""],["مؤشر كتلة الجسم",bmiTxt()],["حساسية",d.wal||"لا يوجد"],["أدوية حالية",d.wmed||"لا يوجد"]].filter(r=>r[1]):[["الاسم",d.wn],["السن",d.wa],["النوع",d.wsx],["الهدف",goal],["الطول",d.wh+" سم"],["الوزن الحالي",d.ww+" كجم"],["الوزن المستهدف",d.wt+" كجم"],["مؤشر كتلة الجسم",bmiTxt()],["حالات صحية",ch.length?ch.join("، "):"لا يوجد"],["حساسية",d.wal||"لا يوجد"],["أدوية حالية",d.wmed||"لا يوجد"]].concat(cd?[]:[["عمليات سابقة",d.wsur||"لا يوجد"]]);
 if(d.wsx==="أنثى"&&d.preg)rows.push(["حمل / رضاعة",d.preg]);
 [["متابع مع دكتور",d.doc],["مستوى النشاط",d.act],["وجبات في اليوم",d.wml],["أكل مش بيحبه",d.wdis],["محاولات سابقة",d.wprev],["تغيّر الوزن ٣ شهور",d.chg3],["مكملات جرّبها",d.wsup],["المدة المطلوبة",d.tf],["ميعاد الزيارة",(dt+" - "+(d.wvt||"")).trim()],["ملاحظات الميعاد",d.wtm]].forEach(r=>{if(r[1])rows.push(r)});
 return{rows,P,goal}}
function drawSheet(sc){const W=1240,H=1754,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 x.fillStyle="#fff";x.fillRect(0,0,W,H);x.direction="rtl";x.textAlign="right";x.textBaseline="top";
 const F="'Segoe UI',Tahoma,'Noto Sans Arabic',Arial,sans-serif",S=sheetData(),R=W-50,L=50,CW=R-L;
 x.fillStyle="#87ceeb";x.fillRect(0,0,W,120);x.fillStyle="#224696";x.font="800 40px "+F;x.fillText("صيدلية د. محمد خضير",R,22);x.font="600 24px "+F;x.fillText("ورقة العميل: برنامج "+S.goal,R,74);
 if(window.WLOGO&&WLOGO.complete&&WLOGO.naturalWidth){try{x.fillStyle="#fff";x.fillRect(L,14,230,92);const k=Math.min(210/WLOGO.naturalWidth,80/WLOGO.naturalHeight);x.drawImage(WLOGO,L+10+(210-WLOGO.naturalWidth*k)/2,20+(80-WLOGO.naturalHeight*k)/2,WLOGO.naturalWidth*k,WLOGO.naturalHeight*k)}catch(e){}}
 x.textAlign="left";x.direction="ltr";x.font="600 22px "+F;x.fillText(new Date().toLocaleDateString("ar-EG"),L+250,46);x.textAlign="right";x.direction="rtl";
 let y=140;const fs=Math.round(24*sc),lh=Math.round(fs*1.5);
 const wrap=(t,w,font)=>{x.font=font;const ws=String(t).split(/\s+/),out=[];let cur="";for(const q of ws){const t2=cur?cur+" "+q:q;if(x.measureText(t2).width>w&&cur){out.push(cur);cur=q}else cur=t2}if(cur)out.push(cur);return out};
 const head=(t)=>{x.fillStyle="#224696";x.fillRect(L,y,CW,Math.round(38*sc));x.fillStyle="#fff";x.font="800 "+Math.round(24*sc)+"px "+F;x.fillText(t,R-12,y+Math.round(5*sc));y+=Math.round(46*sc)};
 head("بيانات العميل");
 const cw=(CW-20)/2;
 for(let i=0;i<S.rows.length;i+=2){const pair=[S.rows[i],S.rows[i+1]].filter(Boolean);let hmax=0;const cells=pair.map(r=>{const ls=wrap(r[0]+": "+r[1],cw-16,"600 "+fs+"px "+F);hmax=Math.max(hmax,ls.length);return ls});
  const hh=hmax*lh+8;pair.forEach((r,k)=>{const cx=R-k*(cw+20);x.fillStyle="#f3f9fd";x.fillRect(cx-cw,y,cw,hh);x.fillStyle="#1d2b36";x.font="600 "+fs+"px "+F;cells[k].forEach((l,j)=>x.fillText(l,cx-8,y+4+j*lh))});y+=hh+6}
 y+=10;head("الخطة الغذائية المقترحة (عامة)");
 const P=S.P;x.fillStyle="#224696";x.font="700 "+fs+"px "+F;P.notes.forEach(n=>{wrap(n,CW-10,"600 "+Math.round(fs*0.92)+"px "+F).forEach(l=>{x.fillStyle="#5f7380";x.fillText(l,R-6,y);y+=lh});});y+=4;
 P.meals.forEach(m=>{const t=m.t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu,"").trim();x.fillStyle="#224696";x.font="800 "+fs+"px "+F;x.fillText(t+(m.pre?" ("+m.pre.replace(/[:：]$/,"")+")":""),R-6,y);y+=lh;
  const txt=m.o.map(o=>"• "+o).join("   ");wrap(txt+(m.opt?"   • "+m.opt:""),CW-30,"500 "+Math.round(fs*0.95)+"px "+F).forEach(l=>{x.fillStyle="#1d2b36";x.font="500 "+Math.round(fs*0.95)+"px "+F;x.fillText(l,R-22,y);y+=lh});y+=4});
 if(P.tips.length){x.fillStyle="#224696";x.font="800 "+fs+"px "+F;x.fillText("نصايح",R-6,y);y+=lh;}wrap(P.tips.map(t=>"• "+t).join("   "),CW-30,"500 "+Math.round(fs*0.95)+"px "+F).forEach(l=>{x.fillStyle="#1d2b36";x.font="500 "+Math.round(fs*0.95)+"px "+F;x.fillText(l,R-22,y);y+=lh});
 y+=8;const rh=62,th=44+rh*5,ty=H-th-96;
 x.fillStyle="#224696";x.font="800 "+Math.round(22*sc)+"px "+F;x.fillText("متابعة الزيارات (يكتبها الدكتور)",R-6,ty-34);
 const cols=[["م",70],["التاريخ",250],["الوزن",220],["العلاج / التوجيهات",CW-540]];let cx=R;
 x.strokeStyle="#224696";x.lineWidth=2;x.fillStyle="#eaf6fd";x.fillRect(L,ty,CW,44);
 cols.forEach(cl=>{x.fillStyle="#224696";x.font="800 22px "+F;x.textAlign="center";x.fillText(cl[0],cx-cl[1]/2,ty+9);x.textAlign="right";x.beginPath();x.moveTo(cx-cl[1],ty);x.lineTo(cx-cl[1],ty+th);x.stroke();cx-=cl[1]});
 x.beginPath();x.moveTo(R,ty);x.lineTo(R,ty+th);x.stroke();x.strokeRect(L,ty,CW,th);
 for(let k=0;k<=5;k++){x.beginPath();x.moveTo(L,ty+44+k*rh);x.lineTo(R,ty+44+k*rh);x.stroke()}
 for(let k=0;k<5;k++){x.fillStyle="#5f7380";x.font="700 22px "+F;x.textAlign="center";x.fillText(String(k+1),R-35,ty+44+k*rh+18);x.textAlign="right"}
 x.fillStyle="#6b5200";x.font="600 20px "+F;wrap("الخطة عامة وليست علاجًا، ومفيهاش أي أدوية أو مكملات. الدكتور هو اللي يثبّتها ويعدّلها حسب حالة العميل في الزيارة.",CW,"600 20px "+F).forEach((l,j)=>x.fillText(l,R,H-70+j*28));
 return{c,y,limit:ty-50}}
function buildSheet(){let sc=1,r;for(;sc>0.4;sc-=0.03){r=drawSheet(sc);if(r.y<=r.limit)break}return r.c}
function pdfFromCanvas(c){const j=atob(c.toDataURL("image/jpeg",0.92).split(",")[1]),jb=new Uint8Array(j.length);for(let i=0;i<j.length;i++)jb[i]=j.charCodeAt(i);
 const enc=s=>new TextEncoder().encode(s),parts=[],offs=[];let len=0;const push=b=>{parts.push(b);len+=b.length};
 push(enc("%PDF-1.4\n"));const obj=(n,body)=>{offs[n]=len;push(enc(n+" 0 obj\n"));push(typeof body==="string"?enc(body):body);push(enc("\nendobj\n"))};
 obj(1,"<< /Type /Catalog /Pages 2 0 R >>");obj(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
 obj(3,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
 offs[4]=len;push(enc("4 0 obj\n<< /Type /XObject /Subtype /Image /Width "+c.width+" /Height "+c.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jb.length+" >>\nstream\n"));push(jb);push(enc("\nendstream\nendobj\n"));
 const cs="q 595 0 0 842 0 0 cm /Im0 Do Q";obj(5,"<< /Length "+cs.length+" >>\nstream\n"+cs+"\nendstream");
 const xr=len;let t="xref\n0 6\n0000000000 65535 f \n";for(let n=1;n<=5;n++)t+=String(offs[n]).padStart(10,"0")+" 00000 n \n";push(enc(t+"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+xr+"\n%%EOF"));
 return new Blob(parts,{type:"application/pdf"})}
let WPDF=null;window.WLOGO=new Image();WLOGO.src="4-logo.png";
function wfile(){const nm="ورقة-"+(WZ.d.wn||"عميل").replace(/[^\u0600-\u06FFa-zA-Z0-9 ]/g,"").trim().replace(/\s+/g,"-")+".pdf";return new File([WPDF],nm,{type:"application/pdf"})}
async function wpdf(){try{WPDF=pdfFromCanvas(buildSheet())}catch(e){alert("تعذر تجهيز ملف PDF على الجهاز ده. ابعت الرسالة النصية وهي فيها كل البيانات.");return}
 const f=wfile();
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"ورقة العميل",text:"ورقة العميل من موقع "+PHARMACY});return}catch(e){if(e&&e.name==="AbortError")return}}
 const u=URL.createObjectURL(WPDF),l=document.createElement("a");l.href=u;l.download=f.name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),20000);
 alert("تم تنزيل ملف PDF. افتح محادثة واتساب الصيدلية واضغط على المشبك وارفق الملف.")}
function wsend(){wa(wmsg())}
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
