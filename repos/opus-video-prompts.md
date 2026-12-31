# opus-video-prompts — Claude Opus 5.5'in kodla video üretmesi için kopyala-yapıştır prompt ve vaka arşivi

**Repo:** https://github.com/joeseesun/opus-video-prompts · **Dil:** Yok (sadece Markdown + JSON) · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Opus 5.5'in video dosyası üretmediğini, bunun yerine HTML Canvas, p5.js, Three.js, Remotion, Manim gibi araçlarla her kareyi kodladığını anlatır. Repo, bu yöntemle yapılmış 54 gerçek vakayı ve 18 kopyalanabilir prompt'u tek sayfada toplar. Amaç, sıfırdan denemek yerine çalıştığı bilinen bir prompt'la başlamak.

## Kullanım alanları
- Ürün tanıtım / lansman videoları (30 sn'lik HTML veya Remotion sahneleri)
- Eğitim ve bilim anlatımları (Manim, çizgi film, TTS seslendirme + altyazı)
- Şarkı klipleri ve lirik videoları (p5.js + p5.brush fırça efektleri)
- Sosyal medya için dikey kısa videolar ve UI/motion graphics döngüleri
- Reklam konseptlerini hızlıca denemek (fikir doğrulama, storyboard)
- Kodla video üretmenin prompt yazma mantığını öğrenmek

## Avantajlar
- Prompt'lar uydurma değil; her biri yazarın kendi paylaştığı orijinal metin ve kaynak linkiyle veriliyor.
- Tek bir araç dayatmıyor: 9 farklı teknik yol (Canvas, p5.js, Remotion, HyperFrames, Manim, Three.js, Blender, AE, mevcut videoyu kurgulama) karşılaştırmalı sunuluyor.
- "Sorunlar ve maliyet" bölümü dürüst: gerçekçi çekim yapamadığını, 2 dolardan 200 dolara kadar çıkan maliyetleri açıkça yazıyor.
- Prompt'ların yanında pratik yazım dersleri var: önce storyboard, kareyi `seek(t)` ile deterministik yap, yasaklı efekt listesi ver.
- Kurulum gerektirmiyor; tarayıcıda açıp prompt kopyalayarak başlanabiliyor. `cases.json` ile veri olarak da kullanılabilir.

## Dezavantajlar
- **Lisans yok.** README, prompt ve videoların telifinin orijinal yazarlarda olduğunu söylüyor; ticari yeniden kullanım için net bir izin vermiyor.
- İçerik ağırlıklı olarak Çince; İngilizce konuşan biri için çeviriye muhtaç. Prompt'ların bir kısmı İngilizce ama açıklamalar değil.
- 54 vakanın yalnızca 18'i tam prompt içeriyor; bazıları kısaltılmış (14. örnek yarıda kesiliyor), bazıları sadece özet.
- Videolar repoda barındırılmıyor; X, Bilibili ve YouMind linklerine bağımlı. Bu linkler zamanla kırılabilir veya giriş isteyebilir.
- Repo tek commit'lik ve tek kişinin bakımında; "sürekli güncelleniyor" iddiası henüz kanıtlanmadı.
- Maliyet/süre rakamları anekdot: yazarın kendi bildirdiği değerler, bağımsız ölçüm değil. "Tek denemede çıktı" iddialarının çoğu aslında 2+ tur.
- Kodsuz kullanıcı için uygun değil: Claude Code, Node.js, Chrome ve FFmpeg kurulumu gerekiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **1.459** · Fork: **151** · Açık issue/PR: **0** · Son commit: **2026-09-27** · Son sürüm: **yok** · Son push: 2026-09-27 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit ve son push 2026-09-27'de (2026-09-27, tek commit), yayınlanmış sürüm yok; içerik değişmiyor ve 90 gün eşiği 2026-12-26'da dolunca durgun sınıfına geçecek.

## Best practices
- **Senaryo:** 30 saniyelik işletme tanıtımı → **Nasıl kullanılır:** 07 numaralı şablonu al, köşeli parantezdeki iş/renk alanlarını doldur, tek HTML sayfası olarak oynat ve ekran kaydı al; düzeltmeleri tek tek ("biraz yavaşlat", "fiyat sahnesi ekle") iste.
- **Senaryo:** Eğitim/teknik anlatım → **Nasıl kullanılır:** 09'daki deseni kullan: TTS dokümanını `TTS.md`, API anahtarını `.env` içine koy; `.claude/settings.json`'a `"deny": ["Read(./.env)"]` ekle; konuyu değiştirip aynı prompt'u tekrar çalıştır.
- **Senaryo:** React ekibi için uygulama tanıtımı → **Nasıl kullanılır:** 12/13'teki Remotion prompt'larıyla önce storyboard iste, onaylayınca kod yazdır; taslakta yarım çözünürlük ve motion blur kapalı çalış, sonra tam render al.
- **Senaryo:** Şablon görünümlü çıktıdan kurtulmak → **Nasıl kullanılır:** Prompt'a yasak listesi ekle (partikül patlaması, RGB ayrışması, neon parlama, zıplayan easing) ve her karenin sadece zamana bağlı hesaplanmasını (`seek(t)`) şart koş; render öncesi kritik kareleri screenshot olarak kontrol ettir.
- **Senaryo:** Gerçekçi görüntü gerekiyor → **Nasıl kullanılır:** Bu repoyu ana motor olarak değil, üst yazı/grafik katmanı için kullan; ana çekimleri Seedance, Runway veya Higgsfield gibi video modellerine ürettir, sonra FFmpeg ile birleştir.

Aynı istemi iki kez çalıştırırken ilk denemede yalnızca konuyu, ikincisinde yalnızca görsel dili değiştirin. Örneğin bir ürün tanıtımında fiyat, ürün adı ve kapanış metni sabit kalsın. Her iki çıktıda da ürünün ilk kez göründüğü saniyeyi ve fiyatın ekranda ne kadar kaldığını not edin. Metni daha uzun bir ürün adıyla tekrar deneyin. Taşma olursa isteme satır sayısı ve güvenli kenar boşluğu ekleyin. Düzeltilmiş istemi örnek bir kare ve kullanılan ekran oranıyla birlikte saklayın. Böylece daha sonra dikey sürümü hazırlarken hangi yerleşim kararlarını yeniden vermeniz gerektiğini görebilirsiniz.

## Alternatifler

- **[awesome-opus5-5-videos](https://star-signal.winternai.workers.dev/repos/awesome-opus5-5-videos/)** — Bir video üretim komutunu sıfırdan yazmadan önce Claude Opus 5.5 ile hazırlanmış örnekleri ve kullanılan istemleri inceleyebilirsiniz.

## Karar özeti
- ✅ **Kullan:** Claude Code + Opus 5.5 varsa, motion graphics / explainer / lirik video gibi kodla üretilebilir işler yapıyorsan ve hazır bir başlangıç prompt'u ile teknik yol haritası arıyorsan.
- ❌ **Kullanma:** Gerçekçi çekim gerekiyorsa, kod ortamı kuramıyorsan, ticari kullanım için net lisans gerekiyorsa veya düzenli güncellenen, videoları içinde barındıran bir kütüphane bekliyorsan.
- ↻ **2026-12-03 kontrolü:** 27 Eylül'den beri güncelleme yok (67 gün), release yok; yıldız 610 → **1.320**. «Donmuş anlık görüntü» değerlendirmesi geçerli.
