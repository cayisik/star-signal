# swash — WebGPU ile tarayıcıda gerçek zamanlı kıyı simülasyonu

**Repo:** https://github.com/Zicore/swash · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Swash, tarayıcıda içinde yürünebilen canlı bir kumsal benzetimidir. Dalgalar kıyıya vurur, köpük bırakır ve kumu ıslatır. Kumu kazabilir, taş atabilir, kovayla su taşıyabilir veya yükselip kıyıyı yukarıdan izleyebilirsin. Görüntü three.js ve WebGPU ile, dalga sesi de benzetimden canlı üretilir.

Kumsal birkaç katmanın birlikte çalışmasıdır. Uzaktaki dalga kıyıya yaklaşınca kırılır, ince su tabakası yukarı çıkar ve kumda koyu bir iz bırakarak döner. Kum da değişmeyen bir zemin değildir; kazınca su yeni yolu bulur, ıslak kumdan top yapılırken kuru kum elden dökülür. Projenin adı da dalgadan sonra kıyıya yayılan bu ince su tabakasından gelir.

Kullanım birinci şahıs oyununa benzer. Fare görüntünün içine tıklanınca yakalanır, sayı tuşlarıyla kürek, sopa, top ve kova seçilir. `Esc` hem fareyi bırakır hem bütün hesabı durdurur; sayfayı açık unuttuğunda ekran kartının gereksiz çalışmasını azaltır.

## Kullanım alanları
- Etkileşimli su ve kum tekniğini incelemek.
- Tarayıcıda kısa bir sahil deneyimi sunmak.
- Kanal açıp suyun yolunu görmek.
- Ses ile görüntüyü aynı veriden üretmeyi öğrenmek.
- Sergi ziyaretçisine küçük bir kanal açtırıp dalgayı bekletmek.
- Taşın suya düşme sesi ile hareketini aynı anda incelemek.
- WebGPU dersinde kum, su ve gökyüzünün ayrı sürelerini göstermek.

## Avantajlar
- **Çok yönlü etkileşim:** kürek, kova, taş, sopa ve top aynı sahnede.
- **Ses ayrı döngü değil:** kıyıdaki harekete göre üretiliyor.
- **Dokunma ve fare desteği** ile fotoğraf kipi var.
- **Kaynak MIT lisanslı;** hazır canlı demo bulunuyor.
- **Süreler ekranda görülüyor:** `T` tuşu hangi bölümün ne kadar zaman aldığını açıyor. Yavaşlığın su mu, görüntü mü kaynaklı olduğunu aramaya başlayabilirsin.
- **Taş sayısı denetleniyor:** en yeni yüz taş kalıyor, sonraki taş en eskisinin yerini alıyor. Meraklı kullanıcı sınırsız nesneyle sayfayı kolayca kilitlemiyor.
- **Ayrıntılı kullanım belgesi var:** fare, klavye ve dokunma için farklı davranışlar tek tabloda. Saklı bir hareket yüzünden özellik bulunmaz hâle gelmiyor.
- **Işıklandırma ve fotoğraf için ayrı kip:** kontrolleri gizleyip aynı sahneden sakin bir kare alabiliyorsun.

## Dezavantajlar
- **Her cihazda çalışmıyor:** bir kullanıcı kumla etkileşim kuramadığını bildirmiş (#2).
- **Bazı ekran kartlarında kum veya su kaybolabiliyor:** 16 doku sınırı için düzeltme PR #1'de bekliyor.
- **WebGPU gerekli;** eski tarayıcı için yedek görüntü yok.
- **Yerel kopya Git LFS ister;** kurmadan klonlanırsa taş ve dokular eksik kalır.
- **Fiziksel kıyı aracı değildir;** gerçek erozyon veya dalga güvenliği hesabında kullanma.
- **Çok kontrol ilk ziyaretçiyi yorabilir:** taş kaldırmak, kum topu yapmak ve su dökmek farklı tuş düzenleri ister. Sergide üçten fazla hareket öğretmek zor olur.
- **Hesap güvenli dalga bilgisi vermez:** görünen dalga boyu veya geri çekilme hızı gerçek plajda yüzme kararı için kullanılmamalı.
- **Mobil ısı görünmeyebilir:** kısa denemede hızlı olan sayfa on dakika sonra yavaşlayabilir; uzun kullanım ölçülmemiş.
- **Topluluk düzeltmesi beklemede:** eksik doku sorununu çözen PR ana dala girmediğinden aynı bağlantı bazı kullanıcılarda bozuk kalabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **245** · Fork: **44** · Açık issue/PR: **3** · Son commit: [2026-12-18](https://github.com/Zicore/swash/commit/339d120f44c268ef43c3d9b30b94b7cc63fcadc8) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/Zicore/swash)
- Değerlendirme (2026-12-30): **durgun demo** — 18 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler ve kayıtlar incelendi, canlı sayfanın hızı ölçülmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Kürekle su hattına dik kanal aç; hareketsiz kalırsa cihazın WebGPU desteğini kontrol et.
- **Senaryo:** Geliştirme → **Nasıl kullanılır:** Klonlamadan önce `git lfs install`, sonra dokuların gerçek dosya olduğunu doğrula.
- **Senaryo:** Kendi projen → **Nasıl kullanılır:** Eski cihazda video veya sabit görsel yedeği koy, sesi kullanıcı isteyince başlat.
- **Senaryo:** Sunum → **Nasıl kullanılır:** Açılışta yalnız üç hareket yaz: yürü, küreği seç, kanal kaz. Diğer tuşları yardım bölümünde bırak.
- **Senaryo:** Uyumluluk → **Nasıl kullanılır:** Safari, Chrome ve hedef telefonda kum, su ve taşın üçünü ayrı kontrol et. Sayfanın açılması bütün dokuların göründüğü anlamına gelmez.
- **Senaryo:** Hız → **Nasıl kullanılır:** Sakin deniz, yüz taş ve kazılmış kumsal sahnelerini beşer dakika çalıştır. Kare süresiyle birlikte cihaz sıcaklığını yaz.
- **Senaryo:** Kaynak çalışması → **Nasıl kullanılır:** Tek renk veya köpük ayarından başla. Akış ve kum denklemlerini aynı anda değiştirirsen hatanın kaynağı kaybolur.
- **Senaryo:** LFS kontrolü → **Nasıl kullanılır:** Klondan sonra taş dosyasının boyutuna bak. Birkaç yüz baytlık metin görüyorsan gerçek model inmemiştir.
- **Senaryo:** Ses → **Nasıl kullanılır:** Tarayıcı ilk etkileşimden önce sesi engelleyebilir. "Sesi aç" düğmesini görünür tut ve ses olmadan da deneyimin anlaşılmasını sağla.

## Alternatifler
- **Three.js Water** — Yalnız hareketli su yüzeyi gerekiyorsa.
- **watershed** — Etkileşimsiz doğa filmi görmek istiyorsan.
- **Blender Mantaflow** — Çevrimdışı ve daha denetimli sıvı sahnesi hazırlayacaksan.
- **WebGL Water** — Evan Wallace'ın daha küçük su yüzeyi örneğiyle temel yansımayı öğrenmek yetiyorsa.
- **Taichi** — Su ve kum hesabını Python'dan araştırıp tarayıcı gösterisini ikinci plana bırakacaksan.

## Karar özeti
- ✅ **Kullan:** WebGPU destekli cihazda kum, su ve sesi birlikte araştırmak istiyorsan.
- ❌ **Kullanma:** Bütün tarayıcıları desteklemen veya bilimsel kıyı benzetimi yapman gerekiyorsa.
