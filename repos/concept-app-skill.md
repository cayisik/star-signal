# concept-app-skill — Uygulama fikrini oynanabilir telefon ekranına ve döngülü videoya çeviren tek sayfalık ajan becerisi

**Repo:** https://github.com/hsynozdamar-byte/concept-app-skill · **Dil:** Markdown · **Lisans:** MIT

## Ne işe yarar?
concept-app, Claude Code'a küçük bir uygulama fikrini tek bir gerçek nesne etrafında tasarlatan bir beceridir (skill — ajana eklenen talimat dosyası). Örneğin odak zamanlayıcısı kara deliğe, aylık fotoğraf günlüğü altı pozluk filme dönüşür. Ajan fikri dört satırda yazar, akışı kurar, tarayıcıda oynanabilen 393 × 852'lik bir telefon ekranı yapar ve bunu 25-45 saniyelik döngülü videoya çeker.

Beceri yedi adımdan oluşur ve her adım gösterilebilir bir şeyle biter: fikri dört satırda yaz, akışı adımlara böl, önce ana ekranı yap, oynanabilir ve kaydedilebilir biçimde kur, elle iki kez dene, videoya çek, iki kısa satırla paylaş. README'deki örnekler arasında saat yaklaştıkça kızaran hatırlatma küresi, çevrilen kadranla başka şehirlerin radyosu, uyuyunca duran kaset ve iptal etmek için yırtılan abonelik kartı var.

## Kullanım alanları
- Sosyal medyada paylaşılacak konsept uygulama ve arayüz videosu hazırlamak.
- Bir uygulama fikrini gerçek geliştirmeye girmeden önce elle denenebilir hâle getirmek.
- Portfolyo için tek etkileşime odaklanan küçük ekranlar üretmek.
- Sıradan bir işi (hatırlatıcı, hava durumu, abonelik iptali) akılda kalan bir nesneyle yeniden düşünmek.
- Bir özelliğin tanıtımında uzun liste yerine tek bir "işte çalıştığı an" göstermek.
- Kendi tasarım becerini yazarken kısa ve sıralı bir örnek olarak incelemek.

## Avantajlar
- **Çok kısa ve okunur:** becerinin tamamı tek dosyada 68 satır; betik, paket veya API anahtarı içermiyor. Kurmadan önce birkaç dakikada denetlenir.
- **Önce fikri sınıyor:** iş, nesne, an ve geriye kalan yazılmadan çizime geçilmiyor; "peki ne yapıyor?" sorusu doğuran fikir değiştiriliyor.
- **Akışta tutarlılık kontrolü var:** son ekrandaki her fotoğraf, ad ve sayının önceki bir adımda girilmiş olması isteniyor.
- **Ana ekran kuralları somut:** nesne ekranın çoğunu kaplıyor, tek başlık ve hep aynı yerde duran tek ana düğme oluyor, tek vurgu rengi yalnız sıradaki işi gösteriyor. Ayarlar da nesneyi değiştiriyor: daha uzun süre, daha güçlü çekim demek.
- **Zayıf fikri erken eliyor:** diğer ekranlara geçmeden ana ekrana bakılıyor; o zayıfsa yeni ekranların kurtarmayacağı açıkça yazılı.
- **Video ile uygulama aynı yolu kullanıyor:** gerçek parmak ve kayıttaki dokunuşlar aynı durumu aynı işlevlerle değiştiriyor; video uygulamanın yapamadığını göstermemeli.
- **Kare kare kayıt yöntemi sağlam:** zaman 1/60 saniyelik adımlarla ilerletildiği için yavaş bilgisayarda da akıcı video hedefleniyor.
- **Paylaşım ayrıntıları düşünülmüş:** her dokunuş yumuşak bir noktayla görünüyor, video başladığı durumda bitiyor, ilk kare küçük resim olarak ayrıca kontrol ediliyor.
- **MIT lisanslı:** kendi işine göre değiştirip kullanabilirsin.

## Dezavantajlar
- **Örneklerin kaynağı yok:** README'deki 14 uygulama yalnız tek bir görselde duruyor; kod, prompt veya video paylaşılmamış. Aynı kaliteyi alacağını repodan doğrulayamazsın.
- **Hazır araç gelmiyor:** telefon şablonu, kayıt betiği ve ffmpeg komutu yok. Ajan bunları her seferinde yeniden yazar, sonuç modele ve oturuma göre değişir.
- **Kayıt adımı eksik tarif edilmiş:** "her kareyi kaydet" diyor ama hangi tarayıcı aracının kullanılacağını söylemiyor. 60 fps'de 25-45 saniye, 1.500-2.700 kare demek.
- **Görsel malzeme sana kalıyor:** insan, yemek ve mekân için fotoğraf veya render istiyor; bunların nereden bulunacağını ve kullanım hakkını anlatmıyor.
- **Marka ve telif uyarısı becerinin içinde yok:** README görseldeki simge ve adların sahiplerine ait olduğunu söylüyor, ama SKILL.md ajanı bu konuda uyarmıyor. Örneklerde Adobe Creative Cloud kartı, gerçek uygulama simgeleri ve Harry Potter'dan bilinen "Remembrall" adı geçiyor.
- **Kalite ölçütü göze bağlı:** "zayıfsa düzelt" deniyor, ancak puanlama, örnek karşılaştırma veya otomatik kontrol yok. Sonucu senin değerlendirmen gerekiyor.
- **Ürün değil konsept üretir:** çıktı tek HTML sayfasıdır; gerçek bildirim, uygulama kilidi veya veri bağlantısı kurmaz. Erişilebilirlik ve farklı ekran boyutları da geçmiyor.
- **Yeni ve denenmemiş:** iki commit'lik, bir günlük repo; bağımsız kullanıcı yorumu bulunamadı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **0** · Fork: **0** · Açık issue/PR: **0** · Son commit: [2026-12-29](https://github.com/hsynozdamar-byte/concept-app-skill/commit/3f84bf4a40357620b1b32d7e4c72128c5ff59907) · Son sürüm: yok · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/hsynozdamar-byte/concept-app-skill)
- Değerlendirme (2026-12-30): **aktif, çok yeni** — repo 29 Aralık 2026'da açıldı, iki commit de aynı kişiden. Bakım geçmişi henüz yok; tek metin dosyası olduğu için bakım riski düşük. İnceleme dosyalar okunarak yapıldı, beceriyle uygulama üretilip denenmedi.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `git clone https://github.com/hsynozdamar-byte/concept-app-skill`, ardından `cp -r concept-app-skill/concept-app ~/.claude/skills/`. Bu bir kopyadır; repo güncellenirse kopyalamayı yinele.
- **Senaryo:** Bitki sulama hatırlatıcısı konsepti → **Nasıl kullanılır:** Ajandan önce yalnız dört satırlık fikri (iş, nesne, an, geriye kalan) iste; üç farklı nesne önerisinden birini seçmeden kod yazdırma.
- **Senaryo:** Arayüz videosu çekmek → **Nasıl kullanılır:** Kayıt için Playwright gibi bir tarayıcı aracını ve ffmpeg'i isteğinde açıkça belirt; önce 2-3 saniyelik deneme al, sonra tam videoya geç.
- **Senaryo:** Düzenli konsept paylaşmak → **Nasıl kullanılır:** İlk başarılı işten çıkan telefon çerçevesini ve kayıt betiğini beceri klasörüne ekle, SKILL.md'den bunlara yönlendir; her seferinde sıfırdan yazılmasın.
- **Senaryo:** Fikri müşteriye veya ekibe göstermek → **Nasıl kullanılır:** Videonun yanında oynanabilir HTML'yi de ver; en küçük, en büyük ve yanlış seçimi elle deneyip konsept olduğunu açıkça yaz.
- **Senaryo:** Claude dışı bir ajanla kullanmak → **Nasıl kullanılır:** SKILL.md düz Markdown olduğundan Codex veya Cursor'a talimat olarak verilebilir; README yalnız Claude Code'u anlatır, diğerlerinde kendin dene.

## Alternatifler
- **open-ui** — Yeni ekran üretmek değil, gerçek uygulamalardaki etkileşimleri inceleyip ilham almak istiyorsan.
- **emilkowalski-skills** — Gerçek bir üründe animasyon ve arayüz kalitesini yükseltecek daha geniş kurallar arıyorsan.
- **hyperframes** — Asıl ihtiyacın hazır araçlarla HTML'den video üretmekse.
- **video-shotcraft** — Var olan bir ürünün gerçek ekran görüntülerinden tanıtım filmi yapacaksan.
- **cinecode** — Telefon ekranı değil, sesiyle birlikte kodla yapılmış kısa film veya reklam istiyorsan.
- **tastelab** — Aynı arayüzün birkaç taslağını yan yana karşılaştırmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Tek etkileşimli, paylaşılabilir konsept ekranlar yapmak istiyorsan ve kısa bir çalışma sırası sana yetiyorsa; kayıt aracını ve görselleri kendin tamamlayacaksan.
- ❌ **Kullanma:** Hazır şablon ve tek komutla video, yayınlanabilir bir mobil uygulama ya da örneklerdeki kalitenin garantisini bekliyorsan.
