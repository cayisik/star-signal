# CleanYourTV (cleanyourtv) — Android TV / Google TV'yi Wi-Fi üzerinden reklam ve telemetriden arındırıp Apple TV görünümlü bir ana ekrana geçiren açık kaynak araç seti

**Repo:** https://github.com/Gathin23/cleanyourtv · **Dil:** Python (araçlar) + Java/Kotlin (launcher) · **Lisans:** MIT

## Ne işe yarar?
Android TV ve Google TV'nin açık ADB köprüsünü kullanarak markanın reklam, telemetri ve hazır uygulamalarını `pm disable-user` ile kapatıyor (silmiyor), yerine ~572 KB'lık kendi launcher'ını kuruyor. TV'nin geliştirici seçeneklerini açıp aynı Wi-Fi'deki bilgisayardan çalıştırıyorsun; root, kablo veya sıfırlama gerekmiyor, tek satırlık `restore.sh` her adımı geri alıyor. Asıl çekici yanı: repo, 433 TV modeli için denenmiş "hangi paket kapatılır" listelerini ve bir kodlama asistanına verilecek hazır `PROMPT.md`'yi birlikte taşıyor — işi ajan yapıyor, bilgi topluluktan geliyor.

## Kullanım alanları
- Reklam ve öneri satırlarıyla dolu Google TV ana ekranından kurtulmak.
- Eski/zayıf TV'yi (1 GB RAM hedefiyle) hızlandırmak, açılışı sadeleştirmek.
- Telemetri ve ACR (izleme verisi) yüzeyini küçültmek; `privacy.py` ile kanıtlı denetim.
- Yeni TV'de kurulum öncesi gereksiz ön yüklemeleri kapatmak.
- Uzaktaki bir yakının TV'sini Tailscale üzerinden temizlemek (desteklenen senaryo).
- Temalı, kişisel bir ana ekran kurmak (20+ tema, 34 add-on, modül kartları).

## Avantajlar
- **Model kapsaması:** 433 model / 114 marka, `examples/` altında 434 klasör; TCL 81, Sony 49, Xiaomi 42 liste ile başı çekiyor.
- **Hafif launcher:** ~572 KB düz Java, ağ izni yok, arka plan servisi yok, 31 dil, 1 GB RAM'e göre; stok launcher'ın ağır ana ekranını gerçekten değiştiriyor.
- **Geri alınabilirlik ciddiye alınmış:** `disable.sh` değişiklikten önce `~/.cleanyourtv` kaydını yazıyor, `restore.sh` stoğu geri getiriyor; "Home'suz bırakma" koruması listeleri uygularken stok launcher'ı atlıyor.
- **Olgun araç seti:** saf Python ADB istemcisi (`tv.py`), Docker ile derleme, `check.py` (firmware sonrası), `bench.py` / `trace.py` / `screendiff.py`, PowerShell ikizleri.
- **Açık ve şeffaf:** MIT, no-root/no-flash; `SECURITY.md`, `CONTRIBUTING.md`, `AGENTS.md`/`CLAUDE.md` ile katkı ve güvenlik süreci yazılı; 412 basın makalesi ve 5+ dil README.
- **Hızlı bakım:** günlük commit, 11 sürüm, 2.004 birleşmiş PR; topluluk listeleri sürekli büyüyor.

## Dezavantajlar
- **ADB açığı:** 5555 düz metin; bazı firmware'lerde aynı ağdaki her cihaz shell alabilir. İş bitince kapatmayı unutmak, TV'yi ev ağına açık kapı bırakmak demek.
- **Soft-brick gerçek:** açık issue #2516 (NOVA 32", CVTE) boot logosunda takılı; kapanmış #795 (Android 4.4.2) "INICIALIZANDO"da kaldı. PCWorld de her iki projenin (cleanyourtv ve tv-detox) bazı TV'leri boot loop'a soktuğunu yazıyor. Kurtarma çoğu zaman fabrika ayarları → kurulum/ayar kaybı ve garanti tartışması.
- **Bilgisayar + kodlama asistanı varsayımı:** hazır APK yok; launcher için JDK 17–22 ve Android SDK 34 ile derleme gerekiyor. "15 dakika" ancak her şey yolunda giderse.
- **Ajanın yorumuna bağımlı:** `PROMPT.md` 20 KB, README 530 satır; ajan yanlış paketi seçerse geri dönüş kaydına güvenmek zorundasın. Yeni başlayan için karar yükü yüksek.
- **Tek kişi + hızlı büyüme:** 5.192 commit'in 2.430'u maintainer'da; 133 açık issue (266 sayısı PR'lar dahil). Firmware güncellemeleri listeleri bozuyor; katkıcı ilgisi azalırsa "AI ile üretilmiş, terk edilmiş proje" riski (PCWorld'ün eleştirisi).
- **Kapsam sınırı:** Samsung (Tizen), LG (webOS), Roku, Vizio, Hisense VIDAA desteklenmiyor; Fire TV'de Home değişmiyor (2015 box'ta debloat bile çalışmıyor); bazı Çin TCL'leri launcher kabul etmiyor.
- **Reklamların tamamı gitmiyor:** uygulama içi reklamlar (YouTube, streaming servisleri) duruyor; DNS ile yalnızca kısmi engelleme var.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **62.691** · Fork: **8.305** · Açık issue/PR: **185** · Son push: 2026-12-01 · Son sürüm: **v3.6.0** (2026-11-20)
- Son commit: **4 Kasım 2026** · Yıldız: **52.167** · Açık issue: **133** (266 = PR'lar dahil) · Son sürüm: **v3.3.0 (1 Kasım 2026)**, toplam 11
- 17 Ekim 2026'da oluşturuldu · 5.192 commit · 2.004 birleşmiş PR · 6.636 fork · 3.256 dosya · ~71 MB · 434 model klasörü
- Değerlendirme: **aktif** — günlük geliştirme ve gerçek topluluk katkısı var, ama repo 19 günlük ve bakım tek kişiye yakın; "olgun" muamelesi yapılmamalı.

## Best practices
- **Senaryo:** TV'n listede var → **Nasıl kullanılır:** `tv.py --probe` ile model/firmware'i doğrula, `examples/<model>/debloat.txt`'yi `disable.sh` ile uygula; aynı model numarasının farklı üretim varyantı olabileceğini başlık notlarından kontrol et.
- **Senaryo:** Model listede yok → **Nasıl kullanılır:** `PROMPT.md`'yi asistanla çalıştır, ajanın bulduğu paketleri küçük gruplar hâlinde kapat; sonra listeni `CONTRIBUTING.md` formatında geri ekle.
- **Senaryo:** Home'un kaybolmasından korkuyorsun → **Nasıl kullanılır:** Önce launcher'ı kur, HOME sorgusuyla yeni launcher'ın Home olduğunu doğrula, stok launcher'ı ancak ondan sonra kapat. Google TV'de `setupwraith`'i Wi-Fi ağı kayıtlıyken kapatma; önce ağı yeniden bağla.
- **Senaryo:** İş bitti, güvenlik → **Nasıl kullanılır:** Developer options'tan USB/Network/Wireless debugging'i kapat, TV'yi yeniden başlat, `python3 tools/adb-closed.py <ip>` çıktısının "kapalı" dediğini gör; Tailscale kullanıyorsan ADB portunu router'a açma.
- **Senaryo:** Firmware güncellemesi sonrası → **Nasıl kullanılır:** `check.py --fix` ile listeyi yeniden uygula, yeniden başlat ve Home'u kontrol et.
- **Senaryo:** Bilgisayar/AI aboneliği yok → **Nasıl kullanılır:** TidyTV (telefon, tek tık geri al) veya CleanMyTV'yi kullan; bunlar bağımsız projeler, sorumluluk onlarda.

## Alternatifler
- **TidyTV** — bilgisayar ve AI aboneliği yoksa, telefonla çalışır; listeleri cleanyourtv'den alır.
- **tv-detox** — daha küçük ve tek amaçlı prompt; kurulumu daha az parçalı.
- **Universal Android Debloater (UAD)** — genel Android debloat aracı; TV'ye özel listeleri yok ama tanınmış ve olgun.
- **Projectivy / AT4K / Kyu / FLauncher** — yalnızca launcher değiştirmek istiyorsan; Play Store'dan, ADB'siz.
- **ADB AppControl** — Windows GUI'siyle manuel kontrol isteyenlere.
- **Pi-hole / AdGuard DNS** — ağ seviyesinde reklam/tracker engelleme; TV'ye hiç dokunmaz.
- **Google TV "Apps only mode"** — launcher'a dokunmadan ana ekranı sadeleştirmenin resmî yolu.

## Karar özeti
- ✅ **Kullan:** Android/Google TV sahibiysen, reklam ve telemetriden rahatsızsan, ADB'yi açıp kapatma disiplinin varsa ve olası bir fabrika sıfırlamasını göze alıyorsan; özellikle TV modelin `examples/` içinde hazırsa.
- ❌ **Kullanma:** Cihaz tek ve kritikse, garanti/veri kaybı riskini taşımak istemiyorsan; bilgisayarın veya AI aboneliğin yoksa (TidyTV'ye bak); Samsung/LG/Roku/Vizio/Fire TV ise; uygulama içi reklamların kalkmasını bekliyorsan; sadece "Apple TV gibi görünsün" istiyorsan (Projectivy yeter).
- ↻ **2026-12-03 kontrolü:** repo artık 47 günlük (17 Ekim açılış), sürüm **v3.6.0** (20 Kasım), **62.691** yıldız, 185 açık issue/PR. «19 günlük» ifadesi bayat; «olgun muamelesi yapılmamalı» değerlendirmesi duruyor.
