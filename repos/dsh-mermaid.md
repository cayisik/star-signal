# dsh-mermaid — DSH web sohbetindeki Mermaid kod bloklarını SVG diyagrama çeviren eklenti

**Repo:** https://github.com/AKS1st/dsh-mermaid · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Sohbet mesajlarındaki mermaid kod çitlerini yakalayıp SVG diyagrama dönüştürüyor. Mermaid'in ~700 KB'lık paketi ilk diyagrama kadar yüklenmiyor; host yarısı bu dosyayı `/mermaid-dist` yolundan kendi `node_modules` dizininden servis ediyor. Diyagramlar görünüm alanına girince sırayla çiziliyor, tam ekran katmanda yakınlaştırma ve kaydırma yapılabiliyor, tema açık/koyu tercihini takip ediyor.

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
- **Canlı (2026-12-03):** Yıldız: **10** · Fork: **3** · Açık issue/PR: **1** · Son push: 2026-08-18 · Son sürüm: yok
- Son commit: **17 Ağustos 2026** · Yıldız: **9** · Açık issue: **1** (+1 açık PR) · Son sürüm: **yok** (release yayınlanmamış; `package.json` 0.5.0)
- Değerlendirme: **durgun** — Ağustos'tan beri commit yok ve açık PR, DSH'nin yeni kod bloğu arayüzüyle uyumsuzluğu düzeltiyor; birleştirilmediği sürece eklenti güncel DSH'de işlevsiz kalabilir.

## Best practices
- **Uyumluluk kontrolü:** Kurmadan önce DSH sürümünüzün kod bloklarında araç çubuğu gösterip göstermediğine bakın. Gösteriyorsa PR dalını deneyin: `gh pr checkout 3` → `npm ci && npm run build` → `dsh plugin --profile web add .`.
- **Kurulum:** `dsh plugin --profile web add github:AKS1st/dsh-mermaid`; pnpm `ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED` derse paketi profilin `pnpm-workspace.yaml` → `allowBuilds` listesine ekleyip yineleyin, sonra `dsh web`.
- **Güvenlik:** `securityLevel` değerini `cordis.patch.yml` içinde `loose` yapmayı denemeyin; kod `strict` dışındaki değerleri kabul etmiyor.

## Alternatifler
- Mermaid Live Editor (mermaid.live) — diyagramı ayrı sekmede çizmek; eklenti ve uyumluluk riski yok.
- DSH'nin yerleşik kod bloğu ve kopyalama düğmesi — diyagram görselleştirmesi şart değilse.
- PR #3 metninde anılan `candy-Tong/dsh-mermaid` çatalı — çit metninden dil tahmin ederek aynı sorunu aşmaya çalışan varyant.

## Karar özeti
- ✅ **Kullan:** DSH sürümünüz kod bloğu araç çubuğu öncesindeyse veya PR #3'ü uygulamaya razıysanız.
- ✅ **Kullan:** Sohbette sık diyagram üretiyorsanız ve `strict` güvenlik modeli yeterliyse.
- ❌ **Kullanma:** Güncel DSH'de kurulumdan sonra hiç uğraşmadan çalışmasını bekliyorsanız.
- ❌ **Kullanma:** Mesajların programatik olarak gönderilmesini istemiyorsanız; "AI'a gönder" düğmesi bunu yapıyor.
