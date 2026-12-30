# ChipCell — tek mikrodenetleyicide LTE bağlantısını gösteren laboratuvar deneyi

**Repo:** https://github.com/whstudio123/ChipCell · **Dil:** C · **Lisans:** GPL-3.0

## Ne işe yarar?
ChipCell, ESP32-S31 üzerinde test SIM’ini doğrular ve telefona LTE üzerinden yerel bir web sayfası sunar. Ekip bu sonucu RF korumalı laboratuvarda iPhone 16 ve vivo S17t ile ayrı ayrı elde etmiş.

Yol haritası gösterilmiş sonuçlarla gelecek deneyleri ayrı başlıklar altında topluyor. Ana programda ilerlemeyi izleyen monitor_progress ile asıl görev ayrı adlandırılmış. Bir konsol satırının görünmesini uygulama düzeyinde eksiksiz veri aktarımıyla eşitlememek bu ayrımı okurken özellikle önemli. İlgili dosyalar — [ROADMAP.md](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/ROADMAP.md) ve [main/main.c](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/main/main.c).

**Depo yapısı.** [İncelenen sürümde](https://github.com/whstudio123/ChipCell/tree/fbc3e204266ee9d3fee23d5b139d02c8821dfa39) GitHub tarafından listelenen 135 dosyanın 14 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `main/` (64), `docs/` (32) ve `tools/` (14). `main/` altında en sık görülen uzantıların dağılımı 41 `.h`, 20 `.c` ve 1 `.txt`.

Projenin ölçüm tablosunda vivo S17t için yerel HTTP gövdesi üzerinden iki ayrı altmış saniyelik kayıt veriliyor. Dört KiB boyutundaki içerik için ekip 207 yanıtı doğruladığını, iki koşu boyunca saniyede 56,2 kilobit elde ettiğini bildiriyor. Bu bir internet hız testi değil. Sayfanın aynı mikrodenetleyiciden sunulması, kullanıcıya ulaşan uygulama verisinin hangi aşamada ölçüldüğünü anlamak açısından önemli. Bir operatör şebekesinin kapsama alanı veya çok sayıda telefonun aynı anda hizmet alması hakkında bu deneyden sonuç çıkarılamaz. Yazarlar çalışmayı yalnız yetkili, radyo frekansı açısından yalıtılmış laboratuvarlarla sınırlıyor.

Raporunuzda telefon modeliyle alınan yanıt sayısını birlikte yazın. Bir telefonda gösterilen bağlantı adımlarını başka cihazdaki veri hızıyla birleştirip tek bir uçtan uca sonuç gibi aktarmayın.

## Kullanım alanları
- LTE kayıt sürecini derslerde incelemek.
- Gömülü sistemlerde işlem yükünü tartışmak.
- İki telefonun deney sonuçlarını karşılaştırmak.

## Avantajlar
- Sinyal üretimi ve web sunucusu aynı çipte çalışır.
- Mimari ve ölçüm sonuçları ayrı belgelenmiş.
- Yerel sayfa, bağlantının sonucunu görünür kılar.

## Dezavantajlar
- Yalnızca yetkili, RF korumalı laboratuvarlara uygun.
- Güç verildiğinde veya sıfırlamada yayın başlayabilir.
- Varsayılan demo yalnızca yerel sayfayı sunar.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.290** · Fork: **262** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/whstudio123/ChipCell/commit/7e934e4a6901b243a9d4ccabe1f371c827599d0b) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/whstudio123/ChipCell)
- Değerlendirme (2026-12-27): aktif deneysel proje. Belgelenen cihaz kapsamı dar.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/whstudio123/ChipCell/commits/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/) 2026-12-20 ile 2026-12-30 arasındaki 4 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · fbc3e20](https://github.com/whstudio123/ChipCell/commit/fbc3e204266ee9d3fee23d5b139d02c8821dfa39) — 24 dosyada 1679 satır eklenmiş, 12 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tools/waveform/AGPL-3.0.txt` ve `tools/waveform/tables.py`.

- [2026-12-22 · 7e934e4](https://github.com/whstudio123/ChipCell/commit/7e934e4a6901b243a9d4ccabe1f371c827599d0b) — 2 dosyada 4 satır eklenmiş, 6 satır silinmiş. Değişen dosyalar — `README.md` ve `README.zh-CN.md`.

- [2026-12-22 · b9eb1de](https://github.com/whstudio123/ChipCell/commit/b9eb1dec10a383d7ff85fc7a572074e2dd2ae44d) — 38 dosyada 7422 satır eklenmiş, 3000 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `main/waveform/drb_sf4.h` ve `docs/performance.md`.

## Best practices

**Deney sonuçlarını okuma**

ChipCell tablosunda ölçülen miktarın HTTP yanıt gövdesi olması, radyo katmanındaki ham hızla karşılaştırma yaparken önem taşır. Yayımlanan bir hız değerini yeniden yorumlarken önce ölçümün nerede başlayıp bittiğini çizin. Verinin hazır duruma gelmesi, işlem birimine aktarılması, asıl hesap ve sonucun geri alınması ayrı maliyetlerdir. Bir tabloda yalnız hesap süresi, diğerinde bütün bu aşamalar varsa sayıları bölerek hızlanma oranı üretmek anlamlı olmaz. Girdi boyutunu ve kullanılan sayısal hassasiyeti sonuçla birlikte kaydedin.

Bit ve bayt birimlerini karşılaştırırken sekiz katlık farkı gözden kaçırmayın. Yazarların verdiği saniyede 7.023 bayt değeri sekizle çarpıldığında saniyede 56.184 bit eder. Binlik birimde yuvarlandığında tabloda görülen 56,2 kilobit sonucuna ulaşırsınız. Bu hesap yalnız yanıt gövdesini temsil eder. İstek başlıklarını veya bekleme sürelerini farklı şekilde hesaba katan başka bir ölçümle doğrudan kıyaslanamaz. Derste iki sonucu aynı tabloya yazarken her satırın hangi veri katmanını temsil ettiğini açıkça belirtin.

- **Senaryo:** Ders → **Nasıl kullanılır:** Mimari çiziminde kayıt ve sayfa isteğini ayrı işaretleyin.
- **Senaryo:** Sonuç incelemesi → **Nasıl kullanılır:** Her telefon için kayıt ve sayfa yükleme bulgularını ayrı kaydedin.
- **Senaryo:** Donanımsız çalışma → **Nasıl kullanılır:** Performans belgesinden işlem süresi darboğazlarını çıkarın.

**Uygulama örneği.** Ders için hazır ölçüm tablosunu kullanın. Bir satırda yerel sayfanın boyutunu, ölçümün başladığı anı ve son baytın geldiği anı işaretleyin. Bağlantı kurulumu süreye girerse küçük sayfalarda hesaplanan hız belirgin biçimde düşebilir. Eski Ethernet ölçümüyle yerel sayfa sonucunu aynı serinin ardışık örnekleri gibi çizmek bu nedenle yanıltıcı olur. Bu karşılaştırma için hiçbir radyo yayını yapmanız gerekmez.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/CONTRIBUTING.md) ve [ROADMAP.md](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/ROADMAP.md).

## Alternatifler
Bir ağ dersinde aynı koşulları tüm sınıfa vermek için ns-3 üzerinde tekrar edilebilir senaryolar seçebilirsiniz. ChipCell ise kısıtlı belleğe ve işlem süresine sahip tek bir cihazın neleri sığdırabildiğini tartışmak için ilginç. İki çalışmanın ölçüm birimlerini aynı grafiğe koymadan önce simülasyon zamanı ile gerçek geçen süreyi ayırın.

- **ns-3** — radyo yayını olmadan ağ simülasyonu için.
- **srsRAN 4G** — bilgisayar tabanlı LTE laboratuvarları için.

## Karar özeti
- ✅ **Kullan:** Tek çipte LTE’nin sınırlarını belgelenmiş bir deney üzerinden incelemek istiyorsan.
- ❌ **Kullanma:** Sahada kullanılacak bir baz istasyonu veya internet erişimi arıyorsan.
