# visi — React uygulamalarında ajan durumunu mimiklerle gösteren avatar

**Repo:** https://github.com/joshkim456/visi · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
visi, yapay zekâ ajanının ne yaptığını gösteren hareketli bir React avatarıdır. Dinleme, düşünme, konuşma ve çalışma durumlarını; sakin, meraklı veya şaşkın gibi duygularla birleştirir. Ajan bir düğmeyi önerince avatar ona bakabilir. Karakter WebGL ile çizilir, uygulaman olayları ona bildirir. Bir sohbet modeli veya sesli asistan değildir.

Avatarın iki ayrı bilgisi vardır. Durum, ajanın ne yaptığını anlatır: bekliyor, dinliyor, düşünüyor, konuşuyor veya çalışıyor. Duygu ise nasıl göründüğünü belirler; on bir hazır ad arasından seçebilir veya üç sayıyla ara bir ifade kurabilirsin. Böylece "düşünüyor ama meraklı" ile "düşünüyor ve kararsız" aynı yüz olmak zorunda kalmaz.

Uygulaman zaten bildiği olayları avatara iletir. Uzun iş 0,6 saniyeyi geçerse karakter top biçimine toplanır; daha kısa işlerde boşuna şekil değiştirmez. `target` ile bir düğmeyi gösterdiğinde önce gözler, sonra baş ve omuz o yöne döner.

## Kullanım alanları
- Sesli asistanda mikrofonun dinlediğini belli etmek.
- Uzun işlemde ajanın çalıştığını göstermek.
- Kullanıcının bakmasını istediğin forma dikkat çekmek.
- Kendi karakterine tepki eklemek.
- Eğitim uygulamasında doğru cevaptan sonra kısa onay hareketi göstermek.
- Kullanıcı konuşurken karakterin başını hafifçe sallamasını sağlamak.
- Rezervasyon ekranında önerilen saati bakışla işaret etmek.

## Avantajlar
- **Durum ve duygu ayrı:** ajan aynı anda düşünürken meraklı görünebilir.
- **Kontrol sende:** bakış, süre ve anlatım gücü ayarlanabiliyor.
- **Özel karakter desteği** ve şeffaf arka plan var.
- **Next.js ile kullanılabilir;** lisans MIT.
- **Geçici duygu kendiliğinden biter:** `hold` süresi dolunca dinlenme ifadesine döner. Uygulamanın her sevinçten sonra ayrıca sıfırlama kodu yazması gerekmez.
- **Abartı tek sayıyla azaltılır:** `expressiveness` 1'den 0'a indikçe yüz ve omuz hareketi küçülür. Aynı karakteri çocuk oyununda canlı, iş ekranında sakin kullanabilirsin.
- **Titreme yatıştırılabilir:** `settleMotion` ifadeyi korurken tekrarlanan sıçrama ve göz oynatmayı azaltır; uzun okuma sırasında rahatlatıcı olur.
- **Ajan aracı hazır:** model, belirlediğin araç üzerinden duygu seçebiliyor. Yine de hangi olayda hangi yüzün gösterileceğine uygulaman son sözü verebilir.

## Dezavantajlar
- **Yalnız React 18/19 hazır:** Vue ve Svelte desteği PR olarak bekliyor.
- **WebGL ister:** ilk sunucu HTML'inde avatar değil boş tuval gelir.
- **Durumu kendisi bilmez:** yanlış olay gönderirsen yanlış mimik gösterir.
- **Tek başına erişilebilir değil:** "dinliyor" bilgisini yazı veya ekran okuyucu mesajıyla da vermelisin.
- **Dikkat dağıtabilir:** sürekli bakış ve hareket özellikle uzun metinde yorucu olur.
- **Olumsuz yüz yanlış anlaşılabilir:** hata yüzünden "angry" veya "disdainful" görünmek, kullanıcıyı suçlanıyormuş gibi hissettirebilir. Bütün duygu listesini ajana açma.
- **Yavaş ağda boşluk görünür:** çizim tarayıcı kodu yüklendikten sonra başlar. Başlangıç alanı ayrılmazsa sayfa aşağı kayabilir.
- **Sesle eşleme senin işindir:** konuşma kipi ritim verir, ama gerçek ses parçasına bağlamadığın sürece ağız ve bakış yanlış anda sürebilir.
- **Ürün kişiliğini etkiler:** sevimli yüz her işte güven oluşturmaz; ödeme hatası veya sağlık sonucunda sade metin daha uygun olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **419** · Fork: **36** · Açık issue/PR: **3** · Son commit: [2026-12-23](https://github.com/joshkim456/visi/commit/54a88aab0e689da2245fb28ac2a215922de4ba91) · Son sürüm: [v0.3.0](https://github.com/joshkim456/visi/releases/tag/v0.3.0) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/joshkim456/visi)
- Değerlendirme (2026-12-30): **genç** — 12 Aralık 2026'da açıldı, 0.3.0 yayımlandı, son değişiklik 23 Aralık. Belgeler incelendi, performans ölçülmedi.

## Best practices
- **Senaryo:** Sesli asistan → **Nasıl kullanılır:** Mikrofon gerçekten açılınca `listen()` çağır, yanında "Dinliyor" yazısını göster.
- **Senaryo:** Hata durumu → **Nasıl kullanılır:** Başarısız işlemde yalnız üzgün yüz değil, ne yapılacağını anlatan metin ver.
- **Senaryo:** Hareket → **Nasıl kullanılır:** Azaltılmış hareket seçen kullanıcıda ifadeyi sabit tut, sekme gizlenince çizimi durdur.
- **Senaryo:** Olay eşleme → **Nasıl kullanılır:** Önce beş durum için küçük bir tablo yap. Her satıra hangi gerçek olayın başlattığını, hangisinin bitirdiğini ve hata olursa ne görüneceğini yaz.
- **Senaryo:** Yer ayırmak → **Nasıl kullanılır:** Tuvalin kapladığı alana sabit en ve boy ver. JavaScript kapalı veya WebGL hatalıyken aynı yerde sade bir simge ve durum yazısı göster.
- **Senaryo:** Bakış → **Nasıl kullanılır:** Düğme önerildiğinde yalnız iki üç saniye bak ve sonra hedefi bırak. Kullanıcı başka alana yazmaya başlamışsa bakışı hemen sonlandır.
- **Senaryo:** Duygu sınırı → **Nasıl kullanılır:** Ajanın seçebileceği listeyi sakin, sıcak, meraklı ve kararsız ile başlat. Kızgın veya küçümseyen ifadeyi hata iletisine bağlama.
- **Senaryo:** Performans → **Nasıl kullanılır:** Aynı sayfada tek canlı avatar kullan. Mesaj geçmişindeki eski avatarları durağan görsele çevir ve düşük güçlü telefonda ısıyı ölç.
- **Senaryo:** Kullanıcı testi → **Nasıl kullanılır:** Beş kişiye yazısız "dinliyor" ve "düşünüyor" kayıtlarını göster. Ayırt edemiyorlarsa animasyonu artırmak yerine açık yazıyı kalıcı yap.

## Alternatifler
- **Rive** — Karakter ve geçişleri görsel araçta tasarlayacaksan.
- **Lottie** — Hazır, sabit bir animasyon yetiyorsa.
- **Basit durum yazısı** — En açık, hafif ve erişilebilir çözüm gerekiyorsa.
- **Ready Player Me** — Soyut yüz değil, insan benzeri 3B karakter gerekiyorsa.
- **winkfold** — Ajan durumu değil, kullanıcılar için kararlı avatar lazımsa.

## Karar özeti
- ✅ **Kullan:** React ajanının durumunu metne ek olarak sevimli mimiklerle göstermek istiyorsan.
- ❌ **Kullanma:** Tüm arayüz çatılarını desteklemen, WebGL'siz çalışman veya ciddi kurumsal ton kullanman gerekiyorsa.
