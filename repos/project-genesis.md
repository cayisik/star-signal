# project-genesis — GPT-ADA yaratıcısı etrafında kurulu, üç evrende DNA'lı organizmaların evrimini 3B gözlemevinde izleten yapay yaşam araştırma platformu

**Repo:** https://github.com/startvoyager/project-genesis · **Dil:** JavaScript · **Lisans:** yok

## Ne işe yarar?
Project Genesis, tek bir yaratıcı zekâ (GPT-ADA) fikri üzerine kurulu yapay yaşam (artificial life) platformudur: yaratıcı katman evrenin fizik yasalarını ve başlangıç koşullarını önerir, ADA Universe Engine bu yasaları tekrar üretilebilir simülasyonlara çevirir. Eden, Abyss ve Exogenesis olmak üzere üç evrende, kalıtsal DNA taşıyan organizmalar enerji tüketir, avlanır, sürüleşir, ürer, mutasyona uğrar ve ölür; sonuçlar ve gövdeler morfogenez ve 3B görselleştirme hattıyla gözlemeve (Observatory) dönüşür. Arşivlenmiş sayısal çalışmalar ve canlı tarayıcı görünümleri, önceden yazılmış bir senaryo olmadan evrimin kendiliğinden ortaya çıktığını göstermeyi amaçlar.

## Kullanım alanları
- Yapay yaşam/evrim sorularını denemek: avcılık nerede ortaya çıkar, avlanan hayvan sürüleşir mi kaçar mı, yasa mı tesadüf mü tarihi daha çok değiştirir
- 3B evrenleri tarayıcıda gezmek: Observatory'de zaman hızlandırma/geri sarma, hayvan seçip genomunu okuma, canlı evrim izleme sayfası
- Sinematik ve baskıya hazır çıktılar: evren filmleri, organizma GLB/STL modelleri, Blender sahne dosyaları (`.blend`)
- Yaratıcı döngüsüyle evren tasarlatmak: 23 yasa ve yaşam endeksi geri bildirimiyle tur tur evren önerisi, tek cümlelik yanlışlanabilir tahmin takibi
- Sinirsel beyinlerin evrimini izlemek: 80 ağırlıklı sinir ağları (Minds) ve sinyal deneyi (Voices) ile korku/sinyal davranışının kökeni
- Tekrar üretilebilir kanıtı incelemek: 32 evren, dondurulmuş kurallar ve taze tohumlarla koşulan arşiv çalışmalarının JSON kanıtları

## Avantajlar
- Dürüst deney tasarımı: kurallar arşiv çalışmalarından önce dondurulmuş, soru başına taze tohumlar kullanılmış, her sonuç beş soruluk tabloda kanıt dosyasına bağlanmış
- Ölçülebilir "yaşam endeksi": hayatta kalma, besin ağı, soylar, çeşitlilik ve sürüleşmeden 0–100 tek sayı; tutulan tohumlarda 55'ten 92'ye iyileşme raporlanmış
- Cevaplar saklanmıyor: sürüleşme olmadı, sesli sinyal evrimleşmedi gibi negatif sonuçlar da aynı açıklıkla yazılmış, "el kablolu" karşılaştırmalarıyla kontrol edilmiş
- Tarayıcıda canlı: kurulum beklemeden Observatory ve Minds sayfaları aynı kodu çalıştırıp bedenleri makinenizde genomdan büyütüyor
- Tekrar üretilebilirlik iddiası güçlü: motor doğrulama testleri, dondurulmuş başlangıç yasalarıyla birebir eski çizimi yeniden üretebildiğini gösteriyor
- 289 yıldız ve 26 fork ile ilk üç günde yüksek ilgi; CI rozetleriyle motor doğrulaması görünür

## Dezavantajlar
- Lisans yok: repoda LICENSE dosyası bulunmuyor — kodu kopyalamak, gömmek ya da yeniden dağıtmak için yasal dayanağın yok, bu kullanım için belirleyici bir engel
- Çok yeni ve tek kişilik: 24 Aralık'ta açıldı, katkıcı sayısı 1; 27 Aralık'ta da push var ama tempo ve bakım tamamen tek kişiye bağlı, hiç sürüm etiketi yok
- GPT-ADA çalıştırma zamanı repoda değil: yaratıcı döngüsü için kimlik doğrulamalı Responses-uyumlu uç nokta, model kimliği ve API anahtarı gerekir; bu erişim olmadan "yaratıcı" bölümünü birebir tekrarlayamazsınız
- Gösteriş riski: README ihtişamlı, sinematik anlatı ağır; bilimsel iddiaların bir kısmı "model ağırlıklı" sonuçlara ayrılmış ve bağımsız hakem incelemesi yok
- Bağımlılık ve ölçek: Blender hattı, GLB/STL üretimleri ve uzun sinematik kayıtlar ağır varlıklar; 5.000+ nesil gibi sayılar tohum ve kural dondurmasına duyarlı
- "Yaratıcı" ayrımı bulanık: GPT-ADA yasaları önerir ama motor yürütür; üç evrenin görsel zenginliği bu ayrımı bulanıklaştırabilir, okuyucunun tabloyu bilimsel iddia ile sunumu ayırması gerekir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **289** · Fork: **26** · Açık issue: **0** · Son commit: [2026-12-27](https://github.com/startvoyager/project-genesis/commit/3340e3dd509ee512b812aabed7f90a8f01149f7c) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/startvoyager/project-genesis)
- Değerlendirme (2026-12-27): **aktif ama çok genç ve tek kişilik** — 24 Aralık'ta açıldı, 27 Aralık’ta de commit var; lisanssızlık ve tek katkıcı, üç günlük temposuna rağmen kalıcılığı belirsiz kılıyor.

## Best practices
- **Senaryo:** Observatory'de kendi evrenini kurcalamak istiyorsun → **Nasıl kullanılır:** Hazır 6.000 tick'lik evrenden başla, zaman hızlandırmayı kullan ve bir hayvan seçip genomunu oku; filmin senaryo olmadığını, aynı kodun sizin makinenizde de çalıştığını hatırla
- **Senaryo:** Beş sorudan birini sınamak istiyorsun → **Nasıl kullanılır:** Önce `docs/WORLD_EXPERIMENTS.md` yöntemini ve ilgili `evidence/simulation3d/*.json` kanıtını oku, sonra aynı dondurulmuş kurallarla taze tohumla tekrar koş
- **Senaryo:** GPT-ADA döngüsünü çalıştırmak istiyorsun → **Nasıl kullanılır:** Önce `node ada/create.mjs --packet` ile modelin tam olarak ne göreceğini gör, sonra uç nokta/model/anahtar ortam değişkenlerini ver; model çıktısının asla çalıştırılmadığını, veri sayıldığını doğrula
- **Senaryo:** Organizmaları 3B olarak kullanmak istiyorsun → **Nasıl kullanılır:** `assets/models` altındaki GLB/STL dosyalarını al, bedenin 24 genin (19 gövde + 5 yön) ürünü olduğunu ve evrimleşmiş bedenlerin arşiv soyundan aynı hatta büyütüldüğünü not et
- **Senaryo:** Negatif sonucu ciddiye almak istiyorsun → **Nasıl kullanılır:** Sinyal (Voices) ve sürüleşme sonuçlarını "araç görebilirdi, görmedi" diye oku; el kablolu 0,5'lik kontrolleri ve grup seçilimi ihtiyacını ayrıca not et

## Alternatifler
- **NetLogo** — olgun, dokümante, yıllardır kullanılan ajan tabanlı modelleme ortamı istiyorsan; karşılığında canlı film/görselleştirme şöleni yok
- **Mesa (Python)** — kodla kendi evrim/ajan modelini kurmak ve test etmek istiyorsan; 3B морфogenez hattı yok
- **Avida/Tierra geleneği** — dijital evrimin klasik platformlarını ve hakemli literatürünü istiyorsan; sinematik evren sunumu bekleme
- **GAMA Platform** — çok ajanlı coğrafi/sosyal simülasyonlar ve görselleştirme istiyorsan; GPT-ADA yaratıcı katmanı yok

## Karar özeti
- ✅ **Kullan:** Tarayıcıda canlı evrim izlemek, beş sorunun kanıtına ve dondurulmuş kural deneylerine bakmak ve yaratıcı-döngüsü fikrini incelemek istiyorsan.
- ❌ **Kullanma:** Lisanssız repodan kod gömmek ya da yeniden dağıtmak istiyorsan; bağımsız hakemli bilimsel kanıt arıyorsan; ya da tek kişilik üç günlük bakım riskini kurumsal işinde taşıyacaksan.
