# thinkrail — JetBrains'in incubator statüsündeki ajan-öncelikli IDE'si: `pi` ajanı, living specs ve izole çalışma alanları

**Repo:** https://github.com/JetBrains/thinkrail · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
JetBrains'in incubator projesi olarak yayınladığı, ajan-öncelikli bir IDE. Temelinde `pi` kodlama ajanı (`@earendil-works/pi-coding-agent`) var; ThinkRail bunun etrafına zengin bir arayüz kuruyor, işi ayrı çalışma alanlarında izole ediyor ve ajana "living specs" ile kalıcı proje bilgisi veriyor. Yol haritasında, kullanıcının çalışma biçimine göre ajanın kendi araçlarını üretebildiği extension desteği bulunuyor.

**Kurulum notu.** [package.json](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/package.json) içinde tanımlanan çalışma koşullarına bakın. Paketin tanımladığı betikler arasında `build`, `dev`, `dev:server` ve `dev:web` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/JetBrains/thinkrail/tree/b4e666aede90871c673cd7bc0fd9453296a72ee0) GitHub tarafından listelenen 3620 dosyanın 22 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `apps/` (1453), `packages/` (1223) ve `e2e/` (329). `apps/` altında en sık görülen uzantıların dağılımı 836 `.ts`, 398 `.tsx` ve 76 `.png`. Test adlandırmasına uyan 1191 kaynak dosyası arasında [e2e/host.spec.ts](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/e2e/host.spec.ts) ve [e2e/chats.spec.ts](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/e2e/chats.spec.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 10 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/.github/workflows/ci.yml) ve [.github/workflows/site.yml](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/.github/workflows/site.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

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
- **Veri tarihi 2026-12-22:** Yıldız: **8.634** · Fork: **568** · Açık issue/PR: **239** · Son commit: **2026-12-21** · Son sürüm: **v0.5.0** (2026-11-27) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21, son sürüm v0.5.0 2026-11-27; 239 açık issue/PR ile issue birikimi yüksek.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/JetBrains/thinkrail/commits/b4e666aede90871c673cd7bc0fd9453296a72ee0/) 2026-12-11 ile 2026-12-29 arasındaki 12 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-29 · b4e666a](https://github.com/JetBrains/thinkrail/commit/b4e666aede90871c673cd7bc0fd9453296a72ee0) — 1 dosyada 1 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-12-29 · 1453c31](https://github.com/JetBrains/thinkrail/commit/1453c316af976d8c2668cd32f85e8e3e7cd68f89) — 25 dosyada 286 satır eklenmiş, 142 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `bun-compatibility.md` ve `.agents/skills/upgrading-core-dependencies/playbooks/bun.md`.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Mevcut IDE'ni bırakmadan paralel kur; tek bir yan projede 1–2 hafta kullan, ajan iş akışını karşılaştır.
- **Senaryo:** Ekip kararı → **Nasıl kullanılır:** Incubator statüsünü ve issue kuyruğunu yazılı olarak not et; kritik projelerde birincil araç yapma.
- **Senaryo:** Living specs → **Nasıl kullanılır:** Spec'leri repo içinde versiyonla, ajanın ürettiği spec değişikliklerini PR gibi gözden geçir.
- **Senaryo:** İzole çalışma alanları → **Nasıl kullanılır:** Her ajan görevini ayrı çalışma alanında başlat, birleştirmeyi bilinçli yap; otomatik merge'e güvenme.
- **Senaryo:** Sürüm takibi → **Nasıl kullanılır:** Sabit sürüm kullan, changelog'u izle; 0.x'te geriye dönük uyumluluk bekleme.

**Uygulama örneği.** Bir gereksinimin yalnız sınır değerini değiştirin. Yaşayan belirtimdeki örneğin, üretilen testin ve uygulamanın üçünde de yeni değeri arayın. İki çalışma alanı aynı belgeyi farklı yorumladıysa birleştirme öncesi hangi sürümün geçerli olduğunu netleştirin.

İlgili kaynak — [architecture.md](https://github.com/JetBrains/thinkrail/blob/b4e666aede90871c673cd7bc0fd9453296a72ee0/architecture.md).

## Alternatifler
- **Cursor / Windsurf** — olgun ajan-IDE deneyimi; ticari, JetBrains değil.
- **VS Code + Copilot / Continue** — mevcut alışkanlıkları koruyarak ajan eklemek.
- **Zed** — performans odaklı editör, ajan desteği büyüyor.
- **Claude Code / Codex CLI** — terminal tabanlı ajan; IDE katmanı yok, daha hafif.
- **JetBrains AI Assistant / Junie** — aynı IDE içinde resmî ajan eklentisi; ThinkRail'e geçiş gerektirmez.

## Karar özeti
- ✅ **Kullan:** Ajan-öncelikli IDE deneyimini erken denemek, JetBrains ekosisteminde kalmak ve living specs yaklaşımını görmek istiyorsan; yan projede deneme yapacaksan.
- ❌ **Kullanma:** Kritik üretim iş akışının merkezine koyacaksan; olgunluk/SLA ve düşük issue sayısı arıyorsan; incubator projelerinin durdurulma riskini alamıyorsan.
