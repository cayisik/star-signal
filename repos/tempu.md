# TEMPU — Mac’te ses kayıtları ve MIDI partilerini yapay zekâ ile düzenleyen müzik stüdyosu

**Repo:** https://github.com/ethanplusai/tempu · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
TEMPU çok kanallı düzenleme ekranının yanına bir sohbet alanı koyar. Bir melodi mırıldanıp Ollama, Codex veya Claude Code’dan eşlik isteyebilir, ardından notaları tek tek değiştirebilirsiniz.

Studio Link tarafındaki state ve propose yolları ile tarayıcıdaki MIDI dosyası yazımı ayrı yerlerde. Bir düzenleme önerisinin içeriğini görmeniz dışa aktarılmış dosyanın güncellendiğini kanıtlamaz. Dosyayı farklı bir okuyucuda açıp bölge sürelerini karşılaştırın. İlgili dosyalar — [studio_link.py](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/studio_link.py) ve [Web/midi.js](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/Web/midi.js).

**Depo yapısı.** [İncelenen sürümde](https://github.com/ethanplusai/tempu/tree/5969b5148eb88bdd7b88506c5a6950fdf067a0ad) GitHub tarafından listelenen 101 dosyanın 12 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `Web/` (38), `Studio/` (20) ve `Tests/` (14). `Web/` altında en sık görülen uzantıların dağılımı 28 `.js`, 9 `.css` ve 1 `.html`. Test adlandırmasına uyan 6 kaynak dosyası arasında [Tests/check.sh](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/Tests/check.sh) ve [Tests/VocalSweep.cpp](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/Tests/VocalSweep.cpp) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/check.yml](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/.github/workflows/check.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Konuşarak bir düzenleme istemekle mikrofondan kayıt almak için kullanılan yolları ayırın. Birincisinde beklenen çıktı talimat metni, ikincisinde ise süresi ve konumu belli bir ses bölgesidir.

Bir düzenleme önerisini kabul ederken seçili bölgenin bitiş zamanını da kaydedin. Yanındaki boşluk kısaldığında sonraki konuşma istemeden öncekinin üzerine binebilir.

## Kullanım alanları
- Vokal taslağına bas partisi yazmak.
- MIDI klavyeyle bir motif kaydetmek.
- Aynı kayıtta farklı perde düzeltme ayarlarını dinlemek.

## Avantajlar
- Komut diktesi Mac’te işlenir ve gönderimden önce düzeltilebilir.
- Piyano rulosunda ajanın önerdiği notaları düzenleyebilirsiniz.
- Ses yerine nota ve zamanlama taslağı paylaşabilirsiniz.

## Dezavantajlar
- Uygulama macOS’a özgü.
- Sistem girişini tek kanallı 24 bit WAV olarak kaydeder.
- Serbest kayıt beş dakika, komut diktesi iki dakika ile sınırlı.
- Canlı dinlemede cihaz gecikmesine yaklaşık 16 ms işlem süresi eklenir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **202** · Fork: **34** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/ethanplusai/tempu/commit/5969b5148eb88bdd7b88506c5a6950fdf067a0ad) · Son sürüm: yok · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/ethanplusai/tempu)
- Değerlendirme (2026-12-27): aktif, henüz GitHub sürümü yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/ethanplusai/tempu/commits/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/) 2026-12-16 ile 2026-12-22 arasındaki 5 ayrı güne dağılıyor. Bunların 6 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-22 · 5969b51](https://github.com/ethanplusai/tempu/commit/5969b5148eb88bdd7b88506c5a6950fdf067a0ad) — 11 dosyada 377 satır eklenmiş, 42 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Web/activity.js` ve `Studio/AgentActivity.swift`.

- [2026-12-21 · e2820ca](https://github.com/ethanplusai/tempu/commit/e2820ca985d90fe337b18bfc886a376121781801) — 14 dosyada 818 satır eklenmiş, 84 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Web/customer.js` ve `Studio/Customer.swift`.

- [2026-12-20 · 224079e](https://github.com/ethanplusai/tempu/commit/224079ea1f104798a4c78e214d331df8f1d5b00f) — 3 dosyada 4 satır eklenmiş, 4 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Info.plist` ve `README.md`.

## Best practices

**Dosya alışverişinde kayıp kontrolü**

TEMPU içinde kaydedilen konuşma bölgesinin başlangıç ve bitişini düzenleme öncesinde işaretleyin. Deneme dosyasını oluşturduktan sonra bir kopyasına hiç dokunmayın. İkinci kopyada yalnızca tek bir öğeyi değiştirin ve yeni adla kaydedin. Önizlemeyi kapatın, çıktıyı yeniden açın ve değişiklik yapılmayan bölümlerin de korunduğunu doğrulayın. Aynı araçla açıldığında doğru görünen bir dosya başka bir okuyucuda eksik görünebilir. Teslimi alacak kişinin kullanacağı yazılımı ikinci kontrol olarak seçmek bu farkı erken gösterir.

Girişte ve çıkışta örnekleme hızını kaydedin. Kısa bir bölgenin başlangıcı aynı kalsa bile uzun bir konuşmanın sonunda zaman farkı oluşabilir. Kaydın başında ve sonunda yer alan iki belirgin sesi referans seçin. İkisi de aynı miktarda kaydıysa sabit başlangıç gecikmesini inceleyin. Fark sona doğru büyüyorsa zaman ölçeği veya örnekleme hızı dönüşümü daha uygun bir inceleme noktasıdır. Düzenleme kararını vermeden önce bu iki durumu ayırın.

- **Senaryo:** Vokal kaydı → **Nasıl kullanılır:** Kablolu kulaklıkla kısa bir deneme yapıp Offset ile zamanlamayı düzeltin.
- **Senaryo:** Melodi paylaşımı → **Nasıl kullanılır:** Draft for chat ile çıkarılan en fazla 64 notayı göndermeden inceleyin.
- **Senaryo:** Perde düzeltme → **Nasıl kullanılır:** Tek sesli kayıtta Natural ayarını özgün kayıtla karşılaştırın.

**Uygulama örneği.** Kendi kaydettiğiniz kısa bir konuşmayı ve sessiz bir MIDI bölgesini aynı projede tutun. Bir bölgeyi taşıdıktan sonra diğerinin başlangıç zamanını kontrol edin. Ardından proje kopyasını yeniden açın. Görünümdeki konum, diskte saklanan zaman ve dışa aktarılan sesin başladığı nokta farklı olabilir. Deneme için konuşmanın başında ayırt edilebilir tek bir el çırpması kullanabilirsiniz.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/ethanplusai/tempu/blob/5969b5148eb88bdd7b88506c5a6950fdf067a0ad/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
GarageBand ve Logic Pro ile karşılaştırırken temel soruyu kaydın hangi aşamasında yardım istediğiniz belirler. Çok sayıda mikrofonun yönlendirilmesiyle sohbet üzerinden küçük bir düzenleme önerisi almak aynı iş değildir. Mevcut projeden yalnız kısa bir konuşma bölgesini kopyalayarak dosya aktarımını ve zaman bilgisinin korunmasını sınayın.

- **GarageBand** — Hazır sanal enstrümanlarla hızlı kayıt için.
- **Logic Pro** — Uzun ve çok mikrofonlu kayıtlar için.

## Karar özeti
- ✅ **Kullan:** Mac’te kısa müzik fikirlerini ajanla geliştirip notalara müdahale etmek istiyorsan.
- ❌ **Kullanma:** Kesintisiz uzun stereo giriş kaydı gerekiyorsa.
