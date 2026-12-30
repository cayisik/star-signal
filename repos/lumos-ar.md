# lumos-ar — Quest 3’te el hareketleriyle lambalar arasında ışık taşıma demosu

**Repo:** https://github.com/ardov/lumos-ar · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
Lumos AR, Meta Quest 3'te bir lambadan ışığı elinle alıp başka lambaya aktarma hissi veren artırılmış gerçeklik demosudur. Oda görüntüsünün üstüne lamba işaretleri koyar, avuç ve çimdik hareketlerini izler. Pakette üç sanal lamba var ve internetsiz çalışır. Videodaki gerçek lambalar için kendi cihaz bağlantını yazman gerekir.

## Kullanım alanları
- El hareketiyle ev kontrolü fikri denemek.
- Quest 3'te renk seçme etkileşimini incelemek.
- Mekâna sabitlenen sanal düğme hazırlamak.
- OpenXR el takibi öğrenmek.

## Avantajlar
- **Güçlü tek fikir:** ışığı alma, taşıma ve bırakma kolay anlaşılıyor.
- **Sanal lambalarla hemen denenir;** ev sistemi gerekmiyor.
- **Konumlar başlıkta saklanıyor** ve ana el değiştirilebiliyor.
- **Hata testleri var:** geciken veya kaybolan cihaz yanıtı kapsanıyor; lisans MIT.

## Dezavantajlar
- **Gerçek lambayı kutudan yönetmez;** bağlantı sağlayıcısı kodunu sen ekleyeceksin.
- **Yalnız Quest 3 hedefleniyor:** geliştirici modu, USB ve Android derleme araçları gerekir.
- **macOS veya Linux derleme yolu belgelenmiş;** Windows adımları ana belgede yok.
- **Sanal ışık durumu kalıcı değil:** yeniden başlatınca renk ve açık/kapalı bilgisi sıfırlanıyor.
- **Bakım tek günlük:** 14 Aralık'tan beri değişiklik ve sürüm yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **323** · Fork: **24** · Açık issue/PR: **0** · Son commit: [2026-12-14](https://github.com/ardov/lumos-ar/commit/bbd3f9a45a24abc51ee496de8cd3170dfba9a055) · Son sürüm: yok · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/ardov/lumos-ar)
- Değerlendirme (2026-12-30): **tamamlanmış demo** — 14 Aralık 2026'da açılıp aynı gün son kez değişti. Belgeler incelendi, başlıkta çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Boş ve aydınlık alanda iki sanal lamba koy, ışığı iki yönde taşı.
- **Senaryo:** Gerçek ev → **Nasıl kullanılır:** Önce tek lambada yalnız durum oku, sonra açma/kapama ekle; bağlantı kopunca eski durumu gösterme.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Hareketin yanında düğme veya ses seçeneği ver, solak kullanıcıyla sına.

## Alternatifler
- **Home Assistant** — Gerçek lambaları bugün panelden yöneteceksen.
- **Unity XR Interaction Toolkit** — Daha genel el etkileşimi geliştireceksen.
- **Meta XR SDK örnekleri** — Quest için resmî başlangıç arıyorsan.

## Karar özeti
- ✅ **Kullan:** Quest 3'te özgün el hareketi tasarlıyor ve C++ kodunu değiştirebiliyorsan.
- ❌ **Kullanma:** Hazır akıllı ev uygulaması, başka başlık desteği veya kurulumu kolay paket arıyorsan.
