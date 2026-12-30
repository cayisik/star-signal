# ZeroKit — macOS ve iOS arayüzlerini doğrudan Metal ile çizen Swift kütüphanesi

**Repo:** https://github.com/OskarGroth/ZeroKit · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
ZeroKit, macOS ve iOS arayüzünü SwiftUI yerine doğrudan ekran kartıyla çizen Swift ve Metal kodudur. Tek pencere görünümünün içinde düğme, liste, cam efekti ve özel tuval oluşturur. Bileşenleri kopyalayıp kendi projene göre değiştirirsin. Yazı girişi, VoiceOver, menü ve dosya seçici gibi sistem özelliklerine de bağlanır.

## Kullanım alanları
- Çok hızlı kayan günlük veya veri ekranı yapmak.
- Fotoğraf ve video düzenleyicisine özel tuval çizmek.
- SwiftUI'da zor olan arayüz hareketini denemek.
- Metal ile uygulama arayüzü öğrenmek.

## Avantajlar
- **Çizim denetimi sende:** renk, hareket ve yerleşim kapalı bir bileşende kalmıyor.
- **Boşta durabilir:** ekran değişmiyorsa sürekli kare çizmemeyi hedefliyor.
- **Denetim araçları var:** ajan arayüzü ekransız inceleyebilir, erişilebilirlik testi yapılabilir.
- **Bağımlılıksız çekirdek** ve MIT lisansı.

## Dezavantajlar
- **Bakım sana geçer:** kopyaladığın düğme ve liste düzeltmelerini kendin birleştirirsin.
- **SwiftUI'dan daha fazla iş:** dil, yazı boyu, klavye ve VoiceOver'ı ayrıca sınamalısın.
- **Metal hatası zordur:** yalnız Swift bilmek özel görünüm sorunlarına yetmeyebilir.
- **macOS 14 / iOS 17 alt sınırı** var; başka platformda çalışmaz.
- **Hız iddiası örneklere ait:** gerçek listenin hızını hedef cihazda ölçmelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **382** · Fork: **11** · Açık issue/PR: **0** · Son commit: [2026-12-30](https://github.com/OskarGroth/ZeroKit/commit/d655663ab513943758fde83080a44662dbd38025) · Son sürüm: [v2.0.0](https://github.com/OskarGroth/ZeroKit/releases/tag/v2.0.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/OskarGroth/ZeroKit)
- Değerlendirme (2026-12-30): **aktif, çok genç** — 18 Aralık 2026'da açıldı ve 2.0.0'a geldi. Belgeler incelendi, örnek uygulama çalıştırılmadı.

## Best practices
- **Senaryo:** Uygunluk → **Nasıl kullanılır:** Önce showcase uygulamasını VoiceOver, büyük yazı ve klavye ile dene.
- **Senaryo:** Kademeli kullanım → **Nasıl kullanılır:** SwiftUI uygulamasında yalnız ağır bir listeyi ZeroKit ile değiştir, bütün ekranı değil.
- **Senaryo:** Pil → **Nasıl kullanılır:** Sabit ekranı beş dakika açık tut ve ekran kartı kullanımının gerçekten düştüğünü ölç.

## Alternatifler
- **SwiftUI** — Standart form ve ayar ekranı hızlı yapılacaksa.
- **AppKit / UIKit** — Olgun sistem bileşenlerinde ayrıntılı denetim yetiyorsa.
- **MTKView** — Uygulamanın yalnız bir bölümü özel çizim olacaksa.

## Karar özeti
- ✅ **Kullan:** Özel ve yoğun bir Apple arayüzü yapıyor, Metal kodunu uzun süre sürdürebilecek durumdaysan.
- ❌ **Kullanma:** Normal ekranları hızlı üretmek, eski sistemleri desteklemek veya erişilebilirliği tamamen sisteme bırakmak istiyorsan.
