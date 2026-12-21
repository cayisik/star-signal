# cleanyourtv — Android TV / Google TV'yi Wi-Fi üzerinden reklam ve telemetriden arındırıp Apple TV görünümlü, sade bir ana ekrana geçiren açık kaynak debloat araç seti

**Repo:** https://github.com/Gathin23/cleanyourtv · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Android TV ve Google TV'nin ADB köprüsünü kullanarak markanın reklam, telemetri ve hazır uygulamalarını `pm disable-user` ile kapatıyor (silmeden), yerine ~609 KB'lık kendi launcher'ını kuruyor. TV'de geliştirici seçeneklerinden USB/wireless debugging'i açıp aynı Wi-Fi'deki bilgisayardan repodaki `PROMPT.md`'yi bir kodlama asistanına (Claude Code, Codex, Gemini CLI vb.) veriyorsun; root, kablo ve sıfırlama gerekmiyor, tek satırlık restore her adımı geri alıyor. README'ye göre kapsam 552 TV modeli / 150 marka ve 36 dilde anlatıma büyümüş; asıl değer, her model için denenmiş "hangi paket kapatılır" listelerinin toplulukça biriktirilmesi.

## Kullanım alanları
- Reklam ve öneri satırlarıyla dolu Google TV ana ekranından kurtulmak.
- Eski/zayıf TV'yi hızlandırmak, açılışı ve ana ekranı sadeleştirmek.
- Telemetri ve ACR (izleme verisi) yüzeyini küçültmek.
- Yeni TV'de gereksiz ön yüklemeleri kurulum öncesi kapatmak.
- Uzaktaki bir yakının TV'sini aynı ağ/Tailscale üzerinden temizlemek.
- Temalı, kişisel bir ana ekran kurmak (tema, modül kartları, saat ekran koruyucu).

## Avantajlar
- **Model kapsaması geniş:** README'de 552 model / 150 marka listesi; modelin hazırsa tahminle uğraşmıyorsun.
- **Hafif launcher:** ~609 KB, ağ izni ve arka plan servisi olmadan; stok launcher'ın ağır ana ekranını değiştiriyor.
- **Geri alınabilirlik:** değişiklikten önce paket/settings yedeği ve restore kaydı tutuluyor; stok launcher'ı Home'suz bırakma koruması var.
- **Araç seti gömülü:** saf Python ADB istemcisi, `disable.sh`/`restore.sh`, Docker ile derleme, firmware sonrası `check.py`, PowerShell ikizleri.
- **Şeffaf ve çok dilli:** MIT lisanslı `LICENSE` dosyası, `SECURITY.md`/`CONTRIBUTING.md`, 20+ dilde README, resmî alan adı cleanyour.tv.
- **Hızlı bakım:** 17 Ekim 2026'da açıldı, yaklaşık iki ayda 65 bini aşkın yıldız; neredeyse günlük commit ve düzenli sürümler.

## Dezavantajlar
- **ADB açığı:** 5555 düz metin yayımlıyor; aynı ağdaki her cihaz shell alabilir. İş bitince debugging'i kapatmayı unutmak TV'yi ev ağına açık kapı bırakmak demek.
- **Soft-brick riski:** PCWorld ve topluluk raporları bazı TV'lerin boot logosunda takıldığını / boot loop'a girdiğini yazıyor (örn. Mi TV Stick). Kurtarma çoğu zaman fabrika sıfırlamasına çıkıyor; kurulum ve ayar kaybıyla garanti tartışması doğurabilir.
- **Bilgisayar + kodlama asistanı varsayımı:** hazır APK yok; launcher için JDK 17–22 ve Android SDK platform 34 gerekiyor. "15 dakika" her şey yolunda giderse.
- **Ajana bağımlılık:** `PROMPT.md` büyük; asistan yanlış paketi seçerse geri dönüş kaydına güvenmek zorunda kalıyorsun. Yeni başlayan için karar yükü yüksek.
- **Firmware hassasiyeti:** güncellemeler paket listelerini bozabiliyor; listede olmayan/bölgesel varyant modellerde deneme-yanılma gerekiyor.
- **Kapsam sınırı:** Samsung (Tizen), LG (webOS), Roku, Vizio, Hisense VIDAA desteklenmiyor; Fire TV'de debloat çalışırken Home değişmiyor, bazı Çin TCL'leri launcher kabul etmiyor. Uygulama içi reklamlar (YouTube vb.) yine duruyor.

## Repo sağlığı
- Son commit: **2026-12-17** · Yıldız: **65.759** · Açık issue: **171** · Son sürüm: **v3.7.0** (2026-12-08)
- Değerlendirme: **aktif** — canlı API'de `archived: false`; kullanıcı listesindeki "ARCHIVED" işareti güncel değil. Açılış 2026-10-17, son push 2026-12-17, fork: **8.758**. Lisans dosyası MIT metni taşıyor (API spdx: NOASSERTION).
- Not: Hızlı büyüme güven sinyali ama olgunluk değil; tek ana sürdürürücü ve AI-ajanına yaslanan iş akışı, liste doğruluğunu cihaz/firmware kombinasyonuna bağlıyor.

## Best practices
- **Senaryo:** TV'n listede var → **Nasıl kullanılır:** `examples/<model>/debloat.txt`'yi uygula; aynı model numarasının farklı üretim varyantı olabileceğini başlık notlarından kontrol et.
- **Senaryo:** Model listede yok → **Nasıl kullanılır:** `PROMPT.md`'yi asistanla çalıştır, paketleri küçük gruplar hâlinde kapat, her grup sonrası Home ve kullandığın uygulamaları test et; listen hazırsa geri katkı yap.
- **Senaryo:** Home'un kaybolmasından korkuyorsun → **Nasıl kullanılır:** Önce yeni launcher'ı kurup HOME olduğunu doğrula, stok launcher'ı ancak ondan sonra kapat.
- **Senaryo:** İş bitti, güvenlik → **Nasıl kullanılır:** USB/Network/Wireless debugging'i kapat, TV'yi yeniden başlat ve ADB portunun kapalı olduğunu doğrula; Tailscale kullanıyorsan portu router'a açma.
- **Senaryo:** Firmware güncellemesi sonrası → **Nasıl kullanılır:** `check.py --fix` ile listeyi yeniden uygula, yeniden başlat ve Home'u kontrol et.
- **Senaryo:** Bilgisayar/AI aboneliği yok → **Nasıl kullanılır:** cleanyour.tv/app altındaki bağımsız topluluk uygulamalarına veya TidyTV'ye bak; bunlar ayrı projeler, sorumluluk da onlarda.

## Alternatifler
- **TidyTV** — bilgisayar ve AI aboneliği yoksa telefonla çalışır; listeleri cleanyourtv'den alır.
- **tv-detox** — daha küçük ve tek amaçlı prompt; kurulumu daha az parçalı.
- **Universal Android Debloater (UAD)** — genel Android debloat aracı; TV'ye özel listeleri yok ama tanınmış ve olgun.
- **Projectivy / AT4K / Kyu / FLauncher** — yalnızca launcher değiştirmek istiyorsan; Play Store'dan, ADB'siz.
- **ADB AppControl** — Windows GUI'siyle manuel kontrol isteyenlere.
- **Pi-hole / AdGuard DNS** — ağ seviyesinde reklam/tracker engelleme; TV'ye hiç dokunmaz.
- **Google TV "Apps only mode"** — launcher'a dokunmadan ana ekranı sadeleştirmenin resmî yolu.

## Karar özeti
- ✅ **Kullan:** Android/Google TV sahibiysen, reklam ve telemetriden rahatsızsan, ADB'yi açıp kapatma disiplinin varsa ve olası bir fabrika sıfırlamasını göze alabiliyorsan; özellikle TV modelin `examples/` içinde hazırsa.
- ❌ **Kullanma:** Cihaz tek ve kritikse, garanti/veri kaybı riskini taşımak istemiyorsan; bilgisayarın veya AI aboneliğin yoksa (TidyTV'ye bak); Samsung/LG/Roku/Vizio/Fire TV ise; uygulama içi reklamların kalkmasını bekliyorsan; sadece "Apple TV gibi görünsün" istiyorsan (Projectivy yeter).
