# dsh-mermaid — DSH web sohbetindeki Mermaid kod bloklarını SVG diyagrama çeviren eklenti

**Repo:** https://github.com/AKS1st/dsh-mermaid · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Sohbet mesajlarındaki mermaid kod çitlerini yakalayıp SVG diyagrama dönüştürüyor. Mermaid'in ~700 KB'lık paketi ilk diyagrama kadar yüklenmiyor; host yarısı bu dosyayı `/mermaid-dist` yolundan kendi `node_modules` dizininden servis ediyor. Diyagramlar görünüm alanına girince sırayla çiziliyor, tam ekran katmanda yakınlaştırma ve kaydırma yapılabiliyor, tema açık/koyu tercihini takip ediyor.

**Kurulum notu.** [package.json](https://github.com/AKS1st/dsh-mermaid/blob/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node ^22.19 || >=24`. Bağımlılık bildiriminde `mermaid` yer alıyor. Paketin tanımladığı betikler arasında `build`, `check` ve `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/AKS1st/dsh-mermaid/tree/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48) GitHub tarafından listelenen 42 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `lib/` (16), `src/` (6) ve `assets/` (4). `lib/` altında en sık görülen uzantıların dağılımı 9 `.js`, 6 `.ts` ve 1 `.map`. Test adlandırmasına uyan 4 kaynak dosyası arasında [tests/host.spec.ts](https://github.com/AKS1st/dsh-mermaid/blob/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/tests/host.spec.ts) ve [tests/bundle-e2e.spec.ts](https://github.com/AKS1st/dsh-mermaid/blob/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/tests/bundle-e2e.spec.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

## Kullanım alanları
- Mimari, akış ve sıralama (sequence) diyagramlarını sohbetin içinde görmek
- Gantt, sınıf, durum ve zihin haritası çıktılarını okumak
- Uzun diyagramı tam ekranda yakınlaştırıp incelemek
- Karanlık temada diyagramın okunabilir kalması

## Avantajlar
- İstemci paketi ~10 KB (gzip ~4 KB); Mermaid yalnızca gerçekten mermaid çiti göründüğünde yükleniyor, açılış grafiğine girmiyor.
- Güvenlik modeli sağlam: `securityLevel` `strict`'e sabitlenmiş, `loose` kabul edilmiyor; etiketler Mermaid'in DOMPurify'ından geçiyor ve `bindFunctions` çağrılmadığı için tıklama işleyicisi bağlanmıyor.
- Host tarafında yol aşımı (path traversal) koruması var ve yalnızca iki dosya (`mermaid.min.js` + `.map`) servis ediliyor; kod bunu `distRoot` sınırı ve beyaz listeyle doğruluyor.
- Görünüm alanına dayalı çizim ve asenkron kuyruk: çok sayıda diyagramda ana iş parçacığı bloke olmuyor, ekrandan çıkan diyagram çizimi durduruyor.
- Dört test dosyası (DOM, host, paket ve canlı sunucu uçtan uca), TypeScript ve `tsdown` derlemesi mevcut. Render başarısız olursa kaynak kod bloğu korunuyor.

## Dezavantajlar
- **Güncel DSH'de çalışmıyor olabilir:** açık PR #3 (18 Ağustos 2026), DSH'nin kod bloğu araç çubuğu değişikliğinden sonra mermaid çitlerinin hiç algılanmadığını söylüyor — dil artık DOM'da `infostring` olarak durmuyor. PR düzeltmeyi getiriyor ama birleştirilmemiş.
- Seçiciler kırılgan: `md-code-block` sınıfına ve dil metnine bağlı; PR'ın önerdiği düzeltme bile React prop'larını okuyor, yani üst renderer her değiştiğinde eklenti sessizce durabilir.
- **"AI'a gönder" düğmesi** textarea'ya değeri yazıp `input` olayı ve sentetik `Enter` gönderiyor; mesajı sizin adınıza iletir, token harcar ve modelde araç çağrısı tetikleyebilir. Kazara tıklamaya açık.
- Release yok (`0.5.0`), son commit 17 Ağustos 2026, 9 yıldız, 2 katkıcı. Hata düzeltmesi topluluktan gelmiş ama sahibi birleştirmemiş.
- Mermaid sürümü profildeki `node_modules`'tan geldiği için bağımlılık güncellemesi eklentiyi habersiz etkileyebilir.
- `strict` modda diyagram içi tıklama etkileşimi yok. Arayüz yalnızca Çince ve İngilizce.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **10** · Fork: **3** · Açık issue/PR: **1** · Son commit: **2026-08-17** · Son sürüm: **yok** · Son push: 2026-08-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — son commit 17 Ağustos 2026'nın (2026-08-17) ötesine geçmedi, son push 18 Ağustos; release yok ve 1 açık issue/PR duruyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 19 kayıt](https://github.com/AKS1st/dsh-mermaid/commits/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/) 2026-08-14 ile 2026-08-17 arasındaki 4 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-08-17 · 2708cdf](https://github.com/AKS1st/dsh-mermaid/commit/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48) — 9 dosyada 17 satır eklenmiş, 17 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `package-lock.json` ve `tests/live-server-e2e.spec.ts`.

- [2026-08-16 · 8c7407b](https://github.com/AKS1st/dsh-mermaid/commit/8c7407b7a0ca36f69b19992d629f4a4eee3b5ddb) — 1 dosyada 0 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `package.json`.

## Best practices
- **Uyumluluk kontrolü:** Kurmadan önce DSH sürümünüzün kod bloklarında araç çubuğu gösterip göstermediğine bakın. Gösteriyorsa PR dalını deneyin: `gh pr checkout 3` → `npm ci && npm run build` → `dsh plugin --profile web add .`.
- **Kurulum:** `dsh plugin --profile web add github:AKS1st/dsh-mermaid`; pnpm `ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED` derse paketi profilin `pnpm-workspace.yaml` → `allowBuilds` listesine ekleyip yineleyin, sonra `dsh web`.
- **Güvenlik:** `securityLevel` değerini `cordis.patch.yml` içinde `loose` yapmayı denemeyin; kod `strict` dışındaki değerleri kabul etmiyor.

**Uygulama örneği.** İki düğümlü bir akışta Türkçe karakter ve uzun etiket deneyin. Ardından bir bağlantı satırını yarım bırakarak özgün kodun geri alınabilir olduğunu doğrulayın. Geçerli diyagramı dar ekranda açıp ok uçlarını ve kaydırmayı inceleyin. Kopyalama sırasında kaynak metnin mi görselin mi taşındığını belirleyin.

İlgili kaynak — [lib/client.js](https://github.com/AKS1st/dsh-mermaid/blob/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/lib/client.js).

## Alternatifler
- Mermaid Live Editor (mermaid.live) — diyagramı ayrı sekmede çizmek; eklenti ve uyumluluk riski yok.
- DSH'nin yerleşik kod bloğu ve kopyalama düğmesi — diyagram görselleştirmesi şart değilse.
- PR #3 metninde anılan `candy-Tong/dsh-mermaid` çatalı — çit metninden dil tahmin ederek aynı sorunu aşmaya çalışan varyant.

## Karar özeti
- ✅ **Kullan:** DSH sürümünüz kod bloğu araç çubuğu öncesindeyse veya PR #3'ü uygulamaya razıysanız.
- ✅ **Kullan:** Sohbette sık diyagram üretiyorsanız ve `strict` güvenlik modeli yeterliyse.
- ❌ **Kullanma:** Güncel DSH'de kurulumdan sonra hiç uğraşmadan çalışmasını bekliyorsanız.
- ❌ **Kullanma:** Mesajların programatik olarak gönderilmesini istemiyorsanız; "AI'a gönder" düğmesi bunu yapıyor.
