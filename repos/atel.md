# atel — Ajan oturumlarını proje bazında SQLite’a kaydeden araç

**Repo:** https://github.com/grahamhelton/atel · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
atel, kodlama ajanının ne yaptığını proje klasöründeki SQLite dosyasına kaydeder. Pi, omp ve Codex'in bildirdiği istem, araç çağrısı, sonuç ve model kullanımını saklar. Oturum kapandıktan sonra zaman çizelgesine bakabilir, başarısız komutu bulabilir veya tekrarlanan işi betiğe dönüştürebilirsin. Bulut hesabı gerekmez.

## Kullanım alanları
- Derlemeden hemen önce yapılan değişikliği bulmak.
- Ajanın kullandığı araç parametrelerini incelemek.
- Sürekli aynı hatayı yapan talimatı düzeltmek.
- Güvenlik deneyinin yerel kaydını tutmak.

## Avantajlar
- **Yerel dosya:** veri proje içinde `.atel` klasöründe.
- **Olaylar eşleşir:** araç girdisi ve sonucu birlikte okunabilir.
- **Git'e karışmaz:** kurulum klasörü `.gitignore` listesine ekliyor.
- **İnceleme kapsamı sabitlenebilir;** lisans MIT.

## Dezavantajlar
- **Sırları olduğu gibi kaydedebilir:** istem, kaynak ve parola maskelenmiyor.
- **Eski kayıt silinmiyor:** disk ve gizlilik için takvimi sen belirlemelisin.
- **Tam bilgisayar kaydı değildir:** ajan bildirmediği eylemi atel de göremez.
- **Windows doğrudan desteklenmiyor** (#8); Go 1.25.8+ gerekir.
- **Birden çok omp oturumu iyi ayrılmayabilir** (#7); bakım 15 Aralık'ta durmuş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **254** · Fork: **29** · Açık issue/PR: **6** · Son commit: [2026-12-15](https://github.com/grahamhelton/atel/commit/ea29a4fff812169c3843ebdc605c0f29469c4d1e) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/grahamhelton/atel)
- Değerlendirme (2026-12-30): **durgun** — 12 Aralık 2026'da açıldı, sürüm yok. Belgeler ve kayıtlar incelendi, ajan kaydı alınmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Sahte proje ve sırla dene, `atel timeline` içinde gerçek araç olayını gör.
- **Senaryo:** Hata inceleme → **Nasıl kullanılır:** Başarısız komuttan önceki üç aracı bul; aynı işi küçük betikle tekrarla.
- **Senaryo:** Saklama → **Nasıl kullanılır:** `.atel` klasörünü bulut yedeğinden çıkar, veritabanını haftalık sil veya şifreli arşivle.

## Alternatifler
- **claude-show-your-work** — Claude oturumunu insanların okuyacağı kayda çevireceksen.
- **Langfuse** — Ekip için panel ve uygulama izleme istiyorsan.
- **Git geçmişi** — Yalnız kaydedilmiş dosya farkı yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Pi, omp veya Codex oturumlarını yerelde inceleyip gizli veri saklamayı kendin yöneteceksen.
- ❌ **Kullanma:** Otomatik maskeleme, tam denetim kaydı veya Windows desteği gerekiyorsa.
