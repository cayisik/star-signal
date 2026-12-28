# awesome-dsh-plugin — DeepSeek Harness (dsh) için topluluk eklenti dizini ve eklenti marketi endeksi

**Repo:** https://github.com/awesome-dsh-plugin/awesome-dsh-plugin · **Dil:** JavaScript · **Lisans:** CC0-1.0

## Ne işe yarar?
DeepSeek Harness (`dsh`) için topluluk tarafından geliştirilen eklentilerin küratörlü listesidir. 16.705 eklentiyi 23 kategoride (UI, bellek, araçlar, güvenlik, tema, oturum yönetimi, eklenti marketleri vb.) İngilizce ve Çince açıklamalarla sunar. Her eklenti `dsh.bundle` manifesti bildiren ve `dsh plugin add` ile kurulabilen bir paket olmalıdır; liste aynı zamanda jsDelivr üzerinden servis edilen makine-okunur bir eklenti marketi endeksi olarak da çalışır. Eklenti verileri `data/plugins/` altında eklenti başına bir YAML dosyasında tutulur, README ve web sitesi buradan üretilir.

## Kullanım alanları
- `dsh` içinde eklenti aramak: dsh 0.2.1+ → **Plugins → Discover → Index sources** → `https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json`
- `dsh-market` market arayüzünde (Settings içinde arama, tek tıkla kurulum/güncelleme) listelenen eklentileri görmek
- Kategori bazında keşif: UI geliştirmeleri, bellek, ses, tarayıcı, Git/kod inceleme, uzaktan mobil erişim, güvenlik/izinler vb.
- Kendi eklentisini listeye eklemek: `data/plugins/<owner>__<repo>.yml` dosyasıyla PR açmak
- Site/araç geliştiricileri için veri kaynağı: README, `count.json`, market endeksi ve yıldız/indirme verileri
- Eklenti kurmadan önce alternatifleri ve kategorileri karşılaştırmak

## Avantajlar
- Geniş kapsam: 16.705 kayıt, 23 kategori, İngilizce + Çince açıklama; DSH ekosisteminin en büyük dizinlerinden biri
- Kurulabilirlik denetimi: CI manifest, dosya adı, URL, kategori ve açıklama biçimini doğrular; birleştirme öncesi bakımcı hedef repoyu okuyup açıklamanın doğruluğunu ve sınıflandırmayı kontrol eder
- Bakımlı ve canlı: commit (21 Aralık 2026), günde ortalama ~100 commit'lik veri güncellemesi; ölü/bozuk depolar listeden çıkarılıyor
- İki dilli ve düşük çatışmalı katkı akışı: eklenti başına tek YAML dosyası, README'ler otomatik üretiliyor
- Makine-okunur endeks: jsDelivr üzerinden hızlı market indeksi, web sitesi (`awesome-dsh-plugin.com`), yıldız ve indirme istatistikleri
- Açık lisans (CC0-1.0) ve net uyarı: liste güvenlik denetimi değildir, kurulumun kullanıcı sorumluluğunda olduğu açıkça yazılır

## Dezavantajlar
- Güvenlik garantisi yok: eklenti kurmak üçüncü taraf kodunu kullanıcının izinleriyle çalıştırır; araç onayları eklenti kodunu sandbox'lamaz. Listedeki bazı girişlerin açıklamaları bile "HTTP route'larında DSH erişim kontrolü yok" gibi riskleri kendisi belirtiyor
- Devasa README: ~6,1 MB ve 16.705 satır; GitHub üzerinde gözle taranamaz, mutlaka web sitesi/market eklentisi gerekir
- İnceleme kuyruğu şişkin: 1.020 açık kayıt/PR'ın 997'si PR, yalnızca 23'ü issue; birleştirme hızı ve inceleme derinliği zorlanabilir. Bakımcılar, ilgisiz girişleri değiştiren bir PR'ın iki kez gözden kaçtığını (#1348) kabul ediyor
- Genç ve hızlı değişen ekosistem: proje 13 Ağustos 2026'da açıldı, DSH hâlâ önizleme aşamasında; kategoriler ve eklenti API'leri sık değişiyor
- Sürümlü release yok: GitHub Release yayınlanmıyor, dağıtım sürekli `main` üzerinden; tekrarlanabilir sürüm/kilitleme için sabit bir snapshot verilmiyor
- Liste kalite sıralaması yapmaz: bir eklentinin listede olması güvenilir veya iyi olduğu anlamına gelmez; DeepSeek ile resmi bağlantı yoktur

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **26.974** · Fork: **12.206** · Açık issue/PR: **953** · Son commit: **2026-12-21** · Son sürüm: **yok** · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve son push 2026-12-21; 13 Ağustos 2026'da açılan repo ~4 ayda 26,9 bin yıldıza ulaştı ve günlük veri/README güncellemeleri sürüyor.

## Best practices
- **Hızlı arama:** README'yi taramak yerine `dsh` içinde Discover'a jsDelivr endeksini ekle veya `dsh plugin --profile web add dshmarket` ile market arayüzünü kur.
- **Kurulum öncesi risk kontrolü:** Yabancı eklentiyi kendi deposunda oku, `dsh.bundle` manifestine ve ağ/fs erişimine bak; ilk denemeyi anahtar bulunmayan ayrı bir profil veya konteynerde yap.
- **Sürüm sabitleme:** Kurulumda `dsh plugin add <paket>@1.2.3` yaz; `dsh` son 24 saatte yayınlanan sürümü atlar ve sabit sürüm tekrarlanabilir kurulum sağlar. `ERR_PNPM_IGNORED_BUILDS` alırsan profil `pnpm-workspace.yaml` dosyasına ilgili paket için `allowBuilds` ekle.
- **Katkı verirken:** Yalnızca `data/plugins/<owner>__<repo>.yml` ekle; README'yi elle düzenleme. Yerelde `npm ci && node scripts/generate-readme.mjs` çalıştırarak CI doğrulamasını önceden geç; açıklamada `: ` varsa tırnak kullan.
- **Araç entegrasyonu:** 6 MB'lık README'yi parse etme; jsDelivr `index.json`/`count.json` ve `data/` altındaki yapılandırılmış verileri tüket.

## Alternatifler
- **dsh-market** — Bu listenin önerdiği resmi olmayan market arayüzü; Settings içinde arama, tek tıkla kurulum/güncelleme istiyorsan.
- **Diğer topluluk awesome listeleri** (ör. `kejixiaoliang/awesome-dsh-plugins`, `SihanTeng/awesome-deepseek-harness-plugins`) — daha küçük, farklı editöryel filtreli bir liste tercih ediyorsan.
- **GitHub `topic:dsh-plugin` araması ve dsh.so / dsh.deepseek404.com gibi market siteleri** — küratörlü liste yerine ham keşif ve site bazlı güvenlik taraması istiyorsan.
- **Resmi `deepseek-ai/deepseek-harness` dokümanları** — eklenti keşfi değil, DSH'nin kendi kurulum ve API referansı için.

## Karar özeti
- ✅ **Kullan:** DeepSeek Harness'ta eklenti arıyorsan, geniş ve güncel bir topluluk kataloğuna ihtiyacın varsa veya DSH ekosistemi için makine-okunur bir eklenti endeksi tüketiyorsan. Kurulumdan önce kaynağı incelemeyi ve riskli/yabancı eklentileri izole denemeyi kabul ediyorsan.
- ❌ **Kullanma:** Listeyi güvenlik onayı sanıyorsan; üretim ortamında denetlenmemiş üçüncü taraf eklentilerini kullanıcı anahtarlarının bulunduğu makinede doğrudan çalıştıracaksan; küçük, elle seçilmiş bir listeye veya sürümlü/immutable bir dağıtıma ihtiyacın varsa.
