# Strada — tarayıcıda 24 kilometrelik dağ yolunda sürüş ve yarış oyunu

**Repo:** https://github.com/Leonxlnx/Strada · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Strada, tarayıcıda oynanan 24 kilometrelik dağ yolu oyunudur. Serbest sürebilir, kendi hayalet aracına karşı süre tutabilir veya beş yapay rakiple yarışabilirsin. Tek kişilik sürüm internetsiz HTML dosyasından da açılır. Klavye, oyun kumandası ve dokunmatik ekran destekleniyor; fotoğraf kipi ve farklı kamera açıları var.

## Kullanım alanları
- Kurulumsuz kısa bir sürüş oyunu oynamak.
- Web tabanlı oyun kontrolü ve grafiği incelemek.
- Aynı rotada süre geliştirmek.
- Oyun içi manzara fotoğrafı çekmek.

## Avantajlar
- **Çevrimdışı paket var;** tek kişilik sürüş için sunucu gerekmiyor.
- **Farklı kontroller:** telefon, klavye ve kumanda ayarları bulunuyor.
- **Rakipler aynı sürüş kuralını kullanıyor.**
- **Kaynak zengin:** arazi üretimi ve Blender sahneleri de depoda; lisans MIT.

## Dezavantajlar
- **Tek ana yol:** farklı pist ve uzun kariyer kipi yok.
- **Özel çevrimiçi sürüş herkese açık değil:** davet başlatmak için sahip izni gerekir, yalnız iki kişi katılır.
- **Ağ adresi görünebilir:** doğrudan bağlantıda karşı tarafla paylaşılabileceği yazıyor.
- **İlk açılış ve zayıf telefon zorlanabilir;** WebGL 2 ve ekran kartı hızlandırma gerekir.
- **Yeni özellikler PR'da:** direksiyon, vites ve WebGPU çalışmaları ana dalda değil.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **325** · Fork: **137** · Açık issue/PR: **11** · Son commit: [2026-12-15](https://github.com/Leonxlnx/Strada/commit/49c6e860c5370dbeac152e8b1a59f57cb88c219a) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/Leonxlnx/Strada)
- Değerlendirme (2026-12-30): **durgun ama oynanabilir** — 13 Aralık 2026'da açıldı, son değişiklik 15 Aralık, sürüm yok. Belgeler incelendi, oyun performansı ölçülmedi.

## Best practices
- **Senaryo:** Telefonda → **Nasıl kullanılır:** Düşük kalite ve 30 FPS ile başla, yatay ekranda dokunmatik direksiyonu dene.
- **Senaryo:** Çevrimdışı → **Nasıl kullanılır:** `play/Strada.html` dosyasını yolculuktan önce internetsiz aç.
- **Senaryo:** Kod incelemesi → **Nasıl kullanılır:** Arazi veya sürüş ayarından yalnız birini değiştir, aynı virajın süresini karşılaştır.

## Alternatifler
- **SuperTuxKart** — Çok pist ve yerel ya da çevrimiçi yarış istiyorsan.
- **Godot** — Kendi sürüş oyununu düzenleyiciyle kuracaksan.
- **Three.js araç örneği** — Yalnız temel web sürüş fiziğini öğreneceksen.

## Karar özeti
- ✅ **Kullan:** Tarayıcıda sakin, tek rotalı sürüş ve açık oyun kaynağı istiyorsan.
- ❌ **Kullanma:** Çok oyunculu yarış, çok pist veya zayıf cihazda garanti edilmiş akıcılık arıyorsan.
