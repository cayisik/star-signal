# Strada — tarayıcıda 24 kilometrelik dağ yolunda sürüş ve yarış oyunu

**Repo:** https://github.com/Leonxlnx/Strada · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Strada, tarayıcıda oynanan 24 kilometrelik dağ yolu oyunudur. Serbest sürebilir, kendi hayalet aracına karşı süre tutabilir veya beş yapay rakiple yarışabilirsin. Tek kişilik sürüm internetsiz HTML dosyasından da açılır. Klavye, oyun kumandası ve dokunmatik ekran destekleniyor; fotoğraf kipi ve farklı kamera açıları var.

Oyun, haritadan rastgele yol üretmek yerine göl ile deniz feneri arasında tek ve elle düşünülmüş bir güzergâh sunar. Serbest sürüşte hedef yoktur. Süre yarışında en iyi denemen yarı saydam araç olarak eşlik eder. Yarışta ise beş rakip, oyuncuyla aynı sürüş hesabını kullanır; yalnız görünen bir çizgide kayan araçlar değildir.

Tek kişilik sürüm ayrı HTML olarak bilgisayarda açılabilir. İki kişilik Private drive için ise sahipten bir "host pass" gerekir. Kapalı davet sistemi, herkese açık yarış sunucusu bulunduğu anlamına gelmez.

## Kullanım alanları
- Kurulumsuz kısa bir sürüş oyunu oynamak.
- Web tabanlı oyun kontrolü ve grafiği incelemek.
- Aynı rotada süre geliştirmek.
- Oyun içi manzara fotoğrafı çekmek.
- Oyun kumandası olmayan telefonda dokunmatik direksiyon tasarımını incelemek.
- Aynı aracı farklı kamera açılarından fotoğraflamak.
- Yavaş bilgisayarda web oyunu ayarlarının etkisini göstermek.

## Avantajlar
- **Çevrimdışı paket var;** tek kişilik sürüş için sunucu gerekmiyor.
- **Farklı kontroller:** telefon, klavye ve kumanda ayarları bulunuyor.
- **Rakipler aynı sürüş kuralını kullanıyor.**
- **Kaynak zengin:** arazi üretimi ve Blender sahneleri de depoda; lisans MIT.
- **Yol tarifi zengin:** araç, bölge, hava, müzik ve kamera seçenekleri tek uzun güzergâhı farklı biçimde gezmeyi sağlıyor.
- **Dokunmatik kullanım ayrıntılı:** pedal tarafı, direksiyon boyu, görünürlük ve sürme hassasiyeti ayrı ayarlanıyor.
- **Fotoğraf kipi gerçekten ayrı:** diyafram, odak ve yedi kamera açısıyla oyunu durdurup PNG kaydedebiliyorsun.
- **Özel sürüş güvenliği düşünülmüş:** iki ekranda dört haneli sayı karşılaştırılıyor, davet 15 dakika sonra bitiyor ve oturum iki saatle sınırlanıyor.

## Dezavantajlar
- **Tek ana yol:** farklı pist ve uzun kariyer kipi yok.
- **Özel çevrimiçi sürüş herkese açık değil:** davet başlatmak için sahip izni gerekir, yalnız iki kişi katılır.
- **Ağ adresi görünebilir:** doğrudan bağlantıda karşı tarafla paylaşılabileceği yazıyor.
- **İlk açılış ve zayıf telefon zorlanabilir;** WebGL 2 ve ekran kartı hızlandırma gerekir.
- **Yeni özellikler PR'da:** direksiyon, vites ve WebGPU çalışmaları ana dalda değil.
- **Yol kapalı yarış alanıdır:** özgür şehir, trafik kuralları veya geniş açık dünya bekleyen oyuncu için kısa kalabilir.
- **Tarayıcı deposu temizlenince ilerleme kaybolabilir:** ayar ve kayıtların tarayıcıda durduğunu hesaba katıp önemli süreyi ayrıca not etmelisin.
- **Host pass gizli dosyadır:** onu alan kişi davet oluşturabilir. QR görüntüsünü ekran paylaşımında göstermek erişimi de paylaşır.
- **Gerçek sürüş eğitimi değildir:** çarpışma, yol tutuşu ve hız hissi oyun için ayarlanmış; trafikte karar çalışması sayılmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **325** · Fork: **137** · Açık issue/PR: **11** · Son commit: [2026-12-15](https://github.com/Leonxlnx/Strada/commit/49c6e860c5370dbeac152e8b1a59f57cb88c219a) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/Leonxlnx/Strada)
- Değerlendirme (2026-12-30): **durgun ama oynanabilir** — 13 Aralık 2026'da açıldı, son değişiklik 15 Aralık, sürüm yok. Belgeler incelendi, oyun performansı ölçülmedi.

## Best practices
- **Senaryo:** Telefonda → **Nasıl kullanılır:** Düşük kalite ve 30 FPS ile başla, yatay ekranda dokunmatik direksiyonu dene.
- **Senaryo:** Çevrimdışı → **Nasıl kullanılır:** `play/Strada.html` dosyasını yolculuktan önce internetsiz aç.
- **Senaryo:** Kod incelemesi → **Nasıl kullanılır:** Arazi veya sürüş ayarından yalnız birini değiştir, aynı virajın süresini karşılaştır.
- **Senaryo:** İlk sürüş → **Nasıl kullanılır:** W ile başlayıp frene ve el frenine ayrı bas. Aracın hangi hızda savrulduğunu gördükten sonra süreli yarışa gir.
- **Senaryo:** Mobil ayar → **Nasıl kullanılır:** Yatay ekranda pedalı baskın eline göre değiştir. Direksiyon yolunu kısaltıp aynı üç virajda çizgide kalabildiğini dene.
- **Senaryo:** Süre denemesi → **Nasıl kullanılır:** Aynı araç, hava ve grafik kipini kullan. Hayalet araç daha hızlıysa yalnız son hızı değil, hangi virajda uzaklaştığını izle.
- **Senaryo:** Özel oturum → **Nasıl kullanılır:** Dört haneyi karşı tarafla başka bir kanaldan karşılaştır. IP adresini paylaşmak istemeyen arkadaşla bu özelliği kullanma.
- **Senaryo:** Yerel oyun → **Nasıl kullanılır:** HTML dosyasını taşımadan yanındaki varlıkların da geldiğini kontrol et. İnterneti kapatıp yeni bir tarayıcı profilinde aç.
- **Senaryo:** Kod öğrenme → **Nasıl kullanılır:** Önce tek araç sabitini değiştir ve eski dosyanın kopyasını tut. Yol geometrisini ilk günden değiştirmek, rakip ve kontrol sorunlarını birlikte doğurur.

## Alternatifler
- **SuperTuxKart** — Çok pist ve yerel ya da çevrimiçi yarış istiyorsan.
- **Godot** — Kendi sürüş oyununu düzenleyiciyle kuracaksan.
- **Three.js araç örneği** — Yalnız temel web sürüş fiziğini öğreneceksen.
- **HexGL** — Tarayıcıda daha hızlı, bilim kurgu tarzı yarış denemek istiyorsan.
- **Rapier** — Kendi web aracın için ayrı fizik motorunu incelemek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Tarayıcıda sakin, tek rotalı sürüş ve açık oyun kaynağı istiyorsan.
- ❌ **Kullanma:** Çok oyunculu yarış, çok pist veya zayıf cihazda garanti edilmiş akıcılık arıyorsan.
