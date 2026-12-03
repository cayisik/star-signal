# marketingskills — ajana pazarlama uzmanı gibi çalışmayı öğreten 53 becerilik açık kaynak kütüphane

**Repo:** https://github.com/coreyhaines31/marketingskills · **Dil:** Markdown (beceriler) + JavaScript (CLI'lar) · **Lisans:** MIT

## Ne işe yarar?
Claude Code, Codex, Cursor gibi ajanlara pazarlama işini yaptıran bir beceri (skill) paketi. 53 ayrı beceri var: dönüşüm oranı iyileştirme (CRO), reklam metni, SEO ve "AI aramalarında alıntılanma" (AIO/GEO), e-posta, SMS, fiyatlandırma, churn, etkinlik, iş ortaklığı pazarlaması, satış destek malzemeleri, revops. Beceriler birbirine bağlı: hepsi önce `.agents/product-marketing.md` dosyasını okuyup ürün/konumlandırma bağlamını alıyor, sonra kendi işini yapıyor. Paketin asıl farkı, 111 araç entegrasyon rehberi ve 68 Node CLI ile gerçek hesaplardan (GA4, Search Console, Semrush, Ahrefs, HubSpot, Google/Meta Ads) veri okuyabilmesi.

## Kullanım alanları
- Landing/pricing sayfası "neden dönmüyor?" sorusuna madde madde teşhis ve öncelikli değişiklik listesi çıkarmak.
- Ürün lansmanı, fiyatlandırma, e-posta dizisi, soğuk erişim (cold email), referral programı tasarlamak.
- SEO denetimi + içerik planı + karşılaştırma sayfaları ("X vs Y") üretmek; AI aramaları için alıntılanma stratejisi kurmak.
- Reklam kreatifi, başlık ve hook varyantları yazdırıp ölü olanı ayıklamak.
- GA4/Meta/Google Ads gibi hesaplardan salt-okunur veri çekip rapor/teşhis üretmek (araç başına kurulum rehberi var).
- Kendi projesi için pazarlama planı/GTM planı ve haftalık tekrarlayan "pazarlama döngüsü" kurmak (marketing-loops, marketing-plan).

## Avantajlar
- **Kapsam gerçekten tam yığın:** 53 beceri, 287 referans dosyası; stratejiden (fiyatlandırma, konumlandırma) taktiğe (popup, SMS, ad creative) kadar aynı pakette.
- **Paylaşılan bağlam, tutarlı çıktı:** Tüm beceriler tek bir ürün pazarlama belgesini okuyor; her seferinde ürünü yeniden anlatmak gerekmiyor.
- **Ölçüm kültürü ciddi:** `validate-skills.sh` Agent Skills spec'ine karşı denetim yapıyor, 152 regresyon testi + tetikleme eval setleri var, 5 CI iş akışı sürüm/kuralları kontrol ediyor. Becerilerde 500 satır sınırı, detay `references/` altına taşınmış.
- **Gerçek hesaplara bağlanıyor:** Sadece tavsiye değil; rehberli kurulum akışı (`tools/SETUP.md`), `.env.marketing` ile yerel kimlik saklama, önce salt-okunur okuma kuralı.
- **Kurulum yolu bol:** `npx skills`, Claude plugin marketplace, Codex plugin, git submodule, indirilebilir ZIP.
- **Bakım hızlı ve disiplinli:** Neredeyse günlük commit, haftalık sürüm, değişiklik notlarında "şu beceri şu sürüme çıktı" düzeyinde kayıt (`VERSIONS.md`).

## Dezavantajlar
- **Bağlam maliyeti yüksek:** Ortalama `SKILL.md` 15,4 KB (~400 satır), üstüne 287 referans dosyası (ortalama 8,7 KB). Beceri tetiklendiğinde ciddi token harcar; hepsini kurmak listede yer kaplar.
- **Liste kesme riski:** Claude Code beceri listesini ~30.000 karakterde kesiyor; paket 2.14.3 öncesi 53 becerinin 26'sını "yalnız adı" olarak gösteriyordu. Bu makinede zaten 24 beceri kurulu — 53'ünü birden eklemek tetiklemeyi bozabilir.
- **Tamamı İngilizce:** Gövde, örnek, şablon ve çıktı kalıpları İngilizce. Türkçe metin üretmek modelin işi; Türkçe pazarlama dili ve yerel mevzuat (ticari ileti onayı, İYS, KVKK) pakette yok — e-posta/SMS tavsiyeleri ABD varsayımlarıyla yazılmış, TR'de ayrıca kontrol gerekir.
- **Ticari teşvik var:** 5 "doğrulanmış partner" (Converly, Ploy, AIsa, Omnia, Livestorm) ücret ödeyip listeleniyor; README'de yazarın ajansı, eğitimi ve kendi ürünü de tanıtılıyor. `PARTNERS.md` "öneriyi değiştirmez" diyor ama nötrlük iddiası denetlenebilir değil, izlemek gerekir.
- **Kalite iddiaları üreticinin kendi ölçümü:** Tetikleme eval'ları Sonnet ile, tek koşu; README'nin kendi notu koşular arası ±%4–7 sapma olduğunu söylüyor (kalabalık ortamda %89,6). Yani "doğru beceri doğru anda açılır" bir garanti değil.
- **Tek yöneticiye bağlı:** 64 katkıcı ve 113 sürüm var ama yön tek kişide; 53 beceriyi aynı hızda güncel tutmak büyük iş, sürüm numaraları hızla artıyor.
- **"Geniş paket mi, dar beceri mi" tartışması açık:** Topluluk incelemesi (r/skillfully) kapsamı övüyor, eval'ların bağımsız koşulmadığını ve paketin tek işe odaklanmış becerilere göre daha "her şeyi yapan ama ortalama" olma riskini eleştiriyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **64.089** · Fork: **9.428** · Açık issue/PR: **103** · Son push: 2026-12-03 · Son sürüm: **v2.14.30** (2026-12-01)
- Son commit: **18 Kasım 2026** · Yıldız: **61.400** · Açık issue/PR: **105** · Son sürüm: **v2.14.13** (18 Kasım 2026)
- 15 Ocak 2026'da açıldı · 8.948 fork · 64 katkıcı · 113 sürüm · 840 dosya, 6,7 MB · 152 test
- Değerlendirme: **aktif** — neredeyse günlük commit, haftalık sürüm, CI'da spec denetimi; 11 ayda bu hacme ulaşmış olması bakım disiplinini gösteriyor

## Best practices
- **Senaryo:** Bu makinede DSH ile kullanmak → **Nasıl kullanılır:** Hepsini kurma. `npx skills add coreyhaines31/marketingskills --skill cro copywriting seo-audit ai-seo` ile seç, ya da repodan ilgili `skills/<ad>/` klasörünü `~/.agents/skills/` altına kopyala. Mevcut 24 becerinin üstüne 53 tanesi eklenirse beceri listesi kesilir ve tetikleme düşer.
- **Senaryo:** Yeni bir projede ilk kullanım → **Nasıl kullanılır:** Önce `product-marketing` becerisini çalıştırıp `.agents/product-marketing.md` dosyasını üret; sonra diğer beceriler bu dosyayı okuyacak. İlk sürümü ajanın kod tabanından taslak çıkarmasına izin ver, sonra düzelt.
- **Senaryo:** Gerçek reklam/analitik verisi okumak → **Nasıl kullanılır:** `tools/SETUP.md` akışını izle: tek araç seç, `.env.marketing` dosyasını `umask 077` ile oluştur, önce salt-okunur bir rapor iste. Token'ı sohbete yapıştırma; CLI'lar token'ı yenilemez, erişim token'ı süresi dolunca elle yenile.
- **Senaryo:** Türkçe pazarlama çıktısı → **Nasıl kullanılır:** Beceriyi açtıktan sonra çıktı dilini ve pazarı açıkça söyle ("Türkçe, TR pazarı, KOBİ"); örnekleri ve şablonları Türkçeleştirmesini iste. E-posta/SMS için izin ve İYS kontrolünü ayrı adım olarak ekle, paketin kendi mevzuat varsayımına güvenme.
- **Senaryo:** Sürüm takibi → **Nasıl kullanılır:** Kurulu becerinin `SKILL.md` frontmatter'ındaki `metadata.version` ile repodaki `VERSIONS.md` satırını karşılaştır; plugin kurulumunda `codex plugin marketplace upgrade` / `/plugin` menüsünden güncelle. Güncellemeden sonra tetikleme davranışı değişebilir; kritik bir iş akışında sürümü sabitle.

## Alternatifler
- **claude-seo** ([yerel analiz](claude-seo.md)) — yalnız teknik SEO/GEO denetimi; 26 alt beceri ve 19 ajan, pazarlama genişliği yok ama SEO derinliği daha fazla.
- **content-skills** ([yerel analiz](content-skills.md)) — içerik ve kısa video üretimi; strateji, ölçüm ve reklam tarafı yok.
- **agent-skills** ([yerel analiz](agent-skills.md)) — genel beceri kataloğu; pazarlama özelinde derinlik beklemeyin.
- **Kendi dar becerin** — tek bir iş akışın varsa (sadece landing page CRO gibi) 15 KB'lık beceri yerine 1–2 sayfalık kendi kontrol listen daha ucuz ve daha isabetli.
- **Sadece prompt + framework** — bütçe/bağlam yoksa, CRO ve kopya çerçevelerini tek bir sistem promptuna kopyalamak paketin %80'ini verir; araç bağlantısı ve çok becerili yönlendirme olmaz.

## Karar özeti
- ✅ **Kullan:** Pazarlama işini ajanla yürütüyorsan ve kapsamlı, test edilmiş, gerçek hesaplara bağlanabilen bir çerçeve istiyorsan; İngilizce içerikle çalışıyorsan; beceri paketlerini seçerek kurmayı biliyorsan.
- ❌ **Kullanma:** 53 becerinin tamamını tek seferde kurup bağlamı şişirmeyi planlıyorsan; Türkçe ve TR mevzuatına hazır uyum bekliyorsan; üreticinin kendi eval skorlarını garanti sayacaksan; ücretli partner listesinden tamamen bağımsız, nötr bir öneri listesi arıyorsan.

> İnceleme temeli: GitHub API (meta, sürümler, commit'ler, issue/PR, katkıcı), depo ağacı ölçümleri (840 dosya, 53 SKILL.md, 287 referans, 152 test, 111 entegrasyon rehberi), README/CONTRIBUTING/VERSIONS/SETUP/REGISTRY ve `evals/triggers/README.md` dosyaları, bir topluluk incelemesi (Reddit r/skillfully). Beceriler kurulup çalıştırılmadı; tetikleme oranları ve çıktı kalitesi üreticinin kendi ölçümleridir, bağımsız doğrulanmadı.
