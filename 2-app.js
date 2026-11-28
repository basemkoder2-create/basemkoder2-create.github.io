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
const WN=6;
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
 if(s===4){g("tf",wchk("wtf")[0]||"");g("wtm",wv("wtm"))}}
function wrestore(){const d=WZ.d;
 for(const k of ["wn","wa","wh","ww","wt","wch2","wal","wmed","wsur","wml","wdis","wprev","wsup","wtm"])if($(k)&&d[k])$(k).value=d[k];
 const pick=(id,v)=>{(Array.isArray(v)?v:[v]).forEach(x=>{const i=document.querySelector('#'+id+' input[value="'+x+'"]');if(i)i.checked=true})};
 pick("wsx",d.wsx||[]);pick("wch",d.chr||[]);pick("wpg",d.preg||[]);pick("wdoc",d.doc||[]);pick("wact",d.act||[]);pick("wc3",d.chg3||[]);pick("wtf",d.tf||[]);
 document.querySelectorAll("#wzb .wc label").forEach(l=>l.classList.toggle("on",l.querySelector("input").checked));bmi()}
function bmi(){const h=+wv("wh"),w=+wv("ww"),t=+wv("wt"),b=$("bmi");if(!b)return;
 if(h>80&&w>10){const m=h/100,x=w/(m*m);let c=x<18.5?"نحافة":x<25?"وزن طبيعي":x<30?"زيادة وزن":"سمنة";let s="مؤشر كتلة الجسم الحالي: <b>"+x.toFixed(1)+"</b> ("+c+")";if(t>10)s+="<br>مؤشر الوزن المستهدف: <b>"+(t/(m*m)).toFixed(1)+"</b>";b.innerHTML=s;b.style.display="block"}else b.style.display="none"}
function bmiTxt(){const d=WZ.d,h=+d.wh,w=+d.ww,t=+d.wt;if(!(h>80&&w>10))return "";const m=h/100;let s=(w/(m*m)).toFixed(1);return t>10?s+" (الحالي) / "+(t/(m*m)).toFixed(1)+" (المستهدف)":s}
function wmsg(){const d=WZ.d,L=[];const add=(k,v)=>{if(v&&String(v).length)L.push("• "+k+": "+v)};
 L.push("طلب برنامج "+(WZ.goal==="lose"?"تخسيس (إنقاص وزن)":"زيادة وزن")+" من موقع "+PHARMACY);L.push("");
 L.push("*البيانات الأساسية*");add("الاسم",d.wn);add("السن",d.wa);add("النوع",d.wsx);add("الطول",d.wh+" سم");add("الوزن الحالي",d.ww+" كجم");add("الوزن المستهدف",d.wt?d.wt+" كجم":"");add("مؤشر كتلة الجسم (BMI)",bmiTxt());L.push("");
 L.push("*الحالة الصحية*");const ch=(d.chr||[]).filter(x=>x!=="لا يوجد").concat(d.wch2?[d.wch2]:[]);add("أمراض مزمنة",ch.length?ch.join("، "):((d.chr||[]).length?"لا يوجد":"غير محدد"));add("حساسية",d.wal||"لا يوجد");add("أدوية حالية",d.wmed||"لا يوجد");if(d.wsx==="أنثى")add("حمل / رضاعة",d.preg);add("عمليات سابقة",d.wsur||"لا يوجد");add("متابع مع دكتور",d.doc);L.push("");
 L.push("*نمط الحياة*");add("مستوى النشاط",d.act);add("عدد الوجبات في اليوم",d.wml);add("أكل مش بيحبه",d.wdis);add("محاولات سابقة",d.wprev);add("تغيّر الوزن آخر ٣ شهور",d.chg3);add("مكملات جرّبها",d.wsup);L.push("");
 L.push("*الهدف*");add("المدة المطلوبة",d.tf);add("أنسب وقت للتواصل",d.wtm);L.push("");L.push("برجاء مراجعة حالتي وتجهيز الخطة المناسبة. شكرًا.");return L.join("\n")}
function wview(){const s=WZ.step;let h="";
 $("wpi").style.width=(s/(WN-1)*100)+"%";
 if(s===0)h='<p style="color:var(--m);font-size:14px;margin-bottom:12px">اختار هدفك وجاوب على كام سؤال. الصيدلي هيراجع حالتك ويجهزلك خطة مناسبة.</p><div class="wg"><button class="wb '+(WZ.goal==="lose"?"on":"")+'" onclick="WZ.goal=\'lose\';wgo(1)"><span>🏃</span>تخسيس</button><button class="wb '+(WZ.goal==="gain"?"on":"")+'" onclick="WZ.goal=\'gain\';wgo(1)"><span>💪</span>زيادة وزن</button></div>';
 if(s===1)h='<label class="wl">الاسم</label><input class="f" id="wn" placeholder="الاسم بالكامل"><div class="wr"><div><label class="wl">السن</label><input class="f" id="wa" inputmode="numeric" placeholder="سنة"></div></div><label class="wl">النوع</label>'+WRAD("wsx",["ذكر","أنثى"])+'<div class="wr"><div><label class="wl">الطول <small>(سم)</small></label><input class="f" id="wh" inputmode="numeric" oninput="bmi()"></div><div><label class="wl">الوزن الحالي <small>(كجم)</small></label><input class="f" id="ww" inputmode="decimal" oninput="bmi()"></div></div><label class="wl">الوزن المستهدف <small>(كجم)</small></label><input class="f" id="wt" inputmode="decimal" oninput="bmi()"><div class="bmi" id="bmi"></div>';
 if(s===2)h='<label class="wl">أمراض مزمنة <small>(اختار الموجود)</small></label>'+WSEC("wch",CH)+'<input class="f" id="wch2" placeholder="أمراض أخرى (اختياري)"><label class="wl">حساسية <small>(أكل أو أدوية)</small></label><input class="f" id="wal" placeholder="لا يوجد / اكتب النوع"><label class="wl">أدوية بتاخدها حاليًا</label><input class="f" id="wmed" placeholder="لا يوجد / اكتب الأسماء"><div id="wpgw">'+(WZ.d.wsx==="أنثى"?'<label class="wl">حمل أو رضاعة؟</label>'+WRAD("wpg",["لا","حامل","مرضعة"]):'')+'</div><label class="wl">عمليات جراحية سابقة</label><input class="f" id="wsur" placeholder="لا يوجد / اكتب النوع"><label class="wl">متابع مع دكتور بخصوص الوزن؟</label>'+WRAD("wdoc",["نعم","لا"]);
 if(s===3)h='<label class="wl">مستوى النشاط</label>'+WRAD("wact",["قليل (مكتبي)","متوسط","عالي (رياضة)"])+'<label class="wl">عدد الوجبات في اليوم</label><input class="f" id="wml" inputmode="numeric" placeholder="مثلاً 3"><label class="wl">أكل مش بتحبه</label><input class="f" id="wdis" placeholder="اختياري"><label class="wl">محاولات سابقة</label><input class="f" id="wprev" placeholder="رجيم أو علاج جرّبته قبل كده (اختياري)"><label class="wl">تغيّر وزنك آخر ٣ شهور</label>'+WRAD("wc3",["زاد","نقص","ثابت"])+'<label class="wl">مكملات جرّبتها</label><input class="f" id="wsup" placeholder="اختياري">';
 if(s===4)h='<label class="wl">المدة اللي عايز توصل فيها لهدفك</label>'+WRAD("wtf",["شهر","٣ شهور","٦ شهور","أكتر من كده"])+'<label class="wl">أنسب وقت نتواصل معاك فيه <small>(اختياري)</small></label><input class="f" id="wtm" placeholder="مثلاً: بعد الساعة ٥ العصر">';
 if(s===5)h='<p style="font-size:14px;color:var(--m);margin-bottom:8px">راجع بياناتك. دي الرسالة اللي هتتبعت للصيدلية على واتساب:</p><div class="pre" id="wpre"></div>';
 h+='<div class="dis">⚠️ المعلومات هنا عامة وليست علاجًا. الخطة بتتحدد بعد ما الصيدلي أو الدكتور يراجع حالتك. لو عندك مرض مزمن أو حامل أو مرضعة، لازم المراجعة قبل أي برنامج.</div>';
 if(s>0)h+='<div class="wnav"><button class="bk" onclick="wgo(-1)">رجوع</button><button class="go" onclick="'+(s===5?'wsend()':'wgo(1)')+'">'+(s===5?'إرسال على واتساب':'التالي')+'</button></div>';
 $("wzb").innerHTML=h;$("wzt").textContent=(WZ.goal==="gain"?"💪 زيادة وزن":WZ.goal==="lose"?"🏃 تخسيس":"⚖️ برنامج الوزن")+(s?" · "+s+"/"+(WN-1):"");
 if(s>0&&s<5)wrestore();if(s===5)$("wpre").textContent=wmsg();
 document.querySelectorAll("#wzb .wc input").forEach(i=>i.onchange=()=>{const w=i.closest(".wc");if(i.type==="radio")w.querySelectorAll("label").forEach(l=>l.classList.remove("on"));if(i.id!==undefined&&w.id==="wch"&&i.value==="لا يوجد"&&i.checked)w.querySelectorAll("input").forEach(x=>{if(x!==i)x.checked=false});if(w.id==="wch"&&i.value!=="لا يوجد"&&i.checked){const n=w.querySelector('input[value="لا يوجد"]');if(n)n.checked=false}w.querySelectorAll("label").forEach(l=>l.classList.toggle("on",l.querySelector("input").checked));if(w.id==="wsx"){WZ.d.wsx=i.value}});
 $("wz").querySelector(".sheet").scrollTop=0}
function wgo(n){
 if(n>0&&WZ.step===0&&!WZ.goal)return;
 wsave();
 if(n>0&&WZ.step===1){const d=WZ.d;if(!d.wn||!d.wa||!d.wsx||!(+d.wh>80)||!(+d.ww>10)){alert("من فضلك اكتب الاسم والسن والنوع والطول والوزن الحالي");return}}
 WZ.step=Math.max(0,Math.min(WN-1,WZ.step+n));wview()}
function openWz(){WZ.step=0;wview();$("wz").classList.add("show")}
function closeWz(){wsave();$("wz").classList.remove("show")}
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
