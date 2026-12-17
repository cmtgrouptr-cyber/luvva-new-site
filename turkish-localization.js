/* Turkish localization — preserves original text and form values when switching languages. */
(function(){
"use strict";
const dict={
 "LUVVA V4 • Secure Gateway Professional Edition • V4": "LUVVA V4 • Profesyonel Güvenli Giriş",
 "LUVVA SECURE ACCESS": "LUVVA GÜVENLİ ERİŞİM",
 "Welcome to a more human future.": "Daha insani bir geleceğe hoş geldiniz.",
 "A protected entrance to LUVVA — where identity, trust and human-centred intelligence meet.": "Kimliğin, güvenin ve insan odaklı zekânın buluştuğu LUVVA'ya güvenli giriş.",
 "Continue with Business Email": "Kurumsal e-posta ile devam et",
 "Continue with Google": "Google ile devam et",
 "Continue with WhatsApp": "WhatsApp ile devam et",
 "Continue with WeChat": "WeChat ile devam et",
 "PAUSED": "DURAKLATILDI",
 "SECURE": "GÜVENLİ",
 "ACCESS": "ERİŞİM",
 "Verified identity • Private session • Secure access": "Doğrulanmış kimlik • Özel oturum • Güvenli erişim",
 "ENTERPRISE-GRADE AUTHENTICATION": "KURUMSAL DÜZEYDE KİMLİK DOĞRULAMA",
 "Your privacy, identity, and trust are protected every step of the way.": "Gizliliğiniz, kimliğiniz ve güveniniz her adımda korunur.",
 "Welcome": "Hoş geldiniz",
 "Where Technology Meets Humanity.": "Teknolojinin insanlıkla buluştuğu yer.",
 "Secure sign in": "Güvenli giriş",
 "Enter your details to continue securely.": "Güvenli şekilde devam etmek için bilgilerinizi girin.",
 "Secure Google Authentication": "Güvenli Google kimlik doğrulaması",
 "Google completes identity confirmation on its own secure screen.": "Google kimlik doğrulamasını kendi güvenli ekranında tamamlar.",
 "never": "asla",
 "receives your Google password.": "Google şifrenizi almaz.",
 "← Back to LUVVA Gate": "← LUVVA girişine dön",
 "Verifying Google identity securely…": "Google kimliği güvenli şekilde doğrulanıyor…",
 "On desktop, scan the official WeChat QR code. On mobile, secure authorization opens in the WeChat app.": "Bilgisayarda resmî WeChat QR kodunu tarayın. Mobil cihazda güvenli yetkilendirme WeChat uygulamasında açılır.",
 "Email address": "E-posta adresi",
 "Password": "Şifre",
 "Email verification code": "E-posta doğrulama kodu",
 "Mobile number": "Cep telefonu numarası",
 "Palestine (+970)": "Filistin (+970)",
 "Israel (+972)": "İsrail (+972)",
 "Saudi Arabia (+966)": "Suudi Arabistan (+966)",
 "United Arab Emirates (+971)": "Birleşik Arap Emirlikleri (+971)",
 "Qatar (+974)": "Katar (+974)",
 "Kuwait (+965)": "Kuveyt (+965)",
 "Bahrain (+973)": "Bahreyn (+973)",
 "Oman (+968)": "Umman (+968)",
 "Jordan (+962)": "Ürdün (+962)",
 "Lebanon (+961)": "Lübnan (+961)",
 "Syria (+963)": "Suriye (+963)",
 "Iraq (+964)": "Irak (+964)",
 "Egypt (+20)": "Mısır (+20)",
 "Morocco (+212)": "Fas (+212)",
 "Algeria (+213)": "Cezayir (+213)",
 "Tunisia (+216)": "Tunus (+216)",
 "Libya (+218)": "Libya (+218)",
 "Sudan (+249)": "Sudan (+249)",
 "United States / Canada (+1)": "ABD / Kanada (+1)",
 "United Kingdom (+44)": "Birleşik Krallık (+44)",
 "Germany (+49)": "Almanya (+49)",
 "Netherlands (+31)": "Hollanda (+31)",
 "Belgium (+32)": "Belçika (+32)",
 "France (+33)": "Fransa (+33)",
 "Italy (+39)": "İtalya (+39)",
 "Spain (+34)": "İspanya (+34)",
 "Sweden (+46)": "İsveç (+46)",
 "Norway (+47)": "Norveç (+47)",
 "Switzerland (+41)": "İsviçre (+41)",
 "Austria (+43)": "Avusturya (+43)",
 "China (+86)": "Çin (+86)",
 "Hong Kong (+852)": "Hong Kong (+852)",
 "India (+91)": "Hindistan (+91)",
 "Japan (+81)": "Japonya (+81)",
 "South Korea (+82)": "Güney Kore (+82)",
 "Australia (+61)": "Avustralya (+61)",
 "New Zealand (+64)": "Yeni Zelanda (+64)",
 "Verification code": "Doğrulama kodu",
 "Continue securely": "Güvenli şekilde devam et",
 "↻ Use another number": "↻ Başka bir numara kullan",
 "Forgot password?": "Şifrenizi mi unuttunuz?",
 "↻ Use another email": "↻ Başka bir e-posta kullan",
 "Verification is completed securely by your selected provider. LUVVA never stores verification codes.": "Doğrulama seçtiğiniz sağlayıcı tarafından güvenli şekilde tamamlanır. LUVVA doğrulama kodlarını saklamaz.",
 "Logout": "Çıkış",
 "CMT Story": "CMT'nin Hikâyesi",
 "Home": "Ana Sayfa",
 "Vision": "Vizyon",
 "Ecosystem": "Ekosistem",
 "Who We Serve": "Kime Hizmet Ediyoruz?",
 "Core Values": "Temel Değerler",
 "Partnership": "İş Birliği",
 "Investor Brief": "Yatırımcı Dosyası",
 "Contact": "İletişim",
 "Session": "Oturum",
 "Strategic Partnership": "Stratejik İş Birliği",
 "Building the Future Together": "Geleceği Birlikte İnşa Ediyoruz",
 "LUVVA is not merely a product, but a vision for a new global ecosystem that places people at the heart of technology, bringing together artificial intelligence and human value in an experience designed to grow and evolve with the future.": "LUVVA yalnızca bir ürün değil; insanı teknolojinin merkezine alan, yapay zekâyı insani değerlerle birleştiren ve gelecekle birlikte büyüyüp gelişmek üzere tasarlanan yeni bir küresel ekosistem vizyonudur.",
 "We believe that great visions are not built alone. That is why we seek strategic partners who share our vision and bring genuine value to LUVVA’s journey through expertise, development, manufacturing, market access, and global expansion.": "Büyük vizyonların tek başına hayata geçirilemeyeceğine inanıyoruz. Bu nedenle vizyonumuzu paylaşan; uzmanlık, geliştirme, üretim, pazarlara erişim ve küresel büyüme alanlarında LUVVA'ya gerçek değer katacak stratejik ortaklar arıyoruz.",
 "We aspire to build long-term partnerships founded on a shared vision, trust, integration, and the creation of sustainable value; partnerships that help transform LUVVA from an innovative idea into a global ecosystem capable of reaching and enriching people’s lives around the world.": "Ortak vizyon, güven, bütünleşme ve sürdürülebilir değer yaratma ilkelerine dayalı uzun vadeli iş birlikleri kurmayı hedefliyoruz. Bu iş birlikleri LUVVA'nın yenilikçi bir fikirden, dünyanın dört bir yanındaki insanların yaşamına ulaşan ve değer katan küresel bir ekosisteme dönüşmesini destekleyecektir.",
 "We are not looking for a partner for just one stage,": "Yalnızca bir aşama için ortak aramıyoruz;",
 "but for a partner who will help us build the journey and the future.": "bu yolculuğu ve geleceği birlikte inşa edeceğimiz bir ortak arıyoruz.",
 "Explore the Strategic Partnership Opportunity": "Stratejik İş Birliği Fırsatını Keşfedin",
 "Strategic Introduction": "Stratejik Tanıtım",
 "A First Look at the LUVVA Ecosystem": "LUVVA Ekosistemine İlk Bakış",
 "Initial strategic information package for investors": "Yatırımcılar için başlangıç niteliğinde stratejik bilgi dosyası",
 "33+ Years of Innovation & Experience": "33 yılı aşkın inovasyon ve deneyim",
 "Since 1993, we have been developing, innovating, and delivering solutions across technology and industry. Today, we bring this experience forward to help create an entirely new category.": "1993 yılından bu yana teknoloji ve sanayi alanlarında çözümler geliştiriyor, yenilikler üretiyor ve hayata geçiriyoruz. Bugün bu deneyimi tamamen yeni bir kategorinin oluşmasına katkı sağlamak için kullanıyoruz.",
 "A New Human-Centered Vision": "İnsan Odaklı Yeni Bir Vizyon",
 "LUVVA presents a vision for a new generation of intelligent companions, bringing technology, artificial intelligence, and human interaction together within one ecosystem.": "LUVVA; teknolojiyi, yapay zekâyı ve insani etkileşimi tek bir ekosistem içinde buluşturan yeni nesil akıllı yol arkadaşları vizyonu sunar.",
 "Toward a New Global Category": "Yeni Bir Küresel Kategoriye Doğru",
 "The LUVVA Ecosystem is designed to move beyond a single product into a scalable, evolving ecosystem that connects technology with people’s needs and everyday lives.": "LUVVA ekosistemi, tek bir ürünün ötesine geçerek teknolojiyi insanların ihtiyaçları ve günlük yaşamlarıyla buluşturan, ölçeklenebilir ve gelişen bir ekosistem olarak tasarlanmıştır.",
 "Initial Strategic Information": "Başlangıç Niteliğinde Stratejik Bilgiler",
 "This page provides an initial view of the LUVVA Ecosystem and its strategic opportunity. Executive, technical, commercial, business-model, and project-specific information is shared at a later stage after mutual strategic interest has been established.": "Bu sayfa LUVVA ekosistemini ve stratejik fırsatını ilk aşamada tanıtmak üzere hazırlanmıştır. Yönetici dosyası, teknik ve ticari bilgiler, iş modeli ve projeye özel ayrıntılar, karşılıklı stratejik ilgi oluştuktan sonra paylaşılır.",
 "Request Access to the Executive Brief": "Yönetici Dosyasına Erişim Talep Edin",
 "Play Pitch Deck": "Yatırımcı Sunumunu Oynat",
 "Stop Pitch Deck": "Sunumu Durdur",
 "Technology with purpose. Innovation with a human spirit.": "Amaca hizmet eden teknoloji. İnsani bir ruhla inovasyon.",
 "CMT Group builds and develops forward-looking industrial and technological solutions through more than three decades of invention, international trade and practical innovation.": "CMT Group, otuz yılı aşkın buluş, uluslararası ticaret ve uygulamalı inovasyon deneyimiyle geleceğe yönelik endüstriyel ve teknolojik çözümler geliştirir.",
 "LUVVA represents the next chapter of this journey: a human-centered intelligence ecosystem designed to bring technology closer to people, families and communities.": "LUVVA bu yolculuğun yeni bölümünü temsil eder: Teknolojiyi insanlara, ailelere ve toplumlara yakınlaştırmak için tasarlanmış insan odaklı bir zekâ ekosistemi.",
 "Let’s create a more human future.": "Daha insani bir geleceği birlikte oluşturalım.",
 "For investors, partners and collaborations.": "Yatırımcılar, ortaklar ve iş birlikleri için.",
 "Company": "Şirket",
 "Project": "Proje",
 "LUVVA Human-Centered AI": "LUVVA İnsan Odaklı Yapay Zekâ",
 "Website": "İnternet sitesi",
 "Primary": "Ana iletişim",
 "General": "Genel iletişim",
 "Partners": "İş birlikleri",
 "Company Location": "Şirket Konumu",
 "Your Information": "Bilgileriniz",
 "Let's Connect": "İletişime Geçelim",
 "Please complete the form below to continue securely.": "Güvenli şekilde devam etmek için aşağıdaki formu doldurun.",
 "Full name": "Ad ve soyad",
 "Company / Organization": "Şirket / Kuruluş",
 "Position (optional)": "Görev (isteğe bağlı)",
 "WhatsApp / Phone": "WhatsApp / Telefon",
 "Country": "Ülke",
 "Select country": "Ülke seçin",
 "United States (+1)": "ABD (+1)",
 "Canada (+1)": "Kanada (+1)",
 "Denmark (+45)": "Danimarka (+45)",
 "Area of interest": "İlgi alanı",
 "Strategic partnership": "Stratejik iş birliği",
 "Investment": "Yatırım",
 "Technology collaboration": "Teknoloji iş birliği",
 "Manufacturing": "Üretim",
 "General inquiry": "Genel bilgi talebi",
 "Message": "Mesaj",
 "I agree to share these details with CMT GROUP for this inquiry.": "Bu talebim kapsamında bilgilerimi CMT GROUP ile paylaşmayı kabul ediyorum.",
 "Send Securely": "Güvenli Gönder",
 "A Gentle Reminder": "Küçük Bir Hatırlatma",
 "Complete your": "Bilgilerinizi",
 "details for easy access on your next visit.": "bir sonraki ziyaretinizde kolay erişim için tamamlayın.",
 "Contact us": "Bize ulaşın",
 "Continue exploring": "Keşfetmeye devam edin",
 "Let’s connect.": "İletişime geçelim.",
 "Opening the secure contact form for your information.": "Bilgileriniz için güvenli iletişim formu açılıyor.",
 "Thank you.": "Teşekkür ederiz.",
 "Your information has been received securely.": "Bilgileriniz güvenli şekilde alındı.",
 "Our team will contact you as soon as possible.": "Ekibimiz en kısa sürede sizinle iletişime geçecektir.",
 "Secure access is temporarily paused.": "Güvenli erişim geçici olarak duraklatıldı.",
 "The available trial entrances on this device were used without completing the contact information. Please contact CMT GROUP so our team can review and restore official gateway access.": "Bu cihazdaki deneme girişleri iletişim bilgileri tamamlanmadan kullanıldı. Resmî giriş erişimini inceleyip yeniden etkinleştirebilmemiz için lütfen CMT GROUP ile iletişime geçin.",
 "General: contact@luvva.tech": "Genel: contact@luvva.tech",
 "Partnerships: partnership@luvva.tech": "İş birlikleri: partnership@luvva.tech",
 "Website: luvva.tech": "İnternet sitesi: luvva.tech",
 "Access can be restored from the administration dashboard after verification.": "Doğrulama sonrasında yönetim panelinden erişim yeniden sağlanabilir.",
 "Your Visit Has Ended": "Ziyaretiniz Sona Erdi",
 "For your privacy and the protection of LUVVA, the 25-minute session has ended. Please enter your details again to continue.": "Gizliliğiniz ve LUVVA'nın güvenliği için 25 dakikalık oturum sona erdi. Devam etmek için bilgilerinizi yeniden girin.",
 "Enter again": "Yeniden giriş yap",
 "LUVVA. All rights reserved.": "LUVVA. Tüm hakları saklıdır.",
 "Human-Centered AI": "İnsan Odaklı Yapay Zekâ",
 "Owner Secure Access": "Güvenli Yönetici Erişimi",
 "Direct owner access.": "Doğrudan yönetici erişimi.",
 "Cancel": "İptal",
 "Preparing secure verification…": "Güvenli doğrulama hazırlanıyor…",
 "Open Dashboard": "Yönetim Panelini Aç",
 "Choose where we can build together": "Birlikte geliştirebileceğimiz alanı seçin",
 "Explore the partnership path where your capabilities can create the greatest shared value with LUVVA.": "Yetkinliklerinizin LUVVA ile en büyük ortak değeri yaratabileceği iş birliği alanını keşfedin.",
 "Technology & AI": "Teknoloji ve Yapay Zekâ",
 "Detailed information for this pathway becomes available after the partnership agreement is signed.": "Bu alana ilişkin ayrıntılı bilgiler, iş birliği sözleşmesi imzalandıktan sonra paylaşılır.",
 "Manufacturing & Product": "Üretim ve Ürün",
 "Markets & Distribution": "Pazarlar ve Dağıtım",
 "Investment & Strategic Growth": "Yatırım ve Stratejik Büyüme",
 "“We are not looking for a partner for one stage, but for a partner who helps build the journey and the future.”": "“Yalnızca bir aşama için değil, yolculuğu ve geleceği birlikte inşa edeceğimiz bir ortak arıyoruz.”",
 "Request a Strategic Conversation": "Stratejik Görüşme Talep Edin",
 "Select one partnership path to continue.": "Devam etmek için bir iş birliği alanı seçin.",
 "About": "Hakkında",
 "About CMT": "CMT Hakkında",
 "Human-centered": "İnsan Odaklı",
 "Legacy": "Miras",
 "Enter your password": "Şifrenizi girin",
 "6-digit code": "6 haneli kod",
 "Search country or code": "Ülke veya kod arayın",
 "Phone number": "Telefon numarası",
 "Write a short message...": "Kısa bir mesaj yazın...",
 "Choose language": "Dil seçin",
 "Open menu": "Menüyü aç",
 "Close": "Kapat",
 "Show password": "Şifreyi göster",
 "Hide password": "Şifreyi gizle",
 "Country code": "Ülke kodu",
 "Open session reminder": "Oturum hatırlatıcısını aç",
 "Verify your phone by SMS": "Telefonunuzu SMS ile doğrulayın",
 "Temporarily paused": "Geçici olarak duraklatıldı",
 "Use another number": "Başka bir numara kullan",
 "Main navigation": "Ana gezinme",
 "LUVVA introduction": "LUVVA tanıtımı",
 "LUVVA Vision": "LUVVA vizyonu",
 "LUVVA Ecosystem": "LUVVA ekosistemi",
 "Built for every human": "Her insan için tasarlandı",
 "Who LUVVA Serves": "LUVVA kimlere hizmet eder?",
 "LUVVA Core Values": "LUVVA temel değerleri",
 "LUVVA human-centered AI companion": "LUVVA insan odaklı yapay zekâ yol arkadaşı",
 "← Return to Investor": "← Yatırımcı bölümüne dön",
 "LUVVA · EXECUTIVE BRIEF": "LUVVA · YÖNETİCİ DOSYASI",
 "LUVVA — Executive Brief": "LUVVA — Yönetici Dosyası"
};
Object.assign(dict,{"Sign In":"Giriş yap","Verify and continue":"Doğrula ve devam et","Send verification code":"Doğrulama kodu gönder","You may request a new code now.":"Şimdi yeni bir kod isteyebilirsiniz.","Business Email Sign In":"Kurumsal e-posta ile giriş","Continue":"Devam et","Email":"E-posta","Enter your mobile number to receive a verification code by SMS.":"SMS ile doğrulama kodu almak için cep telefonu numaranızı girin.","Sign in with your business email and password.":"Kurumsal e-posta adresiniz ve şifrenizle giriş yapın.","Please complete the required fields.":"Lütfen zorunlu alanları doldurun.","Please verify your identity before sending your contact details.":"İletişim bilgilerinizi göndermeden önce kimliğinizi doğrulayın.","Sending…":"Gönderiliyor…","Sending securely…":"Güvenli şekilde gönderiliyor…","Information received securely.":"Bilgiler güvenli şekilde alındı.","Unable to send securely.":"Güvenli gönderim tamamlanamadı.","Opening…":"Açılıyor…","Please enter a valid mobile number.":"Lütfen geçerli bir cep telefonu numarası girin.","Requesting your SMS verification code…":"SMS doğrulama kodunuz isteniyor…","✓ Verification code sent. Enter the 6-digit code below.":"✓ Doğrulama kodu gönderildi. Aşağıdaki alana 6 haneli kodu girin.","Unable to send the SMS verification code.":"SMS doğrulama kodu gönderilemedi.","Please enter the 6-digit verification code.":"Lütfen 6 haneli doğrulama kodunu girin.","Verifying…":"Doğrulanıyor…","The verification code is incorrect or expired.":"Doğrulama kodu yanlış veya süresi dolmuş.","Please enter a valid email address.":"Lütfen geçerli bir e-posta adresi girin.","Enter the 6-digit code sent to your business email.":"Kurumsal e-posta adresinize gönderilen 6 haneli kodu girin.","Unable to send the email verification code.":"E-posta doğrulama kodu gönderilemedi.","Please enter the 6-digit email code.":"Lütfen 6 haneli e-posta kodunu girin.","The email code is incorrect or expired.":"E-posta kodu yanlış veya süresi dolmuş.","Please enter your LUVVA account password.":"Lütfen LUVVA hesap şifrenizi girin.","Sending code…":"Kod gönderiliyor…","✓ Verification code sent. Enter it below to continue.":"✓ Doğrulama kodu gönderildi. Devam etmek için aşağıya girin.","Google secure sign-in could not load. Check the connection and try again.":"Güvenli Google girişi yüklenemedi. Bağlantınızı kontrol edin ve yeniden deneyin.","Google verification failed. Please try again.":"Google doğrulaması başarısız. Lütfen yeniden deneyin.","Sign-in options":"Giriş seçenekleri"});
const panels={
 "home": [
  "İnsanlığı Merkeze Alan Yapay Zekânın Geleceği",
  "Teknolojinin insani yönünün başladığı yer. CMT GROUP tarafından geliştirilen LUVVA, 33 yılı aşkın inovasyon deneyimini insan odaklı yapay zekâ ile buluşturur.",
  "LUVVA ekosistemi: insanları birbirine bağlamak, korumak ve güçlendirmek için tasarlandı."
 ],
 "vision": [
  "İnsanlığın Yeni Bölümü",
  "İnsanlığı anlayan, koruyan ve onunla birlikte gelişen teknoloji. LUVVA'nın vizyonu; sevgiyle öğrenmek, hayal etmek ve üretmek, yaşamı desteklemek ve huzur içinde yaşamak üzerine kuruludur.",
  "Tek bir kalp, güven, bağlantı ve dünya: insanları birbirine yakınlaştıran güvenilir bir yapay zekâ yol arkadaşı olmayı hedefliyoruz."
 ],
 "ecosystem": [
  "Tek Ekosistem. Sonsuz Olanaklar.",
  "LUVVA HOME — her ev için akıllı yaşam yol arkadaşı | LUVVA KIDS — sevgiyle büyüme ve neşeyle öğrenme | LUVVA HEALTH — kişisel sağlığı destekleme | LUVVA SENIORS — bize özen gösterenlere özen gösterme | LUVVA LEARN — bireye uyum sağlayan eğitim | LUVVA MOBILITY — daha akıllı ve güvenli yolculuklar | LUVVA BUSINESS — iş dünyasına akıllı çözümler | LUVVA WORLD — toplumları bağlayan daha iyi bir dünya.",
  "Tek kalp, tek sistem, tek bağlantı, tek gelecek. İnsanları, cihazları ve hizmetleri bir araya getiren güvenilir bir yapay zekâ ekosistemi oluşturmayı hedefliyoruz."
 ],
 "human-centered": [
  "Her İnsan İçin Tasarlandı. Özen Göstermek İçin Geliştirildi.",
  "Çocuklar: öğrenme ve keşfetme. Öğrenciler: eğitim yolculuğunda destek. Yaşlılar: sağlık ve güvenliğe yönelik destek. Aileler: güçlü bağlar ve huzur. Profesyoneller: odaklanma ve başarı. Toplumlar: insanlığa hizmet eden köprüler.",
  "Gerçek teknolojinin yalnızca cihaz ve yazılımlarda değil, insanı anlayarak ona sevgi ve zekâyla hizmet edebilme yeteneğinde olduğuna inanıyoruz."
 ],
 "legacy": [
  "Kalpten Doğdu, Dünyayı Birbirine Yaklaştırmak İçin",
  "Kalpten doğan teknoloji: sevgi ve zekâyı birleştiren sıcak bir gelecek. Sizi korumak, güçlendirmek, ihtiyaç duyduğunuzda yanınızda olmak, sizi anlamak ve doğal biçimde etkileşim kurmak için tasarlanmıştır.",
  "Mesafeleri aşan insani bağlar kurmayı hedefliyoruz. Gerçek zekâ, ancak insanlıkla tamamlanır."
 ]
};
const original=new Map(), attrs=new Map(), optionValues=new Set();
let timer=0, active=false, observer;
const normalize=s=>s.trim().replace(/\s+/g,' ');
function translate(root){
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const n=walker.currentNode,p=n.parentElement;
  if(!p||p.closest('script,style,noscript,textarea,[contenteditable],.luvva-tr-artwork'))continue;
  const raw=n.nodeValue,key=normalize(raw),translated=Object.hasOwn(dict,key)?dict[key]:null;
  if(!translated||translated===key)continue;
  if(p.tagName==='OPTION'&&!p.hasAttribute('value')){p.setAttribute('value',p.value);optionValues.add(p);}
  original.set(n,{raw,translated:raw.replace(raw.trim(),()=>translated)});
  n.nodeValue=original.get(n).translated;
 }
 root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[lang="en"]').forEach(el=>{
 if(el.closest('.luvva-tr-artwork'))return;
 for(const attr of ['placeholder','aria-label','title','alt','lang']){
  let value=el.getAttribute(attr);
  let next=attr==='lang'&&value==='en'?'tr':Object.hasOwn(dict,value)?dict[value]:null;
  if(value&&next&&next!==value){
   let entries=attrs.get(el)||{};
   entries[attr]={value,next};attrs.set(el,entries);el.setAttribute(attr,next);
  }
 }
 });
 const code=document.getElementById('languageCode');if(code&&code.textContent!=='TR')code.textContent='TR';
 const cmt=document.querySelector('a.cmt-button');
 if(cmt){const u=new URL(cmt.href,location.href);if(!u.pathname.endsWith('/about-cmt-tr.html')){u.pathname=u.pathname.replace(/about-cmt(?:-ar)?\.html$/,'about-cmt-tr.html');cmt.href=u.pathname+u.search+u.hash;}}
}
function addPanels(){
 for(const [id,copy] of Object.entries(panels)){
  const sec=document.getElementById(id);if(!sec||sec.querySelector('.luvva-tr-artwork'))continue;
  const card=document.createElement('div');card.className='luvva-tr-artwork';card.lang='tr';
  const h=document.createElement('h2');h.textContent=copy[0];card.append(h);
  for(const line of copy.slice(1)){const p=document.createElement('p');p.textContent=line.replace(/ \| /g,' • ');card.append(p);}
  const img=sec.querySelector(':scope > img');if(img)sec.insertBefore(card,img);else sec.append(card);
 }
}
function refresh(){if(!active||document.documentElement.lang!=='tr')return;addPanels();translate(document.body);}
function restore(){
 active=false;clearTimeout(timer);if(observer)observer.disconnect();
 for(const [n,entry] of original){if(n.nodeValue===entry.translated)n.nodeValue=entry.raw;}original.clear();
 for(const [el,entries] of attrs){for(const [attr,entry] of Object.entries(entries)){if(el.getAttribute(attr)===entry.next)el.setAttribute(attr,entry.value);}}attrs.clear();
 for(const el of optionValues)el.removeAttribute('value');optionValues.clear();
}
function apply(){active=true;refresh();
 if(!observer)observer=new MutationObserver(()=>{if(!active)return;clearTimeout(timer);timer=setTimeout(refresh,40);});
 observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title','alt']});
}
window.luvvaTurkish={apply,restore};
})();