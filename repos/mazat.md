# mazat — oyunlar için iskeletli VRM karakter düzenleyicisi

**Repo:** https://github.com/maravillalabs/mazat · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Mazat ile Chibi, Anime veya PS2 tarzında karakter oluşturabilirsiniz. Düzenlenebilir projeyi JSON olarak saklar, oyun motoruna aktarılacak modeli VRM olarak dışa aktarır.

## Kullanım alanları
- NPC çeşitleri oluşturma
- Kostüm renklerini karşılaştırma
- Oyun kamerasında siluet testi
- Animasyon için karakter hazırlama

## Avantajlar
- Tarayıcıda açılır.
- Hazır saç ve giysi seçenekleri var.
- Ajanlar kayıtlı projeyi düzenleyebilir.
- Üretilen karakterler ticari işlerde telifsiz kullanılabilir.

## Dezavantajlar
- Yerel paket Python 3.10+ ister.
- Hedef motor VRM okuyabilmeli.
- İçe aktarılan varlıkların lisansları ayrıdır.
- Hazır stiller gerçekçi portreler için sınırlı.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **219** · Fork: **52** · Açık issue/PR: **0** · Son commit: [2026-12-26](https://github.com/maravillalabs/mazat/commit/91e679805854b8dcedc979b9d135e12edffd2e92) · Son sürüm: [studio-91e679805854](https://github.com/maravillalabs/mazat/releases/tag/studio-91e679805854) (2026-12-26) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/maravillalabs/mazat)
- Değerlendirme (2026-12-28): Aktif. Studio paketleri sık yayımlanıyor.

## Best practices
- **Senaryo:** Kostüm → **Nasıl kullanılır:** Aynı ışıkta iki paleti karşılaştırın.
- **Senaryo:** Teslim → **Nasıl kullanılır:** VRM yanında .avatar.json dosyasını saklayın.
- **Senaryo:** Oyun → **Nasıl kullanılır:** Canopy Walk içinde uzaktan saç ve omuz çizgisini kontrol edin.

## Alternatifler
- **VRoid Studio** — anime saçını ayrıntılı biçimlendirmek için.
- **Blender** — özgün geometri modellemek için.

## Karar özeti
- ✅ **Kullan:** Aynı karakterin farklı görünümlerini hızla deneyecekseniz.
- ❌ **Kullanma:** Özel yüz topolojisini elle oluşturmanız gerekiyorsa.
