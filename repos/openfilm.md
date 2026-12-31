# openfilm — kodlama ajanını video ajanına çeviren, filmi HTML sayfaları ve düzenlenebilir film.html olarak yazan açık kaynak araç

**Repo:** https://github.com/openfilm/openfilm · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
OpenFilm, Claude Code, Codex, Cursor gibi herhangi bir kodlama ajanını video yapabilen bir ajana dönüştürür. Bir film aslında bir klasördür: `film.html` klipleri zaman çizelgesine dizer, her çekim ise tek bir `frame(t)` fonksiyonuyla o anki kareyi çizen bir web sayfasıdır (CSS, SVG, canvas, WebGL, three.js, video). Ajan bu dosyaları yazarken sen Studio adlı yerel tarayıcı editöründe izler, elle düzeltirsin; elle yaptığın değişiklikler klip `overrides` alanına yazılır ve ajan sayfayı yeniden yazsa bile korunur. Kurulum: `npx skills add openfilm/openfilm` (Node 22.2+ ve ffmpeg) ya da macOS/Windows/Linux masaüstü uygulaması.

## Kullanım alanları
- Claude Code/Codex ile 20 saniyelik ürün tanıtım videosu, başlık animasyonu, sosyal medya klibi üretmek
- Veri görselleştirme ve hareketli grafik (motion graphics) ağırlıklı açıklayıcı videolar
- Şarkı sözü videoları, kurs/ekran kaydı videoları, kendi çektiğin görüntüleri altyazı/müzik/B-roll ile kurgulamak
- Ajanın yaptığı taslağı elle düzeltmek: başlık, renk, font, zamanlama, kırpma, ses, altyazı, renk düzeltme (Color editörü, `.cube` LUT)
- Çıktıyı Final Cut Pro, Premiere Pro, DaVinci Resolve veya CapCut/剪映 zaman çizelgesi olarak dışa aktarıp profesyonel editörde bitirmek; 4K MP4, GIF, altyazı, ses kanalı (stem) veya şeffaf video almak
- Filmi git ile sürümlemek: tüm proje okunabilir metin dosyalarıdır

## Avantajlar
- Çerçeve öğrenmeye gerek yok: Remotion/HyperFrames gibi React/JS kütüphanesi yok; ajanın zaten bildiği düz web sayfası yazar
- Gerçek, elle kullanılabilir editör: Studio'da ekrandaki her öğeye tıklayıp değiştirme, zaman çizelgesinde kırpma/bölme/sıralama, ses/hız/altyazı; insan düzeltmeleri ajanın sonraki geçişinde korunur
- Determinizm odaklı: aynı `t` her zaman aynı kareyi çizmeli kuralı ve `look`/check komutu kareleri iki kez karışık sırada çizip farklılaşan kareleri, bozuk sayfaları, eksik font/sesi ve taşan metni raporlar
- MIT lisansı, hesap gerekmez, üretim/düzenleme/render tamamen yerel; zengin dışa aktarma (MP4 4K, şeffaf video, GIF, altyazı, FCP/Premiere/Resolve zaman çizelgesi, PPTX/PDF)
- Ajan seçiminde özgür: Claude Code, Codex, Cursor, Copilot, OpenCode, Windsurf vb.; masaüstü uygulaması kendi içinde ajan ve ffmpeg/browser da getirir
- Hızlı, şeffaf geliştirme: Ekim 2026'da açıldı, iki ayda 11K yıldız, son sürüm Aralık 2026'da

## Dezavantajlar
- Çok genç (Ekim 2026'da açıldı, v0.x): format ve davranış değişebilir; istemci işlerinde sürümü sabitlemek gerekir
- Video modeli değil: fotogerçekçi görüntü, ses, müzik, görsel üretimi ElevenLabs/fal/OpenAI/Google gibi ayrı servislerin API anahtarlarına ve ek maliyete bağlı; tarayıcının çizemediği şey (örn. dış araçtan 3D simülasyon) video olarak içeri alınmalı
- Yüksek donanım/yazılım eşiği: Node 22.2+, ffmpeg, ilk çalıştırmada ~100 MB Chromium indirme; Studio önizlemesi yalnızca Chromium tabanlı tarayıcılarda birebir
- Determinizm kısıtı: `frame(t)` içinde rastgelelik veya gerçek zamana dayalı kod render'ı kaydırır; `look` yakalar ama garanti etmez
- Bilinen ajan sorunları: GitHub #440'ta tek bir film turunun 85 dakika sürdüğü, oturumun 48,6 MB base64 görselle şiştiği, bağlam kırpılmasının ajana görünmediği ve 40 dakika ilerleme sinyali gelmediği raporlandı; #690'da ise Çince kullanıcı, ajanın efekt/ritim/geçiş ve "şurayı düzelt" komutlarında zayıf kaldığını, sürekli düzeltmenin CapCut kadar yorucu olabildiğini yazdı
- Arayüz düzeni sınırı: `<section>` katmanları üst üste binemez, HDR SDR gösterilir; log videoda yanlış LUT girişi renkleri kaydırır, arka plan ayırma (cutout) canlı oynatmadan yavaş
- Topluluk doğrulaması sınırlı: HN gönderisi (1 puan, 0 yorum) ve birkaç inceleme dışında bağımsız kullanıcı raporu az; yıldız sayısı gerçek dünya güvenilirliğini kanıtlamıyor
- 34 açık issue ve yüksek değişim hızı; ücretli OpenFilm hesabı/kredi modelinin fiyatları açıkça yayınlanmıyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **11.059** · Fork: **1.146** · Açık issue/PR: **12** · Son commit: **2026-12-21** · Son sürüm: **v0.5.8** (2026-12-18) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-21, son sürüm 2026-12-18 (v0.5.8, 2026-12-18); neredeyse günlük commit ve sık sürüm temposu sürüyor.

## Best practices
- **Senaryo:** Claude Code/Codex ile ilk tanıtım videosu → **Nasıl kullanılır:** Önce `npx skills add openfilm/openfilm` kur, boş bir klasörde "Make a 20-second launch video for my CLI, with music" gibi net bir brief ver. Çıktıyı `npx openfilm open` ile Studio'da aç, `look`/check ile kareleri doğrula; 6-20 saniyelik tek parçayla başla.
- **Senaryo:** Ajan render'ı kendi başına bitirmiyor / uzun sürüyor → **Nasıl kullanılır:** Brief'e bitirme kriteri yaz ("MP4 dışa aktarılınca dur, ekstra inceleme yapma"), iterasyon sayısını sınırla; büyük projeyi sahne sahne parçalara böl. Uzun turlarda ilerleme raporu isteyip maliyeti takip et.
- **Senaryo:** Elle düzelttiğin bir başlık/klip ajan yeniden yazınca kaybolmasın → **Nasıl kullanılır:** Düzeltmeleri Studio'da yap (kod içine değil, `overrides`'a yazılır) ve proje klasörünü git'te tut; her ajan turundan önce commit al ki geri dönebilesin.
- **Senaryo:** Gerçek çekim + animasyon karışık video → **Nasıl kullanılır:** Çekimleri `assets/` klasörüne koy, görüntüyü tarayıcının çizmediği kısımlar için ayrı video üretim servisi (fal/Google vb.) bağla; renk için `.cube` LUT ver, HDR/log kaynakta doğru giriş transformunu seç.
- **Senaryo:** Profesyonel editörde son rötuş → **Nasıl kullanılır:** Render yerine zaman çizelgesini FCP/Premiere/Resolve/CapCut projesi olarak dışa aktar; 4K render'ı yerel donanımda yap, üretim servislerinin anahtarlarını Studio → Providers'tan yalnızca gerekli olanlar için ekle.

## Alternatifler

- **[cinecode](https://star-signal.winternai.workers.dev/repos/cinecode/)** — Bir filmi sahne sahne kodlamak ve her karenin nasıl çizildiğini ajanla birlikte değiştirmek isteyenler için uygun.
- **[cinetic](https://star-signal.winternai.workers.dev/repos/cinetic/)** — Kısa bir proje tarifinden yola çıkarak filmle birlikte sonradan değiştirebileceğiniz kaynak kodu da üretir.
- **[motionmaxxing](https://star-signal.winternai.workers.dev/repos/motionmaxxing/)** — Bir kodlama ajanıyla hareketli grafik hazırlarken sahne düzeni ve animasyon zamanlaması konusunda tasarım rehberliği arıyorsanız.
- **[hyperframes](https://star-signal.winternai.workers.dev/repos/hyperframes/)** — HTML/CSS ile yazılan sayfaları deterministik MP4 videoya çeviren açık kaynak, ajan-öncelikli video render framework'ü.
- **[video-shotcraft](https://star-signal.winternai.workers.dev/repos/video-shotcraft/)** — Claude Code ve Codex için, gerçek ekran görüntülerinden Remotion ile düzenlenebilir ürün tanıtım filmi yapan ajan becerisi.

## Karar özeti
- ✅ **Kullan:** Zaten bir kodlama ajanı (Claude Code, Codex vb.) kullanıyorsan ve tanıtım videosu, hareketli grafik, veri videosu veya altyazılı sosyal klip üretip ajanın yaptığını elle düzeltmek istiyorsan; MIT lisansı, yerel çalışma ve profesyonel editöre zaman çizelgesi aktarımı önemsiyorsan; v0.x kırılmalarını göze alabilecek teknik bir kullanıcıysan.
- ❌ **Kullanma:** Terminal/kodlama ajanı kullanmak istemiyorsan; tek cümleyle fotogerçekçi video bekliyorsan; kararlı API/format ve düşük bakım riski şartsa; kısıtlı bağlam pencereli ucuz bir modelle uzun ajan turlarının maliyetini/gecikmesini göze alamıyorsan; harici ses/görsel servisleri için bütçe ve API anahtarı yoksa.
