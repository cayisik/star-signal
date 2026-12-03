# dsh-skin — DSH web arayüzüne 7 hazır palet, duvar kağıdı ve 奶龙 masaüstü maskotu ekleyen eklenti

**Repo:** https://github.com/KinGao294/dsh-skin · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH'nin tema çalışma zamanına 7 küratörlü palet kaydediyor ve **Ayarlar → Genel** altına üç satır ekliyor: deri seçimi, duvar kağıdı (opaklık/bulanıklık/yerleştirme) ve sürüklenebilir bir ejderha maskotu. Paletler `--dsw-alias-*` katmanını ezer; ana tuval ile kenar çubuğu yarı saydam olur, duvar kağıdı arkadan görünür, mesaj kartları opak kalır. Maskot ajanın durumunu (boşta → düşünüyor → çalışıyor → bitti → uyuyor) takip ediyor.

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
- **Canlı (2026-12-03):** Yıldız: **19** · Fork: **7** · Açık issue/PR: **4** · Son push: 2026-08-18 · Son sürüm: yok
- Son commit: **18 Ağustos 2026** · Yıldız: **17** · Açık issue: **4** (+1 açık PR) · Son sürüm: **yok** (release yayınlanmamış; `package.json` 0.4.0)
- Değerlendirme: **durgun** — Ağustos'tan beri commit yok, açık PR kritik bir uyumluluk düzeltmesi taşıyor ve iki bildirilmiş kalıcılık hatası yanıtsız.

## Best practices
- **Kurulum:** `dsh plugin --profile web add -w /yol/dsh-skin` — `-w` zorunlu; profildeki `pnpm-workspace.yaml` yüzünden düz `add` `ERR_PNPM_ADDING_TO_ROOT` veriyor. Ardından `dsh web`.
- **Uyumluluk:** DSH 0.1.3+ kullanıyorsanız önce PR #20'yi uygulayın (`gh pr checkout 20`, `package.json` içindeki `inject` alanını `@deepseek-ai/dsh-client-store` yapın), yoksa eklenti hiç yüklenmez.
- **Duvar kağıdı:** Yerel dosya yerine `https://` URL kullanın; data URL kotayı doldurup ayarların sessizce kaybolmasına yol açar.

## Alternatifler
- `dsh-theme-plugin` — renk/token özelleştirmesi daha esnek, duvar kağıdı ve maskot yok; yeni DSH hattına daha az bağımlı görünüyor.
- DSH'nin yerleşik tema ayarı (sistem / açık / koyu) — sıfır risk, üç seçenek.
- `dsh-anthropic-fonts` — yalnızca tipografi değişsin istiyorsanız daha dar kapsamlı.

## Karar özeti
- ✅ **Kullan:** Sabit portlu `dsh web` kullanıyorsanız, PR #20'yi uygulamaya razıysanız ve hazır paletler hoşunuza gittiyse.
- ✅ **Kullan:** Duvar kağıdını harici URL ile verip maskotu kapatacaksanız.
- ❌ **Kullanma:** Masaüstü uygulamasında kalıcı duvar kağıdı/deri bekliyorsanız; bilinen ve düzeltilmemiş bir sınır.
- ❌ **Kullanma:** Güncel DSH'de kurulum sonrası hiç uğraşmadan çalışmasını istiyorsanız.
