# dsh-skin — DSH web arayüzüne 7 hazır palet, duvar kağıdı ve 奶龙 masaüstü maskotu ekleyen eklenti

**Repo:** https://github.com/KinGao294/dsh-skin · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH'nin tema çalışma zamanına 7 küratörlü palet kaydediyor ve **Ayarlar → Genel** altına üç satır ekliyor: deri seçimi, duvar kağıdı (opaklık/bulanıklık/yerleştirme) ve sürüklenebilir bir ejderha maskotu. Paletler `--dsw-alias-*` katmanını ezer; ana tuval ile kenar çubuğu yarı saydam olur, duvar kağıdı arkadan görünür, mesaj kartları opak kalır. Maskot ajanın durumunu (boşta → düşünüyor → çalışıyor → bitti → uyuyor) takip ediyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/KinGao294/dsh-skin/tree/0a571a27adcc5f780b7b72386c9c294243eec5b3) GitHub tarafından listelenen 10 dosyanın 6 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `lib/` (4). `lib/` altında en sık görülen uzantıların dağılımı 2 `.js` ve 2 `.ts`.

## Kullanım alanları
- Koyu tema çeşitleri: `skin-ocean`, `skin-graphite`, `skin-forest`, `skin-sunset`, `skin-midnight` (saf siyah OLED)
- Açık tema: `skin-paper`, `skin-sakura`
- Masaüstü duvar kağıdı veya video arka planıyla çalışma ortamını kişiselleştirmek
- Ajanın uzun görevlerde "çalışıyor / bitti" durumunu göz ucuyla görmek

## Avantajlar
- 7 palet `skin-*` ön ekiyle ad alanına alınmış; resmî `sakura` / `graphite` temalarıyla çakışmıyor, eski ön eksiz kimlikler okuma sırasında taşınıyor.
- Yalnızca alias token'larını eziyor; okunabilirlik için iç yüzeyleri opak bırakma kararı doğru.
- Duvar kağıdı `z-index: -1` sabit katmanda; yalnızca yarı saydam tuval ve kenar çubuğundan görünüyor, metnin arkasına girmiyor.
- Maskot tamamen satır içi SVG — ek asset, ağ isteği veya bağımlılık yok; 64-180 px arası ölçekleniyor.
- README çok ayrıntılı: hangi API'nin kullanıldığı, localStorage anahtarları ve DSH'nin `WEB_SETTINGS_NAMESPACES` sınırı yazıyor.
- 17 yıldız / 7 fork; küçük ama görünür bir ilgi var. MIT lisanslı, 99 KB.

## Dezavantajlar
- **Güncel DSH'de büyük olasılıkla yüklenmiyor:** `lib/client.js` hâlâ `@deepseek-ai/dsh-client-runtime/client` istiyor. Açık PR #20 (7 Eylül 2026), bu paketin DSH 0.1.3'te kaldırıldığını ve eklentinin "module table" hatasıyla açılmadığını gösteriyor; düzeltme iki aydır birleştirilmemiş.
- **Kalıcılık iddiası sahada tutmuyor:** issue #15, 0.3.1'de yeniden başlatınca derinin kaybolduğunu (80 ms'lik yeniden uygulama yetersiz, 500 ms'ye çıkarınca düzeliyor) söylüyor. Issue #18 ise masaüstü uygulamasının her açılışta farklı port kullandığını, localStorage'ın port bazlı izole olduğunu ve duvar kağıdının bu yüzden silindiğini açıklıyor.
- 4 açık issue + 1 açık PR var, hiçbirine yanıt yok; issue #19 sadece dizin listeleme daveti.
- Duvar kağıdı yerel görselde 2 MB'a kadar data URL olarak localStorage'a yazılıyor; tarayıcı kotası (~5 MB) dolunca kayıt sessizce başarısız olur.
- Maskot işlevsel değil, ekran alanı kaplıyor. Türkçe arayüz yok.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **19** · Fork: **7** · Açık issue/PR: **4** · Son commit: **2026-08-18** · Son sürüm: **yok** · Son push: 2026-08-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — Son commit ve push 2026-08-18'de (2026-08-18), GitHub sürümü yok; 4 açık issue/PR yanıtsız duruyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 6 kayıt](https://github.com/KinGao294/dsh-skin/commits/0a571a27adcc5f780b7b72386c9c294243eec5b3/) 2026-08-13 ile 2026-08-18 arasındaki 3 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-08-18 · 0a571a2](https://github.com/KinGao294/dsh-skin/commit/0a571a27adcc5f780b7b72386c9c294243eec5b3) — 4 dosyada 758 satır eklenmiş, 16 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `lib/client.js` ve `preview.html`.

- [2026-08-15 · 65c79b0](https://github.com/KinGao294/dsh-skin/commit/65c79b09d4c5f23e72076ff6b6b6b26c883f935c) — 4 dosyada 197 satır eklenmiş, 49 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `lib/client.js` ve `lib/types/client/index.d.ts`.

- [2026-08-15 · e1ef589](https://github.com/KinGao294/dsh-skin/commit/e1ef589bab0f1ec102ed48cebd0e1c73ac82da00) — 3 dosyada 260 satır eklenmiş, 31 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `lib/client.js` ve `README.md`.

## Best practices
- **Kurulum:** `dsh plugin --profile web add -w /yol/dsh-skin` — `-w` zorunlu; profildeki `pnpm-workspace.yaml` yüzünden düz `add` `ERR_PNPM_ADDING_TO_ROOT` veriyor. Ardından `dsh web`.
- **Uyumluluk:** DSH 0.1.3+ kullanıyorsanız önce PR #20'yi uygulayın (`gh pr checkout 20`, `package.json` içindeki `inject` alanını `@deepseek-ai/dsh-client-store` yapın), yoksa eklenti hiç yüklenmez.
- **Duvar kağıdı:** Yerel dosya yerine `https://` URL kullanın; data URL kotayı doldurup ayarların sessizce kaybolmasına yol açar.

**Uygulama örneği.** Bir duvar kâğıdının en açık ve en koyu bölümleri üzerine aynı kod bloğunu getirin. Girinti, yorum rengi ve seçili satır iki konumda da ayırt edilebilmeli. Maskot açıkken pencereyi daraltıp sağ alttaki işlem düğmelerinin kullanılabilir kaldığını kontrol edin.

İlgili kaynak — [lib/client.js](https://github.com/KinGao294/dsh-skin/blob/0a571a27adcc5f780b7b72386c9c294243eec5b3/lib/client.js).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/KinGao294/dsh-skin/blob/0a571a27adcc5f780b7b72386c9c294243eec5b3/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler

- **[dsh-theme-plugin](https://star-signal.winternai.workers.dev/repos/dsh-theme-plugin/)** — DSH web arayüzü için 5 hazır paletli, 70+ türetilmiş token üreten tema stüdyosu.
- **[dsh-wallpaper-engine](https://star-signal.winternai.workers.dev/repos/dsh-wallpaper-engine/)** — Wallpaper Engine duvar kağıtlarını DeepSeek Harness sohbet arayüzünün arkasına taşıyan eklenti.

## Karar özeti
- ✅ **Kullan:** Sabit portlu `dsh web` kullanıyorsanız, PR #20'yi uygulamaya razıysanız ve hazır paletler hoşunuza gittiyse.
- ✅ **Kullan:** Duvar kağıdını harici URL ile verip maskotu kapatacaksanız.
- ❌ **Kullanma:** Masaüstü uygulamasında kalıcı duvar kağıdı/deri bekliyorsanız; bilinen ve düzeltilmemiş bir sınır.
- ❌ **Kullanma:** Güncel DSH'de kurulum sonrası hiç uğraşmadan çalışmasını istiyorsanız.
