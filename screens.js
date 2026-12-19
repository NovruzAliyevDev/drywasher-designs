// Ekranların siyahısı: hər hissə, kimin üçündür, hər ekranın adı və nə göstərdiyi.
window.GROUPS = [
  {
    id: "musteri", name: "Müştəri tətbiqi", color: "#F28C28",
    who: "Maşın sahibi telefonunda: sifariş verir, işçini izləyir, ödəyir, qiymət verir.",
    screens: [
      { file: "Main", w: 390, h: 844, name: "Giriş", desc: "Telefon nömrəsi və SMS ilə gələn 4 rəqəmli kodla giriş. Dil seçimi: AZ, RU, EN." },
      { file: "customer/Order", w: 390, h: 844, name: "Ünvan və maşınlar", desc: "Ünvan və yuyulacaq maşınlar seçilir, hər maşına çöl və ya daxili təmizlik. Daxili təmizlikdə “yanında olmalısınız” xəbərdarlığı çıxır." },
      { file: "customer/Slot", w: 390, h: 844, name: "Saat aralığı", desc: "Yalnız bu gün üçün. Ən tez boş aralıq və işçisi olan digər aralıqlar. İşçiyə qeyd və maşının yerinin şəkli." },
      { file: "customer/NoSlots", w: 390, h: 844, name: "Boş vaxt yoxdur", desc: "Bu gün üçün yer qalmayanda görünür. Müştəri sabah üçün xatırlatma istəyə bilər." },
      { file: "customer/Checkout", w: 390, h: 844, name: "Təsdiq və ödəniş", desc: "Qiymət sətirləri, ilk sifariş endirimi, kart və ya nağd seçimi, ləğv qaydası." },
      { file: "customer/Tracking", w: 390, h: 844, name: "İşçi yoldadır", desc: "Xəritədə işçi, gəliş vaxtı, sifarişin addımları, işçiyə zəng, ləğv." },
      { file: "customer/Change", w: 390, h: 844, name: "Dəyişiklik təklifi", desc: "İşçi maşının növünü düzəldir (məs. SUV → Minivan). Müştəri yeni qiyməti təsdiqləyir və ya rədd edir." },
      { file: "customer/Rating", w: 390, h: 844, name: "Qiymətləndirmə və çay pulu", desc: "İşdən əvvəl və sonra şəkillər, ulduz, şərh, kartla çay pulu." },
      { file: "customer/Support", w: 390, h: 844, name: "Dəstək çatı", desc: "Sifarişlə bağlı dispetçerə yazmaq, şəkil göndərmək. Burada pulsuz təkrar yuma təklif oluna bilər." },
      { file: "customer/Profile", w: 390, h: 844, name: "Profil", desc: "Ünvanlar, maşınlar, kartlar, sifariş tarixçəsi, dil, hesabı silmək." }
    ]
  },
  {
    id: "isci", name: "İşçi tətbiqi", color: "#1E6B3F",
    who: "Şirkətin yuyucusu telefonunda: sifarişi qəbul edir, gedir, şəkil çəkir, işi bitirir.",
    screens: [
      { file: "washer/Today", w: 390, h: 844, name: "Bugünkü sifarişlər", desc: "Yeni təyinat 15 dəqiqəlik qəbul vaxtı ilə: “Qəbul et” və ya “Gedə bilmirəm”. Növbəti sifarişlər və “Yoldayam”." },
      { file: "washer/Arrived", w: 390, h: 844, name: "Çatdım", desc: "Müştərini gözləmə sayğacı (15 dəq), daxili təmizlik xəbərdarlığı, zəng, dəyişiklik təklifi, “Müştəri tapılmadı”." },
      { file: "washer/BeforePhotos", w: 390, h: 844, name: "Əvvəl şəkilləri", desc: "Hər maşın üçün məcburi şəkillər, yalnız kameradan. İnternet olmayanda növbəyə düşür. Sonra “İşə başladım”." },
      { file: "washer/Finish", w: 390, h: 844, name: "İşi bitirmək", desc: "Sonra şəkilləri, nağd sifarişdə pulun alındığını təsdiq, “Bitirdim”." },
      { file: "washer/Cash", w: 390, h: 844, name: "Nağd balans və hesabatım", desc: "İşçinin üzərindəki nağd pul və limiti, ofisə təhvillər, bu gün və bu ay üzrə rəqəmlər." }
    ]
  },
  {
    id: "admin", name: "Admin panel", color: "#10161F",
    who: "Dispetçer və admin kompüterdə: sifarişləri idarə edir, qiymətləri və qaydaları qurur.",
    screens: [
      { file: "admin/Board", w: 1440, h: 1080, name: "Canlı lövhə", desc: "Dispetçerin əsas ekranı: xəbərdarlıqlar, işçisiz qalan sifarişlər növbəsi, bugünkü bütün sifarişlər." },
      { file: "admin/Order", w: 1440, h: 1080, name: "Sifariş detalı", desc: "Bir sifarişin tarixçəsi və şəkilləri. İşçini dəyişmək, ödəniş, ləğv, geri qaytarma, pulsuz təkrar yuma." },
      { file: "admin/PhoneOrder", w: 1440, h: 1060, name: "Telefon sifarişi", desc: "Zəng edən müştəri üçün dispetçer sifarişi əl ilə yaradır. Ödəniş nağddır." },
      { file: "admin/Settings", w: 1440, h: 1300, name: "Qiymətlər və parametrlər", desc: "Admin: qiymət cədvəli, yuma müddətləri, limitlər və vaxtlar kimi sistem parametrləri." },
      { file: "admin/Zones", w: 1440, h: 1000, name: "Zonalar və dayandırma", desc: "Xidmət zonaları, zona haqqı və işçiləri. Hava pis olanda zonada sifarişləri dayandırmaq." },
      { file: "admin/Reports", w: 1440, h: 1000, name: "Hesabatlar", desc: "Gəlir, sifarişlər, ləğvlər, reytinq, işçi hesabatı, nağd balanslar. Excel-ə ixrac." }
    ]
  },
  {
    id: "sayt", name: "Veb sayt", color: "#B5520B",
    who: "Tətbiqi yükləməyən müştəri brauzerdə: xidmətlə tanış olur, sifariş verir, izləyir.",
    screens: [
      { file: "web/Landing", w: 1440, h: 2760, name: "Ana səhifə", desc: "Xidmət haqqında, necə işləyir, qiymətlər, zonalar, suallar və sifariş düyməsi." },
      { file: "web/Track", w: 390, h: 844, name: "İzləmə səhifəsi (mobil)", desc: "Saytdan sifariş verən müştəri statusu telefonda izləyir və dəyişiklik təklifinə cavab verir." }
    ]
  }
];
