# thinkrail — JetBrains'in incubator statüsündeki ajan-öncelikli IDE'si: `pi` ajanı, living specs ve izole çalışma alanları

**Repo:** https://github.com/JetBrains/thinkrail · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
JetBrains'in incubator projesi olarak yayınladığı, ajan-öncelikli bir IDE. Temelinde `pi` kodlama ajanı (`@earendil-works/pi-coding-agent`) var; ThinkRail bunun etrafına zengin bir arayüz kuruyor, işi ayrı çalışma alanlarında izole ediyor ve ajana "living specs" ile kalıcı proje bilgisi veriyor. Yol haritasında, kullanıcının çalışma biçimine göre ajanın kendi araçlarını üretebildiği extension desteği bulunuyor.

## Kullanım alanları
- Ajanla kod yazarken tam IDE deneyimi isteyenler için (tamamlayıcı, gezinme, çalışma alanı yönetimi).
- Ajan işlerini izole çalışma alanlarında paralel yürütmek.
- "Living specs" ile proje bilgisini ajan oturumları arasında kalıcı kılmak.
- Ajan davranışını yeniden kullanılabilir skill'lerle standartlaştırmak.
- JetBrains ekosisteminde kalarak ajan tabanlı geliştirme denemek.
- Ekipte ajan iş akışlarını ortak bir IDE yüzeyinde toplamak.

## Avantajlar
- **JetBrains desteği:** kurumsal bir satıcının mühendislik kalitesi ve uzun vadeli niyeti; `incubator` rozeti şeffaf.
- **Gerçek IDE:** ajan paneli + editör + gezinme; salt terminal ajanına göre daha bütünlüklü deneyim.
- **İzole çalışma alanları:** paralel ajan işlerinin birbirini bozmasını engelleme yaklaşımı doğru tasarım.
- **Living specs fikri:** ajanın projeyi "öğrenmesi" için kalıcı, okunabilir bir artefakt; CLAUDE.md'den daha yapılandırılmış.
- **Aktif sürüm:** 100+ release, son sürüm v0.3.1 (1 Kasım 2026); haftalık tempoda gelişiyor.
- Apache-2.0 lisans, TypeScript ile okunabilir kod tabanı.

## Dezavantajlar
- **Issue yükü yıldıza göre çok yüksek:** 7.017 yıldıza karşı **326 açık issue** — erken aşama ürünlerde tipik, ama destek kapasitesinin zorlandığını gösteriyor.
- **Sürüm 0.3.x:** API ve arayüz değişebilir; günlük iş akışının merkezine koymak riskli.
- **Incubator statüsü:** JetBrains incubator projeleri zaman zaman durdurulur veya başka ürüne evrilir; uzun vadeli garanti yok.
- **`pi` ajanına bağımlı:** ajan tarafındaki yetenekler ve hatalar büyük ölçüde upstream projeye bağlı.
- **Extension desteği henüz yok:** yol haritasında; bugün özelleştirme skill/spec düzeyinde sınırlı.
- **IDE geçiş maliyeti:** VS Code/JetBrains alışkanlıklarını ve eklenti setini bırakmak gerekir.
- **Teknik önizleme:** üretim ekibi için değil, deneme/araştırma için uygun.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **8.532** · Fork: **549** · Açık issue/PR: **241** · Son push: 2026-12-02 · Son sürüm: **v0.5.0** (2026-11-27)
- Son commit: **1 Kasım 2026** (`344aafc`) · Yıldız: **7.017** · Fork: 402 · Açık issue: **326** · Son sürüm: **v0.3.1 (1 Kasım 2026)**, 100+ release
- Oluşturulma: 8 Temmuz 2026 · 2.295 dosya · ~72 MB · TypeScript
- Değerlendirme: **aktif ama erken** — hızlı geliştirme, yüksek issue birikimi, incubator riski

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Mevcut IDE'ni bırakmadan paralel kur; tek bir yan projede 1–2 hafta kullan, ajan iş akışını karşılaştır.
- **Senaryo:** Ekip kararı → **Nasıl kullanılır:** Incubator statüsünü ve issue kuyruğunu yazılı olarak not et; kritik projelerde birincil araç yapma.
- **Senaryo:** Living specs → **Nasıl kullanılır:** Spec'leri repo içinde versiyonla, ajanın ürettiği spec değişikliklerini PR gibi gözden geçir.
- **Senaryo:** İzole çalışma alanları → **Nasıl kullanılır:** Her ajan görevini ayrı çalışma alanında başlat, birleştirmeyi bilinçli yap; otomatik merge'e güvenme.
- **Senaryo:** Sürüm takibi → **Nasıl kullanılır:** Sabit sürüm kullan, changelog'u izle; 0.x'te geriye dönük uyumluluk bekleme.

## Alternatifler
- **Cursor / Windsurf** — olgun ajan-IDE deneyimi; ticari, JetBrains değil.
- **VS Code + Copilot / Continue** — mevcut alışkanlıkları koruyarak ajan eklemek.
- **Zed** — performans odaklı editör, ajan desteği büyüyor.
- **Claude Code / Codex CLI** — terminal tabanlı ajan; IDE katmanı yok, daha hafif.
- **JetBrains AI Assistant / Junie** — aynı IDE içinde resmî ajan eklentisi; ThinkRail'e geçiş gerektirmez.

## Karar özeti
- ✅ **Kullan:** Ajan-öncelikli IDE deneyimini erken denemek, JetBrains ekosisteminde kalmak ve living specs yaklaşımını görmek istiyorsan; yan projede deneme yapacaksan.
- ❌ **Kullanma:** Kritik üretim iş akışının merkezine koyacaksan; olgunluk/SLA ve düşük issue sayısı arıyorsan; incubator projelerinin durdurulma riskini alamıyorsan.
