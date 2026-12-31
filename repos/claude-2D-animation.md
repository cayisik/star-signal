# claude-2D-animation — Referans çizimlerden konuşmalı çizgi filmler ve diyalogsuz gece sahneleri üreten Claude becerisi

**Repo:** https://github.com/sanskarprajapati/claude-2D-animation · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?

Bir karakterin kötü bir haber aldığını düşün. Telefona bakıyor, gülümsemesi bir an donuyor, sonra omuzları düşüyor. İlk ve son pozu çizdirmek kolay. Seyircinin haberi karakterle aynı anda anlaması ise aradaki duraklamaya bağlı. claude-2D-animation bu duraklamanın kaç kare süreceğini, yüzün ne zaman değişeceğini ve gövdenin tepkiye ne kadar geç katılacağını kodla ayarlamanı sağlıyor. Hedefi sesli, 5–20 saniyelik, 1080p ve saniyede 24 karelik kısa filmler.

[Üretim kılavuzu](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/skills/2d-animation/SKILL.md) iki ayrı yol tarif ediyor. Storytime için ajan tek bir espriyi üç ila beş plana bölüyor. Önce karakterin görünümünü onaylıyorsun. Referans görsel kabul eden bir çizim aracı aynı karakterin farklı pozlarını üretiyor. Her planda ilk resmi düzenleyerek ilerlemek, yüzün boyutu ve kıyafetin rengi gibi ayrıntıları korumaya yardımcı oluyor. Python bu çizimleri sıraya koyuyor, göz kırpma ve ağız hareketlerini ekliyor. Bir replik uzadığında bakışın ve el hareketinin zamanını kelimelere göre yeniden ayarlayabiliyorsun.

[Nightfall](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/skills/2d-animation/references/nightfall.md) için karakteri baş, palto, bacak, ayakkabı ve atkı gibi parçalara ayırıyorsun. Kod her karede parçaların konumunu hesaplıyor. Örneğin karda yürüyen biri durduğunda ayağı yerde sabit kalırken atkı bir süre daha sallanabiliyor. Sis, kar ve lamba ışığı ayrı katmanlarda değişiyor. Burada hikâyeyi konuşma yerine yürüyüşün ağırlığı, ışık ve sessizlik taşıyor.

Claude Code içinde önce `/plugin marketplace add sanskarprajapati/claude-2D-animation`, ardından `/plugin install 2d-animation@2d-animation` komutunu kullanıyorsun. Eklentide tam komutlar `/2d-animation:storytime` ve `/2d-animation:nightfall`. Başka bir kodlama ajanı da ana kılavuzu okuyabilir. Yerel ortamda Python 3.10 veya üzeri, FFmpeg ve ffprobe gerekiyor. Sanal ortamda `pip install -r skills/2d-animation/requirements.txt` ile NumPy, OpenCV ve Pillow kuruluyor. `python scripts/doctor.py` komutunu beceri klasöründe çalıştırarak zorunlu araçlarla isteğe bağlı ses bileşenlerini ayrı ayrı kontrol edebilirsin.

## Kullanım alanları

- **Kısa komedi.** Birinin yanlış kişiye mesaj attığını fark ettiği anı birkaç çizimle kurup esprinin önündeki beklemeyi farklı sürelerle denemek.
- **Konuşan anlatıcı.** Kendi ses kaydındaki vurguları takip eden bir karaktere tam sözcüğün başında parmak kaldırtmak veya cümle sonunda göz kırptırmak.
- **Diyalogsuz kısa film.** Gece boş bir durakta bekleyen yolcunun umudunu, yaklaşan ışığa doğru attığı tek adımla göstermek.
- **Animasyon eğitimi.** Aynı itme hareketini hazırlık pozu ekleyerek ve çıkararak karşılaştırmak, seyircinin nesnenin ağırlığını hangi karelerden çıkardığını tartışmak.

## Avantajlar

- **Düzeltme alanı dar.** Karakter şaşkınlıktan üzüntüye çok hızlı geçiyorsa mevcut pozu birkaç kare daha tutabilirsin. Çizimler uygunsa yeni görsel üretme maliyeti doğmaz.
- **Çizim servisi seçilebiliyor.** Ajan bir bağlantı üzerinden resim alabilir. Yalnızca web arayüzü sunan bir araçta da hazırladığı istemleri kullanıp çıktıları elle proje klasörüne bırakabilirsin.
- **Hazır örnekler üretim sürecini gösteriyor.** Dört örnek klasöründe çizimler ve sahne kodu birlikte duruyor. `one-shot` örneğinde dört çizimin 3,5 saniyelik bir konuşmaya nasıl dağıldığını izleyebilirsin.
- **Hareket ölçülebiliyor.** [Denetim betiği](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/skills/2d-animation/scripts/motion.py) kamera kaymasını ve yakınlaştırmayı hesaba katarak çizimin kendisindeki değişimi tahmin ediyor. Eksik ara pozları ararken doğrudan şüpheli kareye gidebiliyorsun.

## Dezavantajlar

- **Görsel bütçesi hızla büyüyor.** [Yazarın hesabına](https://github.com/sanskarprajapati/claude-2D-animation/tree/b4d3159) göre 15 saniyelik ilk deneme 30–45 görsel gerektiriyor. Düzeltmelerle bitmiş örnek başına 70–100 görsele çıkılmış. Ücretli serviste bütçeyi ikinci aralığa göre hesaplamak daha gerçekçi.
- **Türkçe dudak uyumu sınırlı.** [Ağız şekli işlevi](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/skills/2d-animation/scripts/lips.py) İngilizce yazım kuralları kullanıyor ve a–z dışındaki harfleri eliyor. Yerel denememde “gül” ve “göl” aynı iki şekli verdi. “Üç” kelimesinin iki harfi de silindi ve geriye varsayılan tek şekil kaldı. Doğru sözcük zamanları bu kaybı gideremiyor.
- **Hareketin sınırı çizimlerde.** Nightfall ağır adımlarda güçlü. Karakter kameraya döndüğünde görünmesi gereken yeni yüzeyi mevcut parçaları oynatarak elde etmek zor. Koşu ve dövüş için ek çizim planlamak gerekiyor.
- **Denetim yanıltabilir.** Kamera küçük bir karakteri izlerken arka plan görüntünün çoğunu kaplıyor. Betik karakterin hareketini olduğundan düşük ölçebiliyor. Bilinçli bir bekleyiş de hareketsizlik uyarısı alabilir.
- **Kurulumu tekrarlamak dikkat istiyor.** Üç temel Python paketinin sürümleri sabitlenmemiş. Yerel Kokoro sesi için ayrıca model dosyaları gerekiyor. Kendi WAV kaydın varsa bu kurulumu atlayabilirsin.

## Repo sağlığı

- **Veri tarihi 2026-12-31:** Yıldız: **277** · Fork: **33** · Açık issue: **0** · Açık PR: **0** · Son commit: 2026-12-30 · Son sürüm: GitHub sürümü veya etiketi yok. Eklenti manifesti 1.1.0.
- Değerlendirme: 31 Aralık 2026 itibarıyla aktif ve çok yeni. [İncelenen commit](https://github.com/sanskarprajapati/claude-2D-animation/commit/b4d3159906b10ee4dbfea7246f244943f136685c) iki stili adlandırıyor. Geçmişte yalnızca iki commit var. Bağımsız kullanıcı deneyimi sınırlı ve README’deki kalite puanları yapay zekâ değerlendirmelerine dayanıyor.
- **Yerel test.** Hazır [The Bus](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/videos/5-the-bus.mp4) videosu teknik kontrolden geçti. Dosya 19,17 saniye, 1920×1080, 24 kare/saniye ve AAC sesli. Hareket denetimi en uzun duraklamayı 0,58 saniye ölçtü. 360. karede tek bir ani poz değişimi buldu. Bu değer aracın kabul sınırında. Yeni çizim üretimini ve sıfırdan film oluşturmayı denemedim.

## Best practices

- **Senaryo:** Türkçe ürün tanıtımı → **Nasıl kullanılır:** Önce kısa bir WAV kaydet. `lips.py` ile oluşturduğun JSON dosyasındaki ağız şekillerini özellikle “üç gün” gibi ifadelerde kare kare kontrol et. Onayladığın düzeltmeleri uzun kayda geçmeden sakla.
- **Senaryo:** Sınırlı görsel kredisi → **Nasıl kullanılır:** En zor hareketi tek planda dene. El nesneye değdiğinde parmaklar veya nesnenin boyutu değişiyorsa diğer planlara başlamadan referans çizimini düzelt.
- **Senaryo:** Komedi zamanlaması → **Nasıl kullanılır:** Tepki öncesinde altı ve on iki kare bekleyen iki kurgu çıkar. Aradaki çeyrek saniyenin espriyi nasıl değiştirdiğini önce sessiz izle, sonra replikle karşılaştır.
- **Senaryo:** Son teslim → **Nasıl kullanılır:** `check.py` ile ses ve görüntüyü denetle. Kesme karelerini `motion.py` komutuna ver. `frames.py` ile yan yana dizdiğin karelerde işaretlenen sıçramanın iki tarafına bak.

## Alternatifler

- **[ClaudeAnimationBase](https://star-signal.winternai.workers.dev/repos/ClaudeAnimationBase/)** — Hazır karakter pozlarıyla başlayıp el boyaması görünümü p5.js ve p5.brush üzerinden kodlamak istiyorsan seç.

## Karar özeti

- ✅ **Kullan:** Kısa bir karakter sahnesinde bakışları, duraklamaları ve jestleri kare kare ayarlamak istiyorsan.
- ❌ **Kullanma:** Türkçe dudak uyumunu elle kontrol edemiyorsan veya kesintisiz hızlı aksiyonu az sayıda çizimle üretmen gerekiyorsa.
