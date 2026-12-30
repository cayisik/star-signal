# DiskShelf — Windows’ta disk kullanımını karşılaştıran ve dosya düzenlemeyi kolaylaştıran araç

**Repo:** https://github.com/shark2385/DiskShelf · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
DiskShelf, Windows'ta diski dolduran klasörleri gösteren ve dosyaları önizlemeyle düzenleyen uygulamadır. İki taramayı karşılaştırıp nerenin büyüdüğünü bulur. Büyük dosyaları, kopyaları ve düşük alan uyarılarını da listeler. Tarama dosya silmez; değişiklik için onay ister.

## Kullanım alanları
- Dolan diskte büyük klasörü bulmak.
- İndirilenler klasörünü kurallarla ayırmak.
- Doğrulanmış kopya dosyaları incelemek.
- Dosyayı başka diske kontrol ederek kopyalamak.

## Avantajlar
- **Önce gösterir:** toplu taşıma ve ad değişikliği uygulanmadan görülüyor.
- **Artışı karşılaştırır:** iki tarama arasındaki büyüme bulunabiliyor.
- **Kaynağı korur:** `Verified Copy` hedefi doğrularken eski dosyayı yerinde bırakıyor.
- **Raporu gizler:** CSV ve JSON çıktısında kişisel yolları örtme varsayılan açık.

## Dezavantajlar
- **Yükleyici imzasız:** Windows uyarı verebilir; indirdiğin dosyanın SHA256 özetini karşılaştır.
- **Karantina yer açmaz:** aynı diskte bekleyen dosya alan kaplamaya devam eder, kalıcı silme de yok.
- **Tahmin sınırlı:** Disk Weather en az beş farklı gün ve 84 saatlik veri ister; disk arızasını tahmin etmez.
- **Kapalıyken tarama yok:** zamanlanmış iş uygulama tamamen kapanınca duruyor.
- **Windows 10 ve büyük disk belirsiz:** uyumluluk (#8) ve milyonlarca dosyada bellek kullanımı (#7) soruları açık.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **113** · Fork: **9** · Açık issue/PR: **5** · Son commit: [2026-12-19](https://github.com/shark2385/DiskShelf/commit/97748ca82b7b22dbfa6dc4868ef3eba5a2121d38) · Son sürüm: yok · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/shark2385/DiskShelf)
- Değerlendirme (2026-12-30): **durgun** — v1.0.3 indirilebiliyor, son değişiklik 19 Aralık 2026'da. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk tarama → **Nasıl kullanılır:** `Ctrl+O` ile yalnız İndirilenler klasörünü seç, süreyi ve belleği izle.
- **Senaryo:** Yer açma → **Nasıl kullanılır:** Karantinaya güvenmeden dosyayı doğrulanmış yedeğe al, sonra Windows'ta kendin sil.
- **Senaryo:** Kaldırma → **Nasıl kullanılır:** Uygulamayı silmeden önce karantinadaki gerekli dosyaları geri yükle.

## Alternatifler
- **WizTree** — NTFS diskte büyük dosyayı hızlı bulmak istiyorsan.
- **WinDirStat** — Uzun süredir kullanılan açık kaynak disk haritası yeterliyse.
- **dupeGuru** — Asıl işin yalnız kopya dosyaları ayırmaksa.

## Karar özeti
- ✅ **Kullan:** Windows'ta alan artışını izleyip taşıma işlerini tek tek onaylamak istiyorsan.
- ❌ **Kullanma:** İmzalı kurulum, tek tuşla kalıcı temizlik veya uygulama kapalıyken tarama gerekiyorsa.
