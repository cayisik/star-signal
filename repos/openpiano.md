# OpenPiano — MIDI dosyalarını tarayıcıda üç boyutlu piyanoda çalan oynatıcı

**Repo:** https://github.com/qiao/openpiano · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
OpenPiano, MIDI dosyasındaki notaları 3B piyanoda çalan ellerle gösterir. Tarayıcıda açılır ve içinde 332 eser vardır. Kendi MIDI dosyanı yükleyebilir, sonucu bilgisayarında 4K videoya çevirebilirsin.

## Kullanım alanları
- Parçadaki tuş sırasını izlemek.
- Müzik kanalı için piyano videosu üretmek.
- Kendi bestesini görsel olarak dinletmek.
- MIDI ve 3B el hareketi üzerinde çalışmak.

## Avantajlar
- **Hazır arşiv:** 332 eserle dosya aramadan başlanıyor.
- **Video yerelde hazırlanıyor:** 4K çıktı WebCodecs ile tarayıcıda işleniyor.
- **Ajan bağlantısı:** sekiz MCP aracı parça ve sahneyi yönetebiliyor.
- **Açık kod:** MIT lisansıyla değiştirilebilir.

## Dezavantajlar
- **Parmak numarası öğretmen önerisi değil:** hareketler hesaplanıyor; yanlış veya rahatsız parmak seçebilir (#7).
- **Bazı el pozları bozuk olabilir:** parmak ucunun geriye gitmesini düzelten istek henüz birleşmemiş ([PR #9](https://github.com/qiao/openpiano/pull/9)).
- **Canlı piyano desteği eksik:** tuşları anlık gösterme bekliyor (PR #2), MIDI çıkışı da yok (#6).
- **Güncel tarayıcı ve ekran kartı gerekir;** WebGL 2 ile 4K kayıt eski bilgisayarı zorlar.
- **Sürüm yayımlanmamış:** geliştirme için Node 22.12+ ve pnpm 10 gerekiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **184** · Fork: **28** · Açık issue/PR: **5** · Son commit: [2026-12-18](https://github.com/qiao/openpiano/commit/e868211014a4e4963b6491fc2f164488f46d2d39) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/qiao/openpiano)
- Değerlendirme (2026-12-30): **etkin** — son değişiklik 18 Aralık 2026'da, resmî sürüm yok. Belgeler ve kayıtlar incelendi, video dışa aktarılmadı.

## Best practices
- **Senaryo:** Öğrenme → **Nasıl kullanılır:** Önce yavaş hızda tuşları izle, parmak numarasını nota veya öğretmenle doğrula.
- **Senaryo:** Video → **Nasıl kullanılır:** Uzun 4K çıktıdan önce 10 saniyelik 1080p örnekte ses ve görüntüyü kontrol et.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Beste ve MIDI düzenlemesinin kullanım hakkını ayrı ayrı araştır.

## Alternatifler
- **Synthesia** — Bağlı piyanoyla etkileşimli ders istiyorsan.
- **MuseScore** — Asıl ihtiyacın nota yazmak ve düzenlemekse.
- **MIDIVisualizer** — Eller yerine düşen notalarla hızlı video yeterliyse.

## Karar özeti
- ✅ **Kullan:** MIDI parçasını gerçeğe yakın el görüntüsüyle izlemek veya videoya çevirmek istiyorsan.
- ❌ **Kullanma:** Doğru parmak eğitimi, canlı piyano veya MIDI çıkışı temel ihtiyacınsa.
