# dsh-status-rotator — DSH'nin durum satırını 1533 ifade, tema ve animasyonla kişiselleştiren kozmetik eklenti

**Repo:** https://github.com/01Virex/dsh-status-rotator · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH Web'de bir tur çalışırken görünen "Deep diving…" / "深度求索中…" metnini kendi ifade bankasıyla değiştiriyor. 1533 ifade, 14 tema paketi, daktilo efekti, gündüz/gece gradyanı, danmaku, 5 görünüm teması ve 4 balina kuyruğu animasyonu sunuyor. Host'un geçen süre sayacını ve ekran okuyucu duyurusunu koruyor; yalnızca metni ve görünümü değiştiriyor. Ekranda dönen şey bir durum ifadesi, metrik üretmiyor; işlevsel katkısı yok, tamamen kozmetik.

**Kurulum notu.** [package.json](https://github.com/01Virex/dsh-status-rotator/blob/dd5d1ed86015d5a8cbd1db2f939ec411f65ddf85/package.json) içinde tanımlanan çalışma koşullarına bakın. Paketin tanımladığı betikler arasında `test`, `test:browser`, `test:browser:label` ve `test:browser:settings` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/01Virex/dsh-status-rotator/tree/dd5d1ed86015d5a8cbd1db2f939ec411f65ddf85) GitHub tarafından listelenen 91 dosyanın 16 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `scripts/` (51), `assets/` (11) ve `.github/` (8). `scripts/` altında en sık görülen uzantıların dağılımı 29 `.cjs`, 14 `.html` ve 3 `.json`. GitHub Actions için 5 iş akışı tanımı var. [.github/workflows/qc.yml](https://github.com/01Virex/dsh-status-rotator/blob/dd5d1ed86015d5a8cbd1db2f939ec411f65ddf85/.github/workflows/qc.yml) ve [.github/workflows/test.yml](https://github.com/01Virex/dsh-status-rotator/blob/dd5d1ed86015d5a8cbd1db2f939ec411f65ddf85/.github/workflows/test.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Kişisel DSH Web'de durum satırını mizahi veya edebi ifadelerle değiştirmek.
- Ekran kaydı/demo için Neon, Terminal, Candy veya Glitch teması seçmek.
- Gece/gündüz farklı palet; `schedule` ile mesai dışı preset'e geçmek.
- Sekme başlığında `{phaseLabel} {elapsed}` gibi şablonlarla ilerleme göstermek.
- Danmaku'yu arka planda bırakıp "çalışıyor" hissini güçlendirmek.
- Başka eklentilere `ctx.statusRotator` ile paket, placeholder veya danmaku sağlamak.

## Avantajlar
- **Geniş özelleştirme:** 14 paket, 5 tema, 4 kuyruk hareketi, 18 placeholder (`{model}`, `{tps}`, `{pending}`, `{retry}`, `{tools}`…), `when` koşulları ve ağırlıklı seçim.
- **Aktif bakım ve sürüm disiplini:** 74 release, v0.38.0; `.github/workflows` altında test, release ve ifade botu iş akışları var. Eylül 2026'da 44 sürüm çıkmış.
- **Ayarlar sayfası:** dört sekmeli gerçek bir settings UI, anında uygulama, SSE ile hot reload ve ETag/If-Match ile çakışma koruması.
- **Topluluk otomasyonu:** ifade gönderimi issue formundan otomatik PR'a dönüşüyor; star paketleri haftalık yenileniyor; 9 katkıcı ve 123 kapatılmış PR var.
- **Host'a saygılı:** saat yalnızca okunuyor, `aria-live` duyurusu korunuyor, `prefers-reduced-motion` destekleniyor, danmaku maskesi arkasında durduruluyor.
- **MIT ve npm'de:** `dsh plugin --profile web add dsh-status-rotator` ile kuruluyor; ayrıcalıklı bir izin istemiyor.

## Dezavantajlar
- **Kozmetik:** token, hız veya doğruluk kazandırmıyor; bakım maliyeti yalnızca görünüm için.
- **Host DOM'una bağlı:** 0.1.7'de satır fold header'a, 0.2.0'da ayrı `div[data-chat-running]` satırına taşındı; eklenti her iki düzeni de taklit ediyor. Her DSH arayüz değişikliği kırılma riski; README iki host sürümü için ayrı davranış anlatıyor.
- **Boyut ve kaynak maliyeti:** repo ~7,9 MB (150 karelik SVG animasyonlar, GIF'ler). Danmaku varsayılan açık; 12 eşzamanlı balon ve gradyan animasyonu düşük güçlü makinelerde pil/CPU tüketir.
- **Ağ çıkışı:** ifade bankası varsayılan olarak 6 saatte bir jsDelivr'dan çekiliyor; kapatılmazsa kapalı ağda gecikme/hataya yol açar (`DSH_STATUS_ROTATOR_BANK_URL=off`).
- **Sessiz bastırma:** `localStorage` override'ı varsa `config.json` sessizce yok sayılır; yalnızca konsolda uyarı çıkar. Ayarların kalıcı olmaması hatası (#146) hâlâ açık.
- **Güvenlik yüzeyi ve hızlı değişim:** yerel HTTP config rotası (same-origin + renk whitelist ile korunuyor) ve 0.x sürüm hattında sık davranış değişikliği var.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **244** · Fork: **7** · Açık issue/PR: **0** · Son commit: **2026-12-21** · Son sürüm: **v0.39.0** (2026-12-11) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21, son sürüm 2026-12-11'de v0.39.0; açık issue/PR 0'a inmiş, iki haftalık sürüm ritmi sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/01Virex/dsh-status-rotator/commits/dd5d1ed86015d5a8cbd1db2f939ec411f65ddf85/) 2026-11-09 ile 2026-12-28 arasındaki 15 ayrı güne dağılıyor. Bunların 11 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Web'de `dsh plugin --profile web add dsh-status-rotator`, Desktop'ta `--profile desktop`; ilk kurulumdan sonra host'u yeniden başlat.
- **Senaryo:** Aşamalı geçiş → **Nasıl kullanılır:** önce `config.labelSource: "host"` ile dene, görünüm oturunca `"phrases"`e geç; boş bankta host metnine düşer.
- **Senaryo:** Kaynak tasarrufu → **Nasıl kullanılır:** Status Texts → Appearance → Danmaku'yu kapat, yalnızca gradyan + daktilo bırak; `whaleTailMotion` kapalı kalsın.
- **Senaryo:** Kapalı ağ → **Nasıl kullanılır:** `DSH_STATUS_ROTATOR_BANK_URL=off` veya `DSH_STATUS_ROTATOR_BANK_INTERVAL_MS=0`; bank güncellemesini tamamen yerelleştir.
- **Senaryo:** Yedekleme → **Nasıl kullanılır:** `$DSH_HOME/status-rotator/config.json` dosyasını kopyala; yükseltmeden sonra ayar kaybolursa geri koy ve sürüm notlarını izle.

**Uygulama örneği.** Bir görevi kullanıcı onayında bekletip durum satırını birkaç dönüş boyunca izleyin. Değişen ifade, ajanın yeni bir işlem yaptığı izlenimini verebilir. Gerçek bekleme durumunun görünür kaldığından emin olun. Hareket hassasiyeti olan kullanıcılar için sabit metinle okunabilirliği karşılaştırın.

İlgili kaynak — [CHANGELOG.md](https://github.com/01Virex/dsh-status-rotator/blob/dd5d1ed86015d5a8cbd1db2f939ec411f65ddf85/CHANGELOG.md).

## Alternatifler
- **DSH varsayılan durum satırı** — sıfır risk, sıfır bakım; işlevsel olarak hiçbir şey kaybetmezsin.
- **dsh-whale-sway** — yalnızca kuyruk animasyonu istiyorsan; README'nin referans verdiği eklenti.
- **Tema/görünüm eklentileri** — tüm arayüz görünümünü değiştirmek istiyorsan.
- **Kendi küçük CSS'in** — tek seferlik renk/font değişikliği için 7,9 MB'lık eklenti fazla.

## Karar özeti
- ✅ **Kullan:** Kişisel DSH Web'de görsel çeşitlilik ve mizah istiyorsan; animasyon maliyetini sorun etmiyorsan.
- ❌ **Kullanma:** Düşük güçlü/uzak masaüstünde çalışıyorsan; DSH'yi sık yükseltiyorsan; durum satırından işlevsel bilgi bekliyorsan.
