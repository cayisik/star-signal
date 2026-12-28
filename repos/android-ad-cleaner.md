# android-ad-cleaner — Çinli Android telefonlardaki sistem reklamlarını root'suz kapatan ADB otomasyon aracı (肉呆去广告)

**Repo:** https://github.com/rddmwmddr/android-ad-cleaner · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Xiaomi (HyperOS), OPPO/OnePlus/realme (ColorOS), vivo/iQOO (OriginOS), Honor (MagicOS), Huawei (HarmonyOS), Meizu ve Samsung gibi Çin pazarına yönelik Android telefonlarda sistem reklamlarını, arama/negatif ekran önerilerini, haber akışlarını ve pazarlama bildirimlerini tek tek ayar açma-kapama yoluyla kapatır. Root, bootloader açma veya ROM değiştirme gerektirmez; ADB + uiautomator2 ile cihaz ayar ekranlarında gezer, her model ve sistem sürümü için yazılmış "tarif" (recipe) dosyalarını uygular. Mac/Windows masaüstü istemcisi, Android 11+ telefon içi uygulaması, AI ajanına verilecek `AGENTS.md` talimatı ve elle uygulanacak kontrol listeleri olmak üzere beş kullanım yolu sunar. Arayüz, dokümanlar ve sorun bildirimleri Çince'dir.

## Kullanım alanları
- Çin sürümü HyperOS / ColorOS / OriginOS / MagicOS telefonda reklam, "sıcak arama" ve öneri akışlarını toplu kapatmak
- Sistem reklam bileşenlerini (`com.opos.ads`, `com.miui.systemAdSolution` vb.) kalıcı silmeden `pm suspend` ile askıya almak
- Uygulama başına pazarlama bildirim kanallarını kapatıp sipariş/kargo/güncelleme bildirimlerini korumak
- Hızlı uygulama (quickapp) çerçevesini tespit edip devre dışı bırakmak
- Modeli desteklenmeyen cihazda hazır doküman listeleriyle elle veya yeni model tarifi yazarak işlem yapmak
- AI kodlama ajanına (Claude Code, Codex vb.) "bu telefonun reklamlarını kapat" görevini devretmek

## Avantajlar
- Root'suz ve geri alınabilir: uygulama silmez, sistem bölümüne dokunmaz, ayarları geri açma komutları ve belgeleri var
- Geniş gerçek cihaz kapsamı: onlarca model/sürüm için doğrulanmış tarif ve `recipes/verified.toml` kayıt defteri; hangi adımın gerçekten test edildiği şeffaf yazılmış
- Olgun mühendislik: pytest regresyon testleri, CI, mutation testleri, sürüm notları ve ayrıntılı sorun giderme dokümanları
- Beş farklı kullanım yolu: komut satırı, Mac/Windows GUI, telefon APK'sı, sohbet AI'ına kopyala-yapıştır prompt ve AI ajanı protokolü
- Bildirim kanallarını "hepsini kapat" yerine hizmet/marketing ayrımıyla seçmeli kapatması; yanlışlıkla kargo veya hava uyarısı bildirimi kaybetme riskini azaltıyor
- MIT lisansı; kod ve tarifler tamamen açık, kendi modelin için tarif ekleyebilirsin

## Dezavantajlar
- Çince-only: arayüz, dokümanlar, issue şablonları ve tariflerdeki menü metinleri Çince; Çince bilmeyen kullanıcı için kullanım zor
- Çin yurt içi ROM'lara odaklı: global/AB ROM'lar ve farklı dillerdeki arayüzlerde tarifler tutmuyor (ör. Rusça arayüzlü Redmi Note 13 için tarif yok)
- Kırılgan otomasyon: her tarif belirli model + sistem sürümüne bağlı; sistem veya uygulama güncellemesi ayar menüsünü değiştirince adım başarısız oluyor, sürekli yeni tarif bakımı gerekiyor
- Kullanıcı hata raporları: bazı işlemlerden sonra mobil erişim noktası (hotspot) kararsızlığı bildirilmiş (#270); her değişiklik öncesi yedek alma zorunlu
- Geliştirme durmuş görünüyor: 24 Kasım 2026'dan beri ana dalda commit yok, 273 açık issue/PR birikmiş; Aralık sonunda "terk edildi mi?" issue'su (#1613) açılmış
- Yükseltme/dağıtım sürtünmesi: Windows'ta SmartScreen uyarısı, Gitee'den indirilen portable sürümün eski sürümü değiştirmemesi gibi ek adımlar; her markada USB hata ayıklama / kablosuz hata ayıklama kurulumu gerekiyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **9.905** · Fork: **824** · Açık issue/PR: **273** · Son commit: **2026-11-24** · Son sürüm: **v0.4.5** (2026-11-18) · Son push: 2026-12-12 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son push 12 Aralık 2026 (2026-12-12), son commit 24 Kasım 2026 (2026-11-24) ile 30 gün eşiğinin içinde; son sürüm 18 Kasım 2026'da v0.4.5 olarak kalmış ve 273 açık issue/PR bakım yükünü gösteriyor.

## Best practices
- **Önce yedek, sonra değişiklik:** `backup` adımını atlamadan çalıştır; sorun çıkarsa `docs/05-还原.md`'deki geri alma komutlarını ve ayar listelerini kullan. Değişiklik öncesi/sonrası hotspot ve temel uygulama bildirimlerini kontrol et.
- **Salt okunur keşif:** İlk turda yalnızca `check` ve `devices` çalıştırıp cihaz modelinin `recipes/` içinde tam eşleşmesini doğrula; sürüm uyuşmuyorsa tarifin "güvenli mod"da kısmi çalışacağını bilerek ilerle.
- **AI ajanıyla kullanacaksan protokolü ver:** Ajan oturumunda repoyu klonlatıp `AGENTS.md`'yi okut; her adımda ne değiştireceğini önce söylemesini ve senin onayını beklemesini iste. `prompts/` altındaki hazır istemler de var.
- **Desteklenmeyen model:** Hazır tarif denemek yerine `docs/清单/` altındaki marka kontrol listesini elle uygula; kalıcı çözüm için `docs/04-给新机型写脚本.md` ile tarif yazıp PR gönder.
- **Sistem güncellemesinden sonra:** Güncelleme sonrası önce `check` ile durumu oku; tarif adımları sessizce atlanabilir, kritik ayarları (reklam takibi, bildirim kanalları) geri okuyarak doğrula.

## Alternatifler
- **Universal Android Debloater Next Generation (UAD-ng)** — root'suz ADB ile gereksiz sistem paketlerini kaldırmak/etkisizleştirmek istiyorsan; ancak Çinli ROM'ların ayar menüsü reklam anahtarlarını senin yerine bulmaz
- **Canta / Shizuku tabanlı debloat uygulamaları** — bilgisayar olmadan, telefon içinden paket devre dışı bırakma yeterliyse; reklam anahtarı ve bildirim kanalı tarifi sağlamaz
- **Repo içindeki manuel kontrol listeleri (`docs/清单/`)** — otomasyona güvenmeyip her ayarı kendin görmek/onaylamak istiyorsan
- **Elle ADB komutları** — sadece birkaç belirli ayarı kapatacaksan; bakımı ve tarif bağımlılığı yok
- **Marka resmi ayarları / "reklam önerilerini kapat" seçenekleri** — tek cihazda birkaç tıklık ihtiyaç için araç kurmaya değmez

## Karar özeti
- ✅ **Kullan:** Elinde Çin sürümü Xiaomi/OPPO/vivo/Honor vb. telefon varsa ve modelin tarif listesinde doğrulanmış kaydı bulunuyorsa; root atmadan, geri alınabilir şekilde sistem reklamlarını ve pazarlama bildirimlerini toplu kapatmak istiyorsan; Çince doküman/arayüz senin için engel değilse.
- ❌ **Kullanma:** Global/AB ROM veya Çince dışı arayüz kullanıyorsan; kritik cihazda (iş telefonu, bankacılık/2FA) risk almak istemiyorsan; düzenli bakım, hızlı hata düzeltmesi ve düşük issue yükü arıyorsan; Çince okuyamıyorsan ve otomasyonu kendi başına yürütemeyeceksen.
