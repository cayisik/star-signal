# open-voice-cursor — Mac’te sesli komutlarla fare ve klavye kontrolü

**Repo:** https://github.com/voice-cursor/open-voice-cursor · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Open Voice Cursor, Mac'ini sesle veya yazıyla kullandıran bir menü çubuğu uygulamasıdır. İsteğini söylerken ekran görüntüsüne bakar; tıklar, yazar, sürükler ve sayfayı kaydırır. Uygulamalara eklenti kurmak gerekmez. Claude Code, Codex ve Orca oturumlarının durumunu sorup onlara yeni iş de verebilirsin. Kendi API anahtarın veya yerel modelinle çalışır.

## Kullanım alanları
- Bir belgede sesle taslak yazdırmak.
- Uzun sayfayı kaydırıp özetletmek.
- Ellerini kullanmadan uygulamalar arasında gezinmek.
- Kodlama ajanlarının ne yaptığını sesle öğrenmek.

## Avantajlar
- **Her uygulamada dener:** ekran, fare ve klavyeyi doğrudan kullanır.
- **Aracı sunucu yok:** hesap ve telemetri istemez; istek seçtiğin sağlayıcıya gider.
- **İşlem kaydı var:** kullandığı görüntüyü, komutları ve tahmini maliyeti gösterir.
- **Durdurması kolay:** Esc duraklatır, çalışırken sözle düzeltebilirsin; lisans MIT.

## Dezavantajlar
- **Göndermeden veya silmeden önce sormaz:** onay adımı projeden bilerek çıkarılmış; seçenek olarak geri gelmesi [#15](https://github.com/voice-cursor/open-voice-cursor/issues/15)'te tartışılıyor.
- **Cümle bitmeden başlar:** yanlış anlaşılan ilk kısım geri alınamaz bir işlem olabilir.
- **Çoğu model deneysel:** OpenAI ve Anthropic dışındakilere güvenilmemesi öneriliyor; yerel modeller yalnız basit işleri yapabilmiş.
- **Ekran görüntüsü sağlayıcıya gider;** ses için de seçtiğin hizmeti ayrıca kontrol et.
- **Yalnız Apple silicon ve macOS 14+.** Ses dilleri arasında Türkçe belirtilmiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **523** · Fork: **17** · Açık issue/PR: **8** · Son commit: [2026-12-29](https://github.com/voice-cursor/open-voice-cursor/commit/79c28af33db205e584459e06ebed0f4e22886169) · Son sürüm: [v0.3.0](https://github.com/voice-cursor/open-voice-cursor/releases/tag/v0.3.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/voice-cursor/open-voice-cursor)
- Değerlendirme (2026-12-30): **aktif** — 17 Aralık 2026'da açıldı, 0.3.0 yayımlandı. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Boş TextEdit belgesinde tek cümle yazdır ve Esc ile durdurmayı dene.
- **Senaryo:** E-posta → **Nasıl kullanılır:** Uygulamayı açık bırakma; ajan yazsın diye ayrı bir taslak belge kullan, göndermeyi kendin yap.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Tasks ekranındaki tahmini sağlayıcı panelindeki gerçek harcamayla karşılaştır.

## Alternatifler
- **benson** — Riskli işlemden önce onay istiyorsan.
- **opensky** — Tam yerel seçenek ve her tıklamada onay arıyorsan.
- **macOS Sesle Denetim** — Yapay zekâsız, öngörülebilir komutlar yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Mac'te hızlı sesli ekran kontrolünü zararsız işlerde, başında durarak denemek istiyorsan.
- ❌ **Kullanma:** E-posta, ödeme veya silme gibi işlerde zorunlu onay bekliyorsan ya da ekran görüntüsü dışarı çıkamıyorsa.
