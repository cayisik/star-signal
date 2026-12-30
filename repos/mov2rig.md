# mov2rig — Videodaki hareketleri karakter iskeletine aktarma

**Repo:** https://github.com/dextune/mov2rig · **Dil:** Python · **Lisans:** MIT (çekirdek); Blender bağdaştırıcısı GPL-3.0-or-later

## Ne işe yarar?
MOV2RIG, videodaki insan hareketini 3B karakterin iskeletine aktaran araçtır. Kişi başına 33 vücut noktasını izler, seçilen hareketi robota veya insansı modele uygular ve sonucu asıl videoyla yan yana gösterir. Ajan şüpheli bölümleri işaretleyebilir. Çıktı MP4 veya internetsiz açılan HTML oynatıcı olarak alınabilir.

## Kullanım alanları
- Dans videosunu oyun karakterinde denemek.
- İki kişinin hareketini ayrı izlemek.
- Elle canlandırmadan önce referans hazırlamak.
- Robot hareketi için insan videosunu incelemek.

## Avantajlar
- **Hata bölümünü ayırır:** belirsiz takip bütün klibi baştan yaptırmadan yeniden denenebiliyor.
- **Ayak ve gövde kontrolü:** kayma, ani dönüş ve kolun gövdeye girmesi ölçülüyor.
- **Başarısız örnekler de var:** kolay klipler yanında zor geçişler gösteriliyor.
- **Karakter ve kaynak yan yana** çevrimdışı oynatılabiliyor.

## Dezavantajlar
- **Kişiler karışabilir:** örtüşen dansçılarda takip numarasını gözle düzeltmelisin.
- **Tek kamera derinliği tahmindir;** gerçek ölçü veya yaralanma analizi yapmaz.
- **El ve parmak ayrıntısı sınırlı:** 33 noktayla ince hareketi tamamen yakalamaz.
- **Lisanslar parçalı:** Blender bölümü GPL; örnek müzik, model ve videonun koşulları ayrı.
- **Sürüm yok ve bakım durmuş:** son değişiklik 21 Aralık; Python kurulumunu sabitlemelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **227** · Fork: **26** · Açık issue/PR: **1** · Son commit: [2026-12-21](https://github.com/dextune/mov2rig/commit/281a6af68d2d57ccc6634e59f1d495ce6e43113b) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/dextune/mov2rig)
- Değerlendirme (2026-12-30): **durgun, kullanılabilir** — 13 Aralık 2026'da açıldı. Lisans isteği kaydı açık olsa da depoda MIT bilgisi bulunuyor. Belgeler incelendi, hareket aktarılmadı.

## Best practices
- **Senaryo:** İlk video → **Nasıl kullanılır:** Tek kişi, bütün vücut, sabit kamera ve düz arka planla 5 saniyelik klip kullan.
- **Senaryo:** Kontrol → **Nasıl kullanılır:** `take/qa.json` işaretlerini, ayak temasını ve geçiş anındaki kişi numarasını izle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Videodaki kişiden izin al, model ve müziğin ayrı lisansını proje klasörüne ekle.

## Alternatifler
- **MediaPipe Pose** — Yalnız vücut noktalarını alıp kendi aracını yazacaksan.
- **Mixamo** — Videoya gerek olmadan hazır hareket yetiyorsa.
- **Blender** — Son düzeltmeyi elle yapacaksan.

## Karar özeti
- ✅ **Kullan:** Kısa ve net performansı karaktere aktarıp sorunlu kareleri gözle düzeltmek istiyorsan.
- ❌ **Kullanma:** Kalabalık sahnede hatasız takip, sağlık ölçümü veya otomatik üretim onayı gerekiyorsa.
