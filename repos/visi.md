# visi — React uygulamalarında ajan durumunu mimiklerle gösteren avatar

**Repo:** https://github.com/joshkim456/visi · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
visi, yapay zekâ ajanının ne yaptığını gösteren hareketli bir React avatarıdır. Dinleme, düşünme, konuşma ve çalışma durumlarını; sakin, meraklı veya şaşkın gibi duygularla birleştirir. Ajan bir düğmeyi önerince avatar ona bakabilir. Karakter WebGL ile çizilir, uygulaman olayları ona bildirir. Bir sohbet modeli veya sesli asistan değildir.

## Kullanım alanları
- Sesli asistanda mikrofonun dinlediğini belli etmek.
- Uzun işlemde ajanın çalıştığını göstermek.
- Kullanıcının bakmasını istediğin forma dikkat çekmek.
- Kendi karakterine tepki eklemek.

## Avantajlar
- **Durum ve duygu ayrı:** ajan aynı anda düşünürken meraklı görünebilir.
- **Kontrol sende:** bakış, süre ve anlatım gücü ayarlanabiliyor.
- **Özel karakter desteği** ve şeffaf arka plan var.
- **Next.js ile kullanılabilir;** lisans MIT.

## Dezavantajlar
- **Yalnız React 18/19 hazır:** Vue ve Svelte desteği PR olarak bekliyor.
- **WebGL ister:** ilk sunucu HTML'inde avatar değil boş tuval gelir.
- **Durumu kendisi bilmez:** yanlış olay gönderirsen yanlış mimik gösterir.
- **Tek başına erişilebilir değil:** "dinliyor" bilgisini yazı veya ekran okuyucu mesajıyla da vermelisin.
- **Dikkat dağıtabilir:** sürekli bakış ve hareket özellikle uzun metinde yorucu olur.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **419** · Fork: **36** · Açık issue/PR: **3** · Son commit: [2026-12-23](https://github.com/joshkim456/visi/commit/54a88aab0e689da2245fb28ac2a215922de4ba91) · Son sürüm: [v0.3.0](https://github.com/joshkim456/visi/releases/tag/v0.3.0) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/joshkim456/visi)
- Değerlendirme (2026-12-30): **genç** — 12 Aralık 2026'da açıldı, 0.3.0 yayımlandı, son değişiklik 23 Aralık. Belgeler incelendi, performans ölçülmedi.

## Best practices
- **Senaryo:** Sesli asistan → **Nasıl kullanılır:** Mikrofon gerçekten açılınca `listen()` çağır, yanında "Dinliyor" yazısını göster.
- **Senaryo:** Hata durumu → **Nasıl kullanılır:** Başarısız işlemde yalnız üzgün yüz değil, ne yapılacağını anlatan metin ver.
- **Senaryo:** Hareket → **Nasıl kullanılır:** Azaltılmış hareket seçen kullanıcıda ifadeyi sabit tut, sekme gizlenince çizimi durdur.

## Alternatifler
- **Rive** — Karakter ve geçişleri görsel araçta tasarlayacaksan.
- **Lottie** — Hazır, sabit bir animasyon yetiyorsa.
- **Basit durum yazısı** — En açık, hafif ve erişilebilir çözüm gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** React ajanının durumunu metne ek olarak sevimli mimiklerle göstermek istiyorsan.
- ❌ **Kullanma:** Tüm arayüz çatılarını desteklemen, WebGL'siz çalışman veya ciddi kurumsal ton kullanman gerekiyorsa.
