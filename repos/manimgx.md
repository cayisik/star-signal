# manimgx (ManimGX) — Manim'in Python API'sini Rust+GPU motoruyla çalıştıran, agent'lara yönelik hızlı animasyon motoru

**Repo:** https://github.com/academa-labs/manimgx · **Dil:** Rust + Python · **Lisans:** MIT (kendi kodu); x264 içeren native wheel'ler bütün olarak GPL-3.0-or-later

## Ne işe yarar?
Manim Community Edition'ın (3Blue1Brown'un matematik animasyonlarının arkasındaki kütüphanenin topluluk sürümü) API'siyle uyumlu bir animasyon motoru. Sahneleri Manim'deki gibi Python'da yazarsın; render'ı Rust + wgpu ile GPU'da yapan motor MP4 üretir. İddia: ManimCE'den 90,6×, ManimGL'den 11,5×, Blender Workbench'ten 18,7× hızlı (36,2 sn'lik video 3,08 sn'de, M4 Pro). LaTeX/FFmpeg kurulumu gerekmez (Typst gömülü), tarayıcıda da çalışır (Pyodide + WebGPU). Hedef kitle: kodlama agent'ları — llms.txt, tipli API ve `manimgx inspect` (storyboard + layout kontrolü) ile.

## Kullanım alanları
- Açıklayıcı matematik/bilim videoları (3Blue1Brown tarzı) hızlı üretim
- Agent'lı içerik hattı: prompt → Python sahne → MP4 (Claude Code/Codex/Cursor ile)
- Eğitim materyali: ders videoları, slayt benzeri sunumlar (`manimgx present`)
- Mevcut ManimCE projelerini hızlandırma/taşıma (çoğu kod `manim` → `manimgx` ile çalışır)
- Web'e gömülü animasyonlar: npm paketiyle tarayıcıda render, sunucu gerekmez
- LaTeX/FFmpeg kurulumu yapılamayan ortamlar: okul makineleri, CI, Windows

## Avantajlar
- Ciddi hız: GPU render, saniyeler içinde 1080p60 MP4; agent'lar için pratik iterasyon döngüsü
- Kurulum kolaylığı: `pip install manimgx`, sistem bağımlılığı yok; LaTeX/FFmpeg/Typst gömülü (65–110MB)
- Agent-first tasarım: llms.txt talimatları, tam tipli API (ty ile hata yakalama), `manimgx inspect` ile görsel doğrulama, repo içinde hazır agent skill'i
- 2D + 3D bir arada: yüzeyler, mesh'ler, hareketli kameralar + metin/denklem/plot; Filament'ten uyarlanan PBR ışıklandırma
- ManimCE API uyumluluğu: mevcut Manim bilgisi/kodu büyük ölçüde geçerli; manim-voiceover ve manim-slides işlevleri gömülü (`self.say()`, `present`)
- Mühendislik disiplini: CE ile karşılaştırmalı render corpus'u, benchmark regression kapısı, kapsam rozeti, çapraz platform CI

## Dezavantajlar
- v0.1.x ve günler önce herkese açıldı; API "büyük ölçüde" uyumlu — davranış farkları var (kalite flag'leri değişir, LaTeX paketleri/`\def` Typst'e dönüşmez, eklenti bağımlılıkları kırılır)
- Benchmark'lar kendi yayınları: tek makine (M4 Pro), tek sahne seti; bağımsız doğrulanmadı; sahneye göre hızlanma 6×–130× arasında değişiyor
- Lisans nüansı: kendi kodu MIT ama x264 içeren wheel'ler bütün olarak GPL-3.0-or-later — ticari/kapalı dağıtım planlıyorsan hukuki inceleme şart
- Python 3.13+ zorunlu; eski Python'lu projeler kullanamaz
- Genç ekosistem: ManimCE'nin eklenti/örnek birikimi yok; topluluk küçük (1,3k yıldız); Windows'ta uzun filmlerin performansı test kapısında değil (yazılım GPU maliyeti)
- Ekip geçmişinde tartışma: Haziran 2026'da kapalı kaynak tarayıcı editörleri HN/Reddit'te "açık kaynağı yeniden yazıp kapatanlar" eleştirisi aldı; ekip motoru sıfırdan yazdıklarını açıkladı — bu repo MIT açık kaynak olsa da topluluk şüpheciliği sürüyor

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **2.992** · Fork: **214** · Açık issue/PR: **42** · Son push: 2026-11-30 · Son sürüm: **v0.1.1** (2026-10-07)
- Son commit: 15 Eki 2026 (bugün) · Yıldız: ~1,3k · Fork: ~85 · Açık issue: 0 · Açık PR: 8
- Son sürüm: v0.1.x (Eki 2026; PyPI + npm'de yayında) · 190 commit · Ekip ~7 aydır geliştiriyor, public lansman 10 Eki 2026
- Değerlendirme: **aktif ama çok genç** (0 açık issue + yoğun CI/test altyapısı bakımın ciddi olduğunu gösteriyor; ama v0.1.x ve API olgunluğu henüz kanıtlanmadı)

## Best practices
- **Senaryo:** Agent'la hızlı açıklayıcı video üretimi → **Nasıl kullanılır:** Agent'a `https://manimgx.academa.ai/llms.txt` adresini gösterip "ManimGX kur, X konusunda 3D animasyon yap ve aç" de; her iterasyonda `manimgx inspect` ile storyboard ve layout hatalarını (kesilen içerik, üst üste binen metin) kontrol ettir
- **Senaryo:** Mevcut ManimCE projesini taşıma → **Nasıl kullanılır:** Önce "Coming from Manim CE" sayfasındaki fark listesini oku; `import manim` → `import manimgx as m` değiştir; kalite flag'lerini (`-ql` → `-r` + `--fps`) güncelle; özel LaTeX paketlerin varsa Typst dönüşümünü test et, olmuyorsa CE'de kal
- **Senaryo:** Kurumsal/ticari kullanım → **Nasıl kullanılır:** Lisansı netleştir: kendi kodu MIT, ama native wheel x264 içerdiği için bütün olarak GPL-3.0-or-later; ürününde dağıtacaksan hukuk ekibine danış (yalnız video çıktısı üretiyorsan etki sınırlı)
- **Senaryo:** Performans kararı → **Nasıl kullanılır:** Hız iddialarını kendi sahnelerin ve kendi makinenle ölç (`benchmarks/` klasörü sahneleri içerir); Windows'ta uzun filmlerde yazılım GPU maliyetine hazır ol
- **Senaryo:** Web'de interaktif animasyon → **Nasıl kullanılır:** `npm install manimgx` ile sahneyi tarayıcıda çalıştır (Pyodide + WebGPU); render sunucusu olmadan sayfaya göm; WebGPU'suz tarayıcılar için fallback planla

## Alternatifler
- **Manim CE (manim)** — olgun, devasa topluluk, tam LaTeX ve eklenti desteği; özel LaTeX paketin/eklentin varsa ve hız kritik değilse
- **ManimGL (3b1b/manim)** — Sanderson'un sürümü, deneysel özellikler; 3b1b iş akışına birebir yakınlık istiyorsan
- **Motion Canvas** — tarayıcıda TS/JS tabanlı animasyon; Python istemiyorsan
- **Remotion** — React ile video üretimi; web teknolojileri ekosisteminde kalmak istiyorsan
- **Blender (Python API)** — genel amaçlı 3D; matematik-anlatım odaklı değil ve ağır kurulum

## Karar özeti
- ✅ **Kullan:** Agent'larla hızlı açıklayıcı video üretiyorsan; LaTeX/FFmpeg kurulumu istemiyorsan; mevcut ManimCE kod tabanın varsa ve hız istiyorsan; tarayıcıda/CI'da animasyon render etmen gerekiyorsa; 2D+3D karışık matematik görselleştirmeleri yapıyorsan
- ❌ **Kullanma:** Eklentiye veya özel LaTeX paketlerine bağımlı ManimCE projen varsa; Python 3.13+ kullanamıyorsan; tam davranış eşitliği şartsa (v0.1.x); kapalı kaynak dağıtım planlıyorsan ve GPL lisansını incelemeyeceksen; bağımsız doğrulanmış benchmark ve olgun ekosistem bekliyorsan
