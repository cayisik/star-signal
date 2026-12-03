# dsh-meow-cachebilling — her API çağrısının önbellek ve token maliyetini üç kademede gösteren faturalama eklentisi

**Repo:** https://github.com/Phant0Meow/dsh-meow-cachebilling · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Her API yanıtındaki `usage` alanını (giriş, cacheRead, cacheWrite, çıkış) okuyup DeepSeek fiyat listesine göre o adımın kaç yuan tuttuğunu hesaplıyor. Sonucu, giriş kutusunun yanındaki bağlam halkasının altında küçük bir tabloda gösteriyor: tek API çağrısı, mevcut tur ve oturum toplamı; yanlarında önbellek isabeti, isabetsiz giriş ve çıkış kalemleri. Amaç, uzun oturumda önbelleğin sessizce büyüyen maliyetini görüp yeni pencere açma zamanını kararlaştırmak.

## Kullanım alanları
- "Bu tur sadece önceki bağlamı taşıdığım için kaç ¥ ödedim" sorusunu yanıtlamak
- Yeni pencere açmanın maliyeti (kodu yeniden okutma) ile mevcut önbellek maliyetini karşılaştırmak
- Zirve/ucuz saat (Pekin 09:00-12:00, 14:00-18:00) ve resmî tatil günlerinde fiyat farkını izlemek
- Üçüncü taraf API aktarıcılarında (relay) kaba da olsa maliyet tahmini görmek

## Avantajlar
- Hesap gerçek `usage` alanlarına dayanıyor; token sayısı tahmin edilmiyor, sağlayıcının döndürdüğü değerler çarpılıyor.
- Üç kademe (adım / tur / oturum) tek tabloda; "bu tur neden pahalı" sorusu tek bakışta yanıtlanıyor.
- Fiyat listesi iki katmanlı: paket kökündeki `rates.yml` ön dolgu, ayarlardaki "喵缓存账单" sekmesi kullanıcı katmanı. Değişiklik yeniden başlatma istemiyor.
- Zirve/ucuz saat hesabı olay anına göre, sistem saat diliminden bağımsız; resmî tatiller `holiday-cn` verisinden geliyor, alınamazsa haftanın gününe düşüyor.
- MIT lisanslı, `prepare` betiğiyle kurulumda derleniyor; ikinci katkıcı `better-er` üç kademeli tabloyu ve geçersizleşme sayacını eklemiş.

## Dezavantajlar
- **Doğruluk garantisi yok.** README'nin kendisi "yerel tahmin, gerçek fatura esastır" diyor. Aktarıcıda model adı listede yoksa çıktı sessizce `deepseek-flash` fiyatıyla hesaplanıyor.
- Fiyatlar 7 Ekim 2026 tarihli elle girilmiş tablo. DeepSeek fiyatı değişir ve `rates.yml` güncellenmezse eklenti eski fiyatla, uyarı vermeden hesaplamaya devam eder.
- Önbellek yazma ücreti resmî API'de ayrı raporlanmadığı için isabetsiz giriş fiyatıyla varsayılıyor; bazı sağlayıcılarda bu kalem hiç görünmüyor.
- Çince öncelikli: arayüz etiketleri, README ve yol haritası Çince; İngilizce `README.en.md` var ama ekran metinleri çevrilmemiş.
- Tatil verisi için `holiday-cn`'e ağ isteği atılıyor; kapalı ağda sessizce haftanın günü mantığına düşüp tatil gününde yanlış fiyat çıkarıyor.
- Sürüm 0.8.0 olmasına karşın hiç release/tag yok. Ayar hatası sessiz: açık issue #6, hatalı saat dilimi formatının uyarı vermeden yok sayıldığını söylüyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **49** · Fork: **0** · Açık issue/PR: **1** · Son push: 2026-11-29 · Son sürüm: yok
- Son commit: **7 Ekim 2026** · Yıldız: **50** · Açık issue: **1** · Son sürüm: **yok** (release yayınlanmamış; `package.json` 0.8.0)
- Değerlendirme: **bakımda** — son commit bir ay önce; fiyat listesine bağlı olduğu için durgunluk doğrudan doğruluk riskine dönüşüyor.

## Best practices
- **Kurulum:** `dsh plugin --profile web add github:Phant0Meow/dsh-meow-cachebilling` → pnpm `allowBuilds` uyarısı çıkarsa anahtarı profilin `pnpm-workspace.yaml` dosyasına ekle, yinele → `dsh web`.
- **İlk ayar:** `rates.yml` içindeki `timezone` alanını sağlayıcının IANA adıyla (`Asia/Shanghai`, `Europe/Istanbul`) doldur; format bozulursa uyarı gelmez, kaydettikten sonra bir tur atıp tutarın değiştiğini gözle.
- **Karar kuralı:** "读代码" (kodu yeniden okuma) tutarı ile "缓存" tutarını karşılaştır; önbellek kalemi yeni pencere maliyetini geçtiyse pencereyi değiştir.
- **Aktarıcı kullanıyorsan:** `rates.yml`'de `provider` alanını doldur; boş bırakırsan o modelin tüm yolları aynı fiyata düşer.

## Alternatifler
- Sağlayıcının kendi konsolu ve faturası — kesin tutar gerekiyorsa tek doğru kaynak; tur bazında kırılım vermez.
- `dsh-plugin` etiketindeki diğer faturalama eklentileri — README'ye göre önbellek kalemini ayrı göstermiyorlar.
- LiteLLM gibi bir proxy'nin maliyet takibi — birden çok sağlayıcıyı tek geçitten kullanıyorsan daha uygun.

## Karar özeti
- ✅ **Kullan:** Önbellek maliyetini görüp "pencereyi ne zaman kapatayım" kararını vermek istiyorsan ve fiyat listesini güncel tutmayı üstlenebiliyorsan.
- ✅ **Kullan:** Üçüncü taraf aktarıcıyla çalışıp kaba bir büyüklük sırası tahmini yeterliyse.
- ❌ **Kullanma:** Fatura/muhasebe doğruluğu gereken yerde; buradaki her rakam yerel tahmin.
- ❌ **Kullanma:** Çince olmayan bir arayüz şart ise.
