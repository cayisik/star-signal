# trader-skill — halka açık verilerle yatırımcı taklidi, tarama ve emir öncesi risk hesabı yapan 11 Claude skill'i

**Repo:** https://github.com/Jakeschincariol/trader-skill · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Claude için 11 ayrı beceri ve saf Python aracından oluşan bir yatırım araştırma paketi. SEC EDGAR'dan bir fonun 13F-HR bildirimini okuyup portföyünü taklit edilebilir ağırlıklara çeviriyor, hisse haberlerini ve 8-K dosyalarını izliyor, Kongre üyelerinin işlem beyanlarını (House PTR) PDF'ten satırlara indiriyor, şirket finansallarını SEC XBRL'den çekiyor, kendi kurallarınla tarama yapıyor, bütçeye göre pozisyon boyutlandırıyor, risk limitlerini kontrol ediyor ve yalnızca senin onayınla emir bileti hazırlıyor. Kütüphane kurulumu ve API anahtarı gerekmiyor; veriler halka açık kaynaklardan.

## Kullanım alanları
- 13F'den yatırımcı taklidi: Berkshire gibi bir fonun son çeyrek portföyünü ağırlıklara çevirip neyi alıp sattığını görmek.
- Hisse haberleri ve 8-K akışını portföyüne göre izlemek, önemli olanı işaretlemek.
- Kongre işlem beyanlarını (STOCK Act PTR) takip edip yeni dosyalamada uyarı almak.
- Bilanço özetleri: SEC XBRL'den gelir, net kâr, seyreltilmiş EPS, marj ve büyüme.
- Kendi kurallarınla hisse taraması ve sıralama.
- Bütçe + nakit tamponu + tek hisse üst sınırına göre pozisyon boyutlandırma ve risk kontrolü.
- Vergi tarafı: maliyet esası lotları, gerçekleşen kazanç/zarar, vergi zararı hasadı ve wash-sale pencereleri.
- Portföy dengeleme ve fiyat alarmları (gerçek NYSE takvimi ile).

## Avantajlar
- **Sıfır sürtünme:** Python 3.8+, sadece standart kütüphane; `pip install` yok, API anahtarı yok, kayıt yok.
- **Net iş bölümü:** 11 skill tek iş yapar ve `trader/` klasörü üzerinden birbirine akar (copycat → budget → risk → broker).
- **Ciddi onay kapısı:** yalnızca `trader-broker` emre dönüşebilir; önce `trader-risk` PASS vermeli, sonra sohbette "evet" yazmalısın. Paper varsayılan, anahtarlar ortam değişkeninde.
- **13F işleme gerçekten yapılmış:** CIK çözümleme, hisse sınıfı eşlemesi, çeyrek bazlı diff (yeni / artırılan / azaltılan / çıkılan) ve ağırlık normalizasyonu hazır.
- **Offline test paketi:** 8 test modülü + gerçek veriden kesilmiş fixture'lar; ağ olmadan çalışıyor.
- **Dürüst fine print:** 13F'nin 45 gün geciktiği, short/nakit/yabancı hisse göstermediği, "taklit etmek sonucu taklit etmek değildir", vergi tavsiyesi olmadığı açıkça yazılı.
- MIT, plugin marketplace ile kurulabilir, tek `SKILL.md` yapıştırarak Python'suz da denenebilir.

## Dezavantajlar
- **Bakım yok:** repo **tek commit** (14 Ekim 2026) ile yayınlanmış, o günden beri güncelleme yok, hiç release yok. 6 açık issue'nun ikisi gerçek soru ve **yanıtsız** (biri Rusça "bu nasıl çalışıyor").
- **ABD odaklı:** SEC EDGAR, House Clerk ve ABD'de listeli hisseler; ABD dışı piyasa, ETF ayrıntısı ve yabancı listeleme kapsam dışı.
- **13F yapısal olarak sınırlı:** çeyrek sonundan 45 gün sonra dosyalanır, yalnızca long ABD pozisyonlarını gösterir; short, nakit, türev ve yabancı hisse görünmez. "Güncel portföy" sanmak en yaygın hata.
- **Taklit ≠ getiri:** README de söylüyor; bir fonun ağırlığını kopyalamak onun maliyetini, zamanlamasını ve risk yönetimini kopyalamaz.
- **Gayriresmî veri:** Yahoo Finance chart endpoint'i resmî API değil; değişebilir, gecikebilir, rate limit yiyebilir. Haber RSS akışları da kırılgan.
- **Broker yolu ek kurulum ister:** Claude Code/Claude + Alpaca MCP + doğru izin ayarları; doküman tek başına hatasız çalışmayı garanti etmez.
- **Tek kişilik proje (bus factor 1)** ve iki haftada ~1.1K yıldız — ilgi hype kaynaklı, sürdürülebilirlik kanıtlanmamış.
- **Kardeş repoyla karışma riski:** aynı yazarın `day-trader-skill` paketi (gün içi işlem) ile isim ve yapı çok benzer; yanlış paketi kurmak kolay.
- Vergi ve risk hesapları aritmetik yapar; kişisel danışmanlık yerine geçmez, hatalı girdi sonucu bozar.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **2.285** · Fork: **482** · Açık issue/PR: **11** · Son push: 2026-10-14 · Son sürüm: yok
- Son commit: **14 Ekim 2026** (`5189e79`, tek commit) · Yıldız: **1.088** · Fork: 209 · Açık issue: **6** · Son sürüm: **yok**
- Oluşturulma: 14 Ekim 2026 · 94 dosya, ~613 KB · 24 `.py` · 8 test modülü
- Değerlendirme: **durgun** — tek seferlik yayın; içerik olgun ve testli, ama bakım ve hata yanıtı yok

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `trader/config.json` içine `sec_user_agent` olarak adını ve e-postanı yaz (SEC kimliksiz isteği reddeder); `python3 -m unittest discover -s tests` ile testleri çalıştır; sonra README'deki Berkshire örneğini kendi makinende yeniden üret.
- **Senaryo:** Yatırımcı taklidi → **Nasıl kullanılır:** Önce `copycat` ile 13F'yi çek ve **dosyalanma tarihini** kontrol et; sonucu "o çeyrekte ne düşünüyorlardı" olarak oku, "bugün ne tutuyorlar" sanma. Ağırlıkları kendi risk limitlerinle yeniden ölçekle.
- **Senaryo:** Emir hazırlama → **Nasıl kullanılır:** Yalnızca paper modda çalıştır; `budget` → `risk` → `broker` akışını uçtan uca dene, üretilen biletin adet/fiyat/stop alanlarını elle doğrula, sonra broker aracını Claude'da "Needs approval" yap.
- **Senaryo:** Vergi modülü → **Nasıl kullanılır:** Lot ve wash-sale penceresi hesabını ön kontrol olarak kullan; beyan için muhasebecinle doğrula, çıktıyı vergi tavsiyesi sayma.
- **Senaryo:** Haber/alarm otomasyonu → **Nasıl kullanılır:** `trader-news` ve `trader-alerts`'ı zamanlanmış görevle çalıştır; eksik/gecikmiş veri gördüğünde işlem yapma kuralı koy.

## Alternatifler
- **day-trader-skill (aynı yazar)** — gün içi işlem, giriş/çıkış zamanlaması ve zaman makinesi istiyorsan; bu paket yatırım araştırması, o paket gün içi.
- **Vibe-Trading (HKUDS)** — çok pazarlı veri, backtest ve broker konnektörü olan tam platform; LLM maliyetini göze alıyorsan.
- **TradingAgents (TauricResearch)** — çok ajanlı tartışma/temellendirme akışı; araştırma raporu üretmek için.
- **SEC EDGAR + House Clerk doğrudan** — veriyi beceri paketi olmadan birincil kaynaktan doğrulamak istiyorsan.
- **OpenBB / Portfolio Visualizer** — veri terminali veya geçmiş portföy analizi; emir akışı yok.
- **Microsoft Qlib** — nicel backtest ve faktör araştırması; Claude skill'i değil altyapı arıyorsan.

## Karar özeti
- ✅ **Kullan:** ABD piyasalarına dair kamuya açık verileri düzenlemek, 13F/Kongre akışını takip etmek ve emir öncesi bütçe-risk hesabı yapmak istiyorsan; paper modda ve sonuçları doğrulayarak başlayacaksan.
- ❌ **Kullanma:** Otomatik kâr, güncel içeriden bilgi, eksiksiz portföy görünümü, ABD dışı kapsam veya kişiye özel vergi/yatırım tavsiyesi bekliyorsan; tek commit'lik bir yayında aktif hata desteği arıyorsan.
