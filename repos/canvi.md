# canvi — Tailscale ağında ajanlarla birlikte düzenlenebilen belgeler

**Repo:** https://github.com/sybil-solutions/canvi · **Dil:** JavaScript · **Lisans:** Yok — depoda lisans dosyası bulunmuyor

## Ne işe yarar?
Canvi, ajanların hazırladığı rapor, sunum, tablo, belge ve tasarımları Tailscale ağında ekiple paylaşır. Ajan `canvi publish` ile sayfa yayımlar; insanlar yorum bırakır veya elle düzenler. Yorum, sayfayı hazırlayan ajan oturumuna geri gönderilebilir. Ayrı üyelik yerine Tailscale kimliği kullanılır ve eski sürümler saklanır.

## Kullanım alanları
- Ajanın hazırladığı raporu ekipçe düzeltmek.
- Sunum ve tabloya noktası belli yorum bırakmak.
- Özel ağda ortak beyaz tahta kullanmak.
- Eski rapor sürümünü geri açmak.

## Avantajlar
- **Yorumdan ajana dönüş:** ekran resmi ve mesaj taşımak gerekmiyor.
- **Özel başlangıç:** yayımlanan içerik paylaşmadan başkasına açılmıyor.
- **Birden çok tür:** HTML, belge, tablo, slayt, tasarım ve beyaz tahta destekli.
- **Yedek ve sürüm:** başka makineye doğrulanmış arşiv ve geçmişe dönüş var.

## Dezavantajlar
- **Lisans dosyası yok:** kodu görebilmen yeniden kullanma veya dağıtma izni vermez.
- **Tailscale ve MagicDNS gerekir;** ağ dışındaki müşteriye doğal paylaşım yolu değildir.
- **Sunucu için Linux ve systemd** bekleniyor.
- **Yayımlanan HTML güvenilmez koddur:** yalıtım var, yine de dış CDN erişimi izinli; gizli veri gömme.
- **Bağlantı kesilince geçmiş yeniden oynatılabilir:** yeniden bağlanma hatası açık ([#10](https://github.com/sybil-solutions/canvi/issues/10)).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **272** · Fork: **25** · Açık issue/PR: **16** · Son commit: [2026-12-29](https://github.com/sybil-solutions/canvi/commit/69c23f2a60b9320861bee909de64b6a666a9458d) · Son sürüm: [latest](https://github.com/sybil-solutions/canvi/releases/tag/latest) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/sybil-solutions/canvi)
- Değerlendirme (2026-12-30): **aktif** — 4 Aralık 2026'da açıldı, "latest" etiketiyle dağıtılıyor; performans ve veri alanı PR'ları bekliyor. Belgeler incelendi, sunucu kurulmadı.

## Best practices
- **Senaryo:** Ekip raporu → **Nasıl kullanılır:** Önce bir kişiye yorum yetkisi ver, mesajın doğru ajan oturumuna döndüğünü doğrula.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Tailscale grup yetkisini daralt, ayrılan üyenin erişimini ve eski paylaşımı test et.
- **Senaryo:** Yedek → **Nasıl kullanılır:** `canvi backup` çıktısını yeni klasöre geri yükle; yalnız dosyanın oluşmasına güvenme.

## Alternatifler
- **HedgeDoc** — Ortak Markdown belgesi yetiyorsa.
- **Excalidraw** — Hızlı ortak çizim istiyorsan.
- **html-canvas** — Yalnız HTML taslaklarına yerel yorum bırakacaksan.

## Karar özeti
- ✅ **Kullan:** Ekip Tailscale kullanıyor, ajan çıktısını kişisel ağda birlikte düzeltmek istiyor ve lisans durumunu netleştirebiliyorsa.
- ❌ **Kullanma:** Açık lisanslı ürün bileşeni, herkese açık müşteri bağlantısı veya Windows sunucusu gerekiyorsa.
