# popost — Sosyal medya bağlantılarından düzenlenebilir video ve görsel projeleri oluşturan ajan becerisi

**Repo:** https://github.com/PopostAI/popost · **Dil:** TypeScript · **Lisans:** Popost License (Apache 2.0 + ek ticari koşullar)

## Ne işe yarar?
Popost, bir sosyal medya bağlantısındaki video veya görsel gönderinin yapısını çözüp aynı kurguyu senin konun, metnin ve görsellerinle yeniden kuran bir ajan becerisi ve komut satırı aracıdır. Bağlantıyı ve kısa tarifini ajana verirsin; o referansı inceler, kendi sürümünü üretir ve bitmiş dosyanın yanında düzenlenebilir projeyi teslim eder. Görsel gönderiler tuval düzenleyicide, videolar Studio'da açılır. Metin, katman ve zaman çizelgesi kod olarak kaldığı için küçük bir düzeltmede her şeyi yeniden üretmek gerekmez.

İş akışı üç parçadan oluşur. Önce tek komutla beceriyi kurarsın (`npm install -g popost && popost install`), sonra ajana referans bağlantısını ve kısa içerik tarifini yapıştırırsın. Ajan ortamı denetler, referansı çözümler ve seslendirme, altyazı, sahne süresi gibi parçaları senin konunla yeniden kurar. README'deki iki örnek maliyeti iyi gösteriyor: hareketli grafikli anlatım videosu model ücreti istemiyor, konuşan sunuculu video ise mutlaka bir video modeli istiyor.

## Kullanım alanları
- Beğendiğin bir tanıtım videosunun ritmini ve sahne düzenini kendi ürününle yeniden kurmak.
- Instagram, TikTok, LinkedIn veya X'teki kaydırmalı gönderiyi kendi metin ve görsellerinle uyarlamak.
- Hareketli yazı ve grafikli anlatım videolarını video modeli kullanmadan hazırlamak.
- Aynı reklamın farklı açılışlarını, geri kalan sahneleri değiştirmeden denemek.
- Referansın yoksa 200'den fazla şablondan birinden başlamak.
- Videoyu CapCut/Jianying'e aktarıp kurguya orada devam etmek.
- Beğendiğin bağlantıları "My Inspirations" listesinde toplayıp sonraki iş için saklamak.
- Aynı içeriği başka dilde seslendirme ve altyazıyla yeniden çıkarmak.

## Avantajlar
- **Çok kaynaktan okur:** TikTok, Instagram, YouTube, X, Threads, LinkedIn, Reddit, Bilibili ve diğerleriyle 14 platform listeleniyor; yerel video ve ekran görüntüsü de olur.
- **Sonuç düzenlenebilir:** MP4, PNG, JPG ve HTML çıktının yanında proje dosyası kalır.
- **Çok ajanla çalışır:** Codex, Claude Code, Cursor, Gemini CLI ve benzeri 20'den fazla ajanı kurulumda kendisi bulur.
- **Model seçimi serbest:** kendi API anahtarın, ajanındaki model veya Popost'un ücretli barındırdığı modeller kullanılabilir.
- **Hesapsız yerel çalışma:** README yerel düzenleme ve dışa aktarmanın hesap istemediğini söylüyor.
- **Ürettiğin senindir:** lisans, çıktıların ticari kullanımına koşul koymuyor.
- **Yedi video türü örnekli:** sunuculu anlatım, reklam, ürün tanıtımı, hareketli grafik, alışverişli video, animasyon ve açıklayıcı için referans, sonuç ve tarif yan yana duruyor.
- **Kurulum ajanı tanımasa da sürer:** beceri ortak `~/.agents/skills` klasörüne yazılır; başka klasör için `--dir` seçeneği var.

## Dezavantajlar
- **Tam açık kaynak değil:** Apache 2.0'a ek koşullar var. Popost'u dış müşterilere barındırılan hizmet olarak sunmak veya satmak CLIPCAT AI LTD'nin yazılı iznini gerektirir; arayüzdeki ad ve logo da kaldırılamaz.
- **"Ücretsiz" yalnız aracın kendisi:** ajan, görsel, video ve seslendirme modelleri ayrı ücretlenir. Sunuculu video gibi işler mutlaka bir video modeli ister.
- **Telif riski sende:** başkasının gönderisini yakından taklit etmek hak, marka ve kişilik hakkı sorunları doğurabilir. README referans malzemenin sorumluluğunu kullanıcıya bırakıyor.
- **Her şey katman değil:** görüntünün içine işlenmiş yüz veya ambalaj yazısı için o parçayı yeniden üretmen gerekir.
- **Bağlantı okuma garantili değil:** içerik herkese açık olmalı ve ayrıştırıcı o an çalışmalı. Barındırılan ayrıştırma hesap isteyebilir.
- **Kendini günceller:** standart npm kurulumu yeni sürümleri arka planda alır; istemiyorsan `POPOST_NO_AUTO_UPDATE=1` ayarla.
- **Açık hata:** [#56](https://github.com/PopostAI/popost/issues/56), bozuk bir fiyat yanıtının komut satırını kilitleyebileceğini bildiriyor; düzeltmesi PR #57'de bekliyor.
- **Ortam hazırlığı gerekir:** video için FFmpeg ve Chrome şart; Node sürümü eskiyse kurulum başlamadan takılır.
- **Örnekler seçilmiş vitrin:** aynı kalitenin senin konunda çıkacağı ölçülmemiş, başarısız deneme oranı da verilmiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **13.468** · Fork: **873** · Açık issue/PR: **4** · Son commit: [2026-12-29](https://github.com/PopostAI/popost/commit/bc72d2a579e2e2ca436210b9b468f92e12d8a1bf) · Son sürüm: [readme-media-20261214](https://github.com/PopostAI/popost/releases/tag/readme-media-20261214) (2026-12-13) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/PopostAI/popost)
- Değerlendirme (2026-12-30): **aktif** — 19 Kasım 2026'da açıldı ve her gün değişiyor; açık kayıt sayısı düşük. Son "sürüm" yalnız README görsellerini taşıyor, kod sürümleri npm'den geliyor. Belgeler ve kod kayıtları incelendi, video üretilip denenmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Node.js 20.19+ veya 22.12+, ffmpeg ve Chrome'u hazırla. Video modeli istemeyen bir hareketli grafik örneğiyle başla, böylece ücret ödemeden akışı görürsün.
- **Senaryo:** Bütçe kontrolü → **Nasıl kullanılır:** Tüm filmi üretmeden önce ajandan tek sahne ve maliyet tahmini iste; uzun referansta yalnız ilk 20 saniyeyi yeniden kurdur.
- **Senaryo:** Çeviri → **Nasıl kullanılır:** En uzun başlığı önce en dar kartta kontrol et, sonra tüm dilleri aynı projeden dışa aktar.
- **Senaryo:** Marka işi → **Nasıl kullanılır:** Referanstan yalnız yapıyı ve tempoyu al; karakter, müzik, logo ve metinleri kendi hakkın olan malzemeyle değiştir.
- **Senaryo:** Ajansta kullanım → **Nasıl kullanılır:** Müşteriye bitmiş dosya teslim etmek serbest. Müşterilere ayrı çalışma alanı açacaksan önce ticari lisans al.
- **Senaryo:** Ürün tanıtımı → **Nasıl kullanılır:** Referans bağlantısının yanında kendi ürün fotoğraflarını da ver; yoksa ajan ürünü uydurabilir. İlk sonucu logo ve ambalaj yazısı için büyüterek kontrol et.

## Alternatifler
- **video-shotcraft** — Taklit değil, ürününün gerçek ekran görüntülerinden tanıtım filmi istiyorsan.
- **hypit** — Viral videoları kelimeye bağlı, yeniden çalıştırılabilir iş akışlarına çevirmek istiyorsan.
- **Remotion** — Videoyu baştan sona React koduyla kendin yazacaksan.
- **Canva** — Ajan ve komut satırı olmadan kartları elle tasarlamak istiyorsan.
- **hyperframes** — Referans taklidi yerine HTML ile kendi sahnelerini kuracaksan.

## Karar özeti
- ✅ **Kullan:** Beğendiğin bir gönderi biçimini kendi içeriğine hızla uyarlamak, sonucu da kod ve katman olarak düzenlemeye devam etmek istiyorsan.
- ❌ **Kullanma:** Popost'u müşterilere hizmet olarak sunacaksan, model ücreti ödemek istemiyorsan veya tamamen özgün bir görsel dil arıyorsan.
