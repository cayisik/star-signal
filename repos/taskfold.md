# taskfold — DSH oturumlarında biten görevleri özetleyip bağlam penceresini katlayan eklenti

**Repo:** https://github.com/yindf/taskfold · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Uzun DSH oturumlarında tamamlanan işleri adlandırılmış görevlere bölüp ham konuşmayı kısa bir özete indiriyor. Ajan `task_begin("...")` ile aralığı açar, `task_end("...")` ile kapatır; kapanışta o aralık tek başlıklı bir özete katlanır. Orijinal mesajlar dosyaya yazılır ve `fold_recall({fold: N})` ile aynen geri getirilir. DSH'nin yerleşik todo listesi bir planlama kontrol listesidir; taskfold ise konuşma geçmişini küçültür — bu yüzden ikisi rakip değil.

**Kurulum notu.** [package.json](https://github.com/yindf/taskfold/blob/25288a518194596e7bb3c46f54dd5462f99fd032/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `dsh-taskfold-client` yer alıyor. Paketin tanımladığı betikler arasında `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/yindf/taskfold/tree/25288a518194596e7bb3c46f54dd5462f99fd032) GitHub tarafından listelenen 77 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `docs/` (19), `test/` (16) ve `plugins/` (15). `docs/` altında en sık görülen uzantıların dağılımı 19 `.md`. Test adlandırmasına uyan 16 kaynak dosyası arasında [test/release.test.mjs](https://github.com/yindf/taskfold/blob/25288a518194596e7bb3c46f54dd5462f99fd032/test/release.test.mjs) ve [test/fold-drain.test.mjs](https://github.com/yindf/taskfold/blob/25288a518194596e7bb3c46f54dd5462f99fd032/test/fold-drain.test.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

## Kullanım alanları
- Saatler süren hata ayıklama oturumunda biten denemeleri ve tool çıktılarını katlamak.
- Test, refactor ve doküman gibi alt görevleri ayrı adlarla açıp kapatmak.
- Her istekte eski çıktıları yeniden göndermemek için token faturasını düşürmek.
- "Ne yapmıştık?" sorusuna `list_folds` ve özet başlıklarıyla bakmak.
- Eski bir kararın ayrıntısını `fold_recall` ile geri çağırmak.
- `showTaskBar` ile composer üstünde açık görev yığınını görmek.

## Avantajlar
- **Ölçülmüş tasarruf:** README'deki tek oturumda 142,7M → 52,1M prompt token (−%63,5), tepe bağlam %59,5 → %20,7; 441.100 token yüzeyden çekilmiş.
- **Basit model:** dört araç (`task_begin`, `task_end`, `list_folds`, `fold_recall`); ajan talimatı birkaç satır.
- **Geri dönüş var:** her fold'un orijinali diskte; özet yanlışsa `fold_recall` tam metni getirir, yeniden özet üretmez.
- **Yerleşik compaction ile uyumlu:** erken katlama baskıyı geciktiriyor; otomatik sıkıştırma yine çalışıyor.
- **Olgunluk sinyali:** 2 ayda 31 release, 15 test dosyası, CHANGELOG ve `docs/adr`; DSH 0.2.1-rc.5'e kadar doğrulanmış, MIT.
- **Görünürlük:** opsiyonel görev çubuğu iç içe görevleri, kapananları ve bekleyenleri gösteriyor; `minSpanTokens` ile eşik ayarlanıyor.

## Dezavantajlar
- **Tek geliştirici:** iki katkıcı kaydının ikisi de `yindf`; 11 yıldız ve 0 fork, bus factor'ünü düşürüyor.
- **Özet kalitesi modele bağlı:** yanlış özet kararı sonradan düzeltilemez; orijinal diskte kalsa da model onu yüzeyde görmüyor.
- **Eşik altı kalıcı:** `minSpanTokens` varsayılanı 2000; altındaki görevler "katlanmadan" kapanır ve geriye dönük katlama yoktur.
- **Cache'e duyarlı:** DSH'nin summarization girdisi değişirse tasarruf kaybolur; bunu `verify-cache.mjs` ile canlı log üzerinden kontrol etmek gerekiyor.
- **Kurulum tuzakları:** 0.37.7 ve 0.38.0 kurulamıyor; 24 saatten yeni npm sürümü çıplak adla gelmiyor; yükseltmek için kaldırıp yeniden kurmak gerekiyor.
- **Hızlı değişim ve CI yok:** 31 sürüm kısa sürede çıkmış; otomatik compaction ile etkileşim karmaşık (0.40.1'de düzeltilen takılı "folding…" satırı). Repo'da CI iş akışı görünmüyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **12** · Fork: **0** · Açık issue/PR: **0** · Son commit: **2026-12-03** · Son sürüm: **v0.40.1** (2026-11-03) · Son push: 2026-12-03 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-03 olduğu için eşiğin içinde; ancak son sürüm v0.40.1 2026-11-03 çıkmış ve 12 yıldız / 0 fork / 0 issue ile görünürlük düşük.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/yindf/taskfold/commits/25288a518194596e7bb3c46f54dd5462f99fd032/) 2026-09-30 ile 2026-12-24 arasındaki 12 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `dsh plugin --profile desktop add dsh-taskfold@0.40.1` (Web için `--profile web`); sürümü pinle, 24 saat kuralını ve bozuk 0.37.7/0.38.0'ı atla; sonra host'u yeniden başlat.
- **Senaryo:** Ajan disiplini → **Nasıl kullanılır:** her iş bloğunda `task_begin("<kısa ad>")`, bitince `task_end`; iç içe görevleri içten dışa kapat.
- **Senaryo:** Eşik ayarı → **Nasıl kullanılır:** `minSpanTokens` varsayılan 2000'de kalsın; çok küçük görevleri katlamaya çalışma, sabit özet maliyeti kazancı yiyor.
- **Senaryo:** Görünürlük → **Nasıl kullanılır:** Plugins sayfasındaki Taskfold kartında `showTaskBar` anahtarını aç; iş bitince kapat, gereksiz dock bırakma.
- **Senaryo:** DSH yükseltmesi sonrası → **Nasıl kullanılır:** `node scripts/verify-cache.mjs --since-restart` çalıştır; `list_folds` ile özetleri denetle, gerekirse `fold_recall`.

**Uygulama örneği.** Tamamlanan görevdeki tek açık soruyu ve bir dosya yolunu özet öncesinde işaretleyin. Katlama sonrasında ajandan yalnız kalan işi ve ilgili dosyayı söylemesini isteyin. Kısa bir özet açık soruyu çözülmüş gibi sunuyorsa sonraki görev yanlış varsayımla başlar.

İlgili kaynak — [client/taskfold-client.mjs](https://github.com/yindf/taskfold/blob/25288a518194596e7bb3c46f54dd5462f99fd032/client/taskfold-client.mjs).

## Alternatifler
- **DSH yerleşik otomatik compaction** — kullanıcı müdahalesi istemiyorsan; baskı odaklı ve otomatik.
- **Yerleşik todo listesi** — yalnızca plan/izleme gerekiyorsa; bağlamı küçültmez.
- **`/compact` + yeni oturum** — en düşük teknoloji, ama görevler arası bağlantı kopar.
- **dsh-memento** — oturumlar arası kalıcı hafıza; taskfold oturum içi bağlamla sınırlı.

## Karar özeti
- ✅ **Kullan:** Uzun kodlama oturumları yapıyorsan, ajanı görev açıp kapatmaya ikna edebiliyorsan ve token maliyeti önemliyse.
- ❌ **Kullanma:** Kısa/tek seferlik işlerde; özet kaybını kabul edemiyorsan; DSH sürümünü sık değiştirip cache doğrulaması yapamıyorsan.
