# OpenPiano — MIDI dosyalarını tarayıcıda üç boyutlu piyanoda çalan oynatıcı

**Repo:** https://github.com/qiao/openpiano · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
OpenPiano, MIDI dosyasındaki notaları 3B piyanoda çalan ellerle gösterir. Tarayıcıda açılır ve içinde 332 eser vardır. Kendi MIDI dosyanı yükleyebilir, sonucu bilgisayarında 4K videoya çevirebilirsin.

Bir nota çalınca yalnız tuş renklenmez. Tuşa bağlı ahşap parça kalkar, keçe çekiç tele gider, el de sonraki akora hazırlanır. Ses 48 kHz hızında kaydedilmiş piyano örneklerinden gelir ve görüntü bu ses saatine göre ilerler. Böylece video hazırlanırken bilgisayar yavaşlasa bile çıktının eşli kalması hedeflenir.

Parmak seçimi arka planda ayrı hesaplanır. Program bütün parçanın notalarına bakıp el hareketini azaltacak bir yol arar; notadaki parmak numarasını okumaz. Bu yüzden kolay bir parçada doğal, büyük akorda ise piyanistin seçmeyeceği hareketler görebilirsin.

Dışarıdan `.mid`, `.midi` veya `.kar` dosyasını pencereye bırakabilirsin. İçeride 25 bestecinin parçaları da hazır durur. Video tarafında MP4 veya WebM seçilir; 720p'den 4K'ya, 24, 30 veya 60 kareye çıkılabilir. Hareket bulanıklığı da eklenebildiği için hızlı el geçişleri tek tek donmuş kareler gibi görünmez.

## Kullanım alanları
- Parçadaki tuş sırasını izlemek.
- Müzik kanalı için piyano videosu üretmek.
- Kendi bestesini görsel olarak dinletmek.
- MIDI ve 3B el hareketi üzerinde çalışmak.
- Müzik dersinde çekicin tuşla birlikte nasıl hareket ettiğini göstermek.
- Ajanın kısa bir akor dizisini piyanoda çalmasını izlemek.
- Aynı parçayı farklı kamera açılarından kaydetmek.

## Avantajlar
- **Hazır arşiv:** 332 eserle dosya aramadan başlanıyor.
- **Video yerelde hazırlanıyor:** 4K çıktı WebCodecs ile tarayıcıda işleniyor.
- **Ajan bağlantısı:** sekiz MCP aracı parça ve sahneyi yönetebiliyor.
- **Açık kod:** MIT lisansıyla değiştirilebilir.
- **Ses kaynağı ayrıntılı:** 550 kayıpsız piyano kaydı ve 16 vuruş gücü katmanı var. Hafif ve sert basış yalnız ses yüksekliğiyle ayrılmıyor.
- **Kamera öğrenmeye uygun:** üstten bütün klavye, piyanist gözü ve çekiç görünümü var; istersen elleri gizleyip yalnız tuşları izleyebiliyorsun.
- **Dosya dışarı çıkmıyor:** MIDI okuma, ses ve video üretimi tarayıcıda sürüyor. Yayınlanmamış besteyi denemek için sunucuya yüklemen gerekmiyor.
- **Kısa yollar hazır:** boşluk, ok ve `C` tuşlarıyla durdurma, geri alma ve kamera değiştirme yapılıyor; uzun menü aramıyorsun.

## Dezavantajlar
- **Parmak numarası öğretmen önerisi değil:** hareketler hesaplanıyor; yanlış veya rahatsız parmak seçebilir (#7).
- **Bazı el pozları bozuk olabilir:** parmak ucunun geriye gitmesini düzelten istek henüz birleşmemiş ([PR #9](https://github.com/qiao/openpiano/pull/9)).
- **Canlı piyano desteği eksik:** tuşları anlık gösterme bekliyor (PR #2), MIDI çıkışı da yok (#6).
- **Güncel tarayıcı ve ekran kartı gerekir;** WebGL 2 ile 4K kayıt eski bilgisayarı zorlar.
- **Sürüm yayımlanmamış:** geliştirme için Node 22.12+ ve pnpm 10 gerekiyor.
- **MIDI yorum taşımaz:** dosya yalnız notalardan üretilmişse pedal, vurgu ve tempo cansız olabilir. İyi piyano kaydı kötü aktarılmış performansı kurtaramaz.
- **Büyük ilk indirme olabilir:** yüksek kaliteli ses örnekleri ve 3B sahne, yavaş mobil bağlantıda açılışı uzatır.
- **Uzun 4K dışa aktarma tarayıcıya bağlıdır:** sekmenin kapanması veya bilgisayarın uyuması saatlik işi bitmeden durdurabilir.
- **Tarayıcı farkı olabilir:** belgede denenen tarayıcı Chrome'dur. Safari veya Firefox'ta ses, video kaydı ve hız için ayrı deneme gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **184** · Fork: **28** · Açık issue/PR: **5** · Son commit: [2026-12-18](https://github.com/qiao/openpiano/commit/e868211014a4e4963b6491fc2f164488f46d2d39) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/qiao/openpiano)
- Değerlendirme (2026-12-30): **etkin** — son değişiklik 18 Aralık 2026'da, resmî sürüm yok. Belgeler ve kayıtlar incelendi, video dışa aktarılmadı.

## Best practices
- **Senaryo:** Öğrenme → **Nasıl kullanılır:** Önce yavaş hızda tuşları izle, parmak numarasını nota veya öğretmenle doğrula.
- **Senaryo:** Video → **Nasıl kullanılır:** Uzun 4K çıktıdan önce 10 saniyelik 1080p örnekte ses ve görüntüyü kontrol et.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Beste ve MIDI düzenlemesinin kullanım hakkını ayrı ayrı araştır.
- **Senaryo:** Parça seçimi → **Nasıl kullanılır:** Önce hazır Für Elise ile ses ve ekranı kontrol et. Kendi dosyanı eklediğinde eksik pedal veya yanlış kanalın nereden geldiğini daha kolay görürsün.
- **Senaryo:** Çalışma → **Nasıl kullanılır:** Üstten görünümde elleri kapat, sonra yeniden aç. Önce nota sırasını, ardından program parmak önerisini ayrı değerlendir.
- **Senaryo:** Video dosyası → **Nasıl kullanılır:** 60 kare 4K yerine 1080p ve 30 kareyle başla. Telefon ekranında fark yoksa gereksiz boyutu yayınlama.
- **Senaryo:** Ajan denemesi → **Nasıl kullanılır:** MCP'ye tek akor ver, sonucu dinle ve oturumu kapat. Uzun ABC metninde ses aralığı ile el geçişini parça parça kontrol et.
- **Senaryo:** Telif → **Nasıl kullanılır:** Eski bestecinin eseri serbest olsa da indirdiğin MIDI düzenlemesi yeni bir hak taşıyabilir. Video açıklamasına dosyanın kaynağını yaz.
- **Senaryo:** Ajan bağlantısı → **Nasıl kullanılır:** MCP üzerinden sekiz araç sunuluyor. Önce yalnız durum okuma ve kısa çalma isteğini dene, sonra kamera ile dışa aktarmayı ekle. Ajanın çaldığı sesi duyabilmek için tarayıcı sekmesini açık tut.
- **Senaryo:** Kaydı karşılaştırma → **Nasıl kullanılır:** Aynı parçayı biri gerçek çalıştan, biri nota programından gelen iki MIDI ile dinle. Ses aynı olsa bile vuruş farkı, dosyanın kalitesini hemen gösterir.

## Alternatifler
- **Synthesia** — Bağlı piyanoyla etkileşimli ders istiyorsan.
- **MuseScore** — Asıl ihtiyacın nota yazmak ve düzenlemekse.
- **MIDIVisualizer** — Eller yerine düşen notalarla hızlı video yeterliyse.
- **Piano From Above** — Basit düşen notaları bilgisayarda gerçek zamanlı göstermek yeterliyse.
- **Pianoteq** — Görüntü değil, kendi MIDI klavyenle yüksek kaliteli piyano sesi istiyorsan.

## Karar özeti
- ✅ **Kullan:** MIDI parçasını gerçeğe yakın el görüntüsüyle izlemek veya videoya çevirmek istiyorsan.
- ❌ **Kullanma:** Doğru parmak eğitimi, canlı piyano veya MIDI çıkışı temel ihtiyacınsa.
