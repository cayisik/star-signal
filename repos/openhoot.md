# OpenHoot — Mac’te İngilizce ve Çince çevrimdışı dikte

**Repo:** https://github.com/etoilee-ai/openhoot · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
OpenHoot, Mac'te konuşmanı doğrudan imlecin bulunduğu yere yazan dikte uygulamasıdır. Sağ Option tuşuna basıp konuşursun. Arayüzde İngilizce ve Çince dikte seçilir. Yazıya çevirme yerelde çalışır; isteğe bağlı bulut düzeltmesi yanlış isimleri onarmayı dener.

## Kullanım alanları
- E-posta veya notu sesle yazmak.
- Çince konuşmada İngilizce ürün adı kullanmak.
- Görüşmenin iki tarafını izinle kaydetmek.
- Dağınık sözlü notu noktalamak.

## Avantajlar
- **Her uygulamada yazabilir:** metin etkin alana ekleniyor.
- **İnternetsiz yol var:** model indikten sonra hesap olmadan dikte yapılabiliyor.
- **Hızlı geri alma:** otomatik düzeltmeden sonra beş saniyelik Undo sunuluyor.
- **Intel de unutulmamış:** iki işlemci türü için ayrı paket var.

## Dezavantajlar
- **Türkçe dikte yok:** seçenekler İngilizce ve Çince.
- **Bulut düzeltmesi varsayılan açık:** Codex bağlıysa kaydın tamamı ve taslak OpenAI'a gidebilir; kapatmak için `Enable proofreading` ayarını kaldır.
- **Kullanım paylaşımı önceden işaretli:** istemiyorsan ilk kurulumda kutuyu temizle.
- **Yanlış alana yapıştırabilir:** uygulama değiştirir veya parola alanına geçersen metin oraya gidebilir.
- **Üç geniş izin istiyor:** yalnız dikte için bile ekran ve sistem sesi izni kurulumda yer alıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **115** · Fork: **2** · Açık issue/PR: **8** · Son commit: [2026-12-30](https://github.com/etoilee-ai/openhoot/commit/64399bc7e45fb42248bc7c284e6721f921c2618f) · Son sürüm: [v2026.12.99](https://github.com/etoilee-ai/openhoot/releases/tag/v2026.12.99) (2026-12-25) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/etoilee-ai/openhoot)
- Değerlendirme (2026-12-30): **etkin** — v2026.12.99 yayımlanmış, son değişiklik 30 Aralık 2026'da. Belgeler incelendi, sesle yazı denenmedi.

## Best practices
- **Senaryo:** Gizli kullanım → **Nasıl kullanılır:** İlk dikteden önce bulut düzeltmesini ve kullanım paylaşımını kapat.
- **Senaryo:** İlk sınama → **Nasıl kullanılır:** Boş TextEdit belgesinde konuş, metin gelene kadar imleci değiştirme.
- **Senaryo:** Görüşme → **Nasıl kullanılır:** Katılanlardan izin al ve kısa kayıtta `You` ile `Them` ayrımını kontrol et.

## Alternatifler
- **macOS Dikte** — Türkçe gerekiyor ve yerleşik özellik yeterliyse.
- **MacWhisper** — Var olan ses dosyasını yazıya çevirmek istiyorsan.
- **VoiceInk** — Mac'te başka bir yerel dikte uygulamasıyla karşılaştıracaksan.

## Karar özeti
- ✅ **Kullan:** Mac'te İngilizce veya Çince yazdırıyor ve gizlilik ayarlarını baştan düzenleyeceksen.
- ❌ **Kullanma:** Türkçe gerekiyorsa veya ekran ve ses izinlerini veremiyorsan.
