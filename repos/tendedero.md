# tendedero — macOS'ta her ekran görüntüsünü ekranın üstündeki "çamaşır ipine" asan küçük, ücretsiz, açık kaynak bir yerel uygulama

**Repo:** https://github.com/alejandrobujan/tendedero · **Dil:** Swift (AppKit + SwiftUI) · **Lisans:** MIT (kod için; "Tendedero" adı ve ikonu lisans dışı)

## Ne işe yarar?
macOS'ta ekran görüntüsü çektikçe, görüntü masaüstüne düşmek yerine ekranın hemen üstünde gizli duran bir "ip" üzerinde sıralanır. Fareyi menü çubuğuna getirince ip aşağı kayar; uzaklaşınca kaybolur. Tıklayınca kopyalar, basılı tutunca sistem Markup ile işaretler, sürükleyince uygulamaya/dosyaya/kutuya gönderir — hepsi tamamen yerel, ağ bağlantısı olmadan.

## Kullanım alanları
- Ekran görüntülerini masaüstünde biriktirmeden geçici bir alanda tutmak (Inbox modu: masaüstü ve yüzen küçük önizleme devre dışı).
- UI incelemesi / hata raporu: arka arkaya alınan görüntüleri sohbet veya issue aracına sürükleyip atmak.
- Eğitim videosu, dokümantasyon, blog yazımı: görüntüleri anında yakalayıp düzenlemek.
- Ekran kaydı (screen recording) almak, ip üzerinde oynat butonuyla önizleyip yerinde kırpmak.
- Panoya kopyalanan görselleri (Preview'dan, tarayıcıdan) ip üzerinde yakalamak (isteğe bağlı).
- Üçüncü parti bir ekran görüntüsü aracının kaydettiği klasörü izleyip görüntüleri ip üzerine almak.

## Avantajlar
- Tamamen ücretsiz, açık kaynak (MIT) ve yerel: hesap yok, ağ erişimi yok, analitik yok.
- Çok hafif: ~1,7 MB, yerel Swift; Apple silicon ve Intel dahil tek sürüm.
- Developer ID ile imzalı ve Apple tarafından notarize edilmiş — Gatekeeper sorunu yaşatmaz.
- Düşünülmüş ergonomi: ip tam üst kenarda gizli durur, sadece gerektiğinde iner; masaüstü fiilen boşalır.
- İyi bir paket: menü çubuğu seçenekleri (boyut, ip kapasitesi 25/50/100, kısayol ⌃⌥T, oturum açılışında başlatma, izlenecek klasörler).
- Geniş yerelleştirme (Türkçe dahil ~10 dil) ve hızlı geliştirme ritmi; sürümden günler sonra topluluk PR'larıyla zenginleşiyor.

## Dezavantajlar
- Çok yeni bir proje (ilk sürüm 7 Ekim 2026): uzun vadeli bakım ve sürdürülebilirlik henüz kanıtlanmadı.
- Sadece macOS 14 Sonoma+; Windows/Linux yok (topluluk yapımı "Clothesline" adlı C#/WPF portu ayrı bir proje).
- Gerçek bir "ekran görüntüsü yöneticisi" değil: arşivleme, etiket, OCR, düzenleme (Markup dışında) yok — sadece geçici bekleme alanı.
- Sistem ekran görüntüsü kısayollarına bağlı: Xnip, Shottr gibi araçlarla yakalama yapıyorsanız doğrudan yakalayamaz (klasör izleme ile köprü kurulabilir).
- Lisans tuzağı: kod MIT ama "Tendedero" adı ve ikonu kapsam dışı — fork'lar kendi markasını kullanmak zorunda.
- Açık hata kaydı: "The line always not responding" (#67) gibi yanıt verme sorunları ve çoklu monitör davranışı için olgunlaşma sürüyor; toplu silme, sabitleme, kopyalanan metni asma gibi istekler henüz karşılanmadı.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **3.498** · Fork: **306** · Açık issue/PR: **53** · Son push: 2026-12-02 · Son sürüm: **v2.1.1** (2026-11-24)
- Son commit: 14 Eki 2026 · Yıldız: ~2,2k · Çatal: 186 · Açık issue: 13 · Açık PR: 20 · Son sürüm: v1.5.0 (11 Eki 2026)
- Değerlendirme: **çok aktif** — 8 günde 6 sürüm, ~50 commit, dünya çapında topluluk katkısı (Trendshift'te günün #2 Swift repolarından). Ancak henüz bir haftalık bir proje olduğu için "istikrarlı/olgun" demek erken; X'teki ~1M görüntülenmeli lansman sonrası yıldız artış hızı normalleşmeye başladı.

## Best practices
- **UI incelemesi/hata raporu akışı** → Inbox modunu aç (masaüstü ve küçük önizleme kapanır), ip boyutunu "medium", kapasiteyi 25 yap. Hata görüntüsünü al, ipin üzerinden doğrudan Slack/Jira penceresine sürükle; ip üzerindekiler kopya olarak kalır, işin bitince çarpıyla bırak.
- **Shottr/Xnip kullanıyorsan** → Dosya kaydetmeden çalışmak için: Shottr'da çek → **Esc** (kopyala) ve Tendedero menüsünden **"Kopyalanan görselleri as"**ı aç — görsel anında ipe asılır (pratikte doğrulandı; yalnızca saf görsel kopyaları asılır, dosya/metin taşıyan kopyalar bilinçli olarak atlanır). Klasöre kaydetmeyi tercih ediyorsan alternatif: Shottr'un kayıt klasörünü sabitle ve "Also watch folders" ile ekle (en fazla 3 klasör).
- **Gizlilik hassasiyeti olan ortam** → "Hang copied images" seçeneğini kapalı tut (parola yöneticilerinin "private" işaretli içerikleri zaten atlanır) ve ilk kurulumda ipin ağ izni istemediğini Little Snitch/LuLu ile teyit et; kurumsal makinede Inbox modu kapalıyken masaüstü davranışını değiştirmediğini doğrulayarak dene.
- **Çoklu monitör** → İpi ikinci ekranda da kullanacaksan menü çubuğundan ilgili ekranı hedefle, fotoğraf boyutunu "small" yap; tam ekran uygulama (sunum/oyun) sırasında ipin gizlenme davranışını "Bring the line down" ayarından ihtiyacına göre kapat.
- **Katkı/çeviri** → Çeviriler `Sources/Tendedero/Resources` altında `.lproj` klasörlerinde; PR göndermeden önce `swift scripts/check-strings.swift` ile eksik metin kontrolü çalıştır. Kaynaktan derleme: `scripts/build-app.sh` (Xcode şart değil, ad-hoc imza ile derlenir).

## Alternatifler
- **macOS yerleşik yüzen önizleme + masaüstü** — hiç araç kurmak istemiyorsan, sadece son görüntüye hızlı erişim yeterliyse.
- **CleanShot X / Shottr / Xnip** — açıklama (annotation), kaydırmalı yakalama, OCR, bulut paylaşımı gibi gerçek "yönetim" ihtiyaçlarında; Tendedero yerine değil, yanına.
- **Yoink / Dropover** — sadece görsel değil, her türlü dosya/içerik için genel "geçici raf" isteyenlere.
- **Paste / Maccy** — ihtiyaç masaüstü temizliği değil, pano geçmişi ise.
- **Clothesline (C#/WPF portu)** — Windows'ta aynı "çamaşır ipi" fikrini isteyenler için.

## Karar özeti
- ✅ **Kullan:** Çok ekran görüntüsü alıyor ve masaüstünün birikmesini istemiyorsan; görüntüyü hızlıca bir sohbete/dosyaya sürüklemek iş akışındaysa; ücretsiz, yerel, gizlilik dostu ve notarize bir araç arıyorsan.
- ❌ **Kullanma:** Görüntüleri etiketleyip arşivlemek, OCR/çizim/uzun yakalama gibi ileri düzenleme yapmak istiyorsan; macOS 14 öncesi bir sürümdeysen; kurumsal ortamda uzun süredir bakımda olan olgun bir yazılım zorunluysa veya markanı değiştirmeden fork yayınlamayı düşünüyorsan.
