# craft-anything — Bir site, uygulama veya oyunu inceleyip kendi temiz-oda (clean room) kopyasını yapay zekâ kodlama ajanına ürettiren, Rust ile yazılmış açık kaynak masaüstü uygulaması ve CLI/MCP motoru

**Repo:** https://github.com/storytold/craft-anything · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Craft Anything bir hedefi (web sitesi, masaüstü/telefon uygulaması, oyun veya dosya) işaret edip "bunu yeniden yap" dediğinizde dört aşamalı işler: **İncele → İnşa et → Karşılaştır → Hazır**. İnceleme aşamasında gerçek araçlar hedefi inceler (sayfalar her genişlikte, kod, dosyalar, oyun kendi kendini testi); inşa aşamasında bilgisayarınızda kurulu bir kodlama ajanı (öncelikli olarak Claude Code) istediğiniz dil/çerçevede yeni projeyi yazar; karşılaştırma aşaması çıktıyı orijinalle liste halinde kıyaslar ve farkları gidermek için turlar tekrarlanır. Motor saf Rust'tır (320 araç; egui masaüstü uygulaması, CLI ve MCP sunucusu aynı motoru paylaşır, bazı parçalar WebAssembly olarak tarayıcıda da çalışır). Varsayılan **Clean room** modunda orijinalin içi okunmaz — yalnızca ziyaretçi gözüyle görülenler (ekran görüntüleri, görünür metin, ölçülen yerleşim, renk/font/aralıklar) kullanılır; **Deep** modu kendi yazılımınız için kodu/dosyaları (yerleşik motorlar ve kuruluysa Ghidra ile) okur. Kurulum: `cargo run --release -p craft-anything` veya sürüm sayfasından macOS/Windows/Linux/FreeBSD kurulum dosyaları (Rust 1.97+ gerekir).

## Kullanım alanları
- Bir web sitesini clean-room yöntemle (kaynağa bakmadan, yalnızca görünür davranıştan) yeniden üretmek ve sayfa sayfa benzerlik kontrolü yaptırmak
- Bir oyunun oynanışını (Unity/Unreal/Godot veya Rust) yeniden inşa edip oynanabilir sürümü hemen denemek
- Kendi (veya inceleme izniniz olan) bir programı Deep modda analiz etmek: fonksiyonlar, stringler, pseudo-C, disassembly, çağrı grafikleri ve kanıt kayıtlarıyla
- Masaüstü uygulamasını yalnızca inceletmek ("Just look inside") — inşa etmeden sorular sormak
- Kendi kodlama ajanınla Craft Anything'in 320 aracını CLI/MCP üzerinden sürmek: `craft-anything-cli rebuild https://... "..."` veya `craft-anything-cli mcp`
- İnceleme sonuçlarını kanıt (evidence) kayıtları olarak güven/kapsam/sınırlılıklarıyla birlikte almak

## Avantajlar
- Uçtan uca döngü: incele → inşa et → karşılaştır → düzelt; tahmin değil, her fark listelenip mesafe ölçülüyor (sitelerde üç ekran genişliğinde karşılaştırma)
- Clean room varsayılanı: orijinalin kodu/kaynağı okunmadan üretim — telif ve tersine mühendislik riski açısından bilinçli bir tasarım tercihi
- Tek motor, üç arayüz: masaüstü uygulama (Simple/Advanced), CLI ve MCP sunucusu; AI olmadan da inceleme yapılabiliyor
- Kendi ajanınızı kullanır: Claude Code kendi hesabınızla çalışır, Craft Anything hesabınızı görmez; Copilot/Grok/Kimi gibi ACP ajanları da destekleniyor
- Geniş platform/hedef kapsama: native, .NET, Java, Android, Apple, Electron/JS, web, firmware, veritabanı, oyun dosyaları; imzalı/notarize edilmiş kurulumlar
- Açık lisans (API kaydı Apache-2.0; README rozeti MIT OR Apache-2.0 diyor) ve çok dilli README (Türkçe dahil)

## Dezavantajlar
- **Erken alpha:** README'nin kendisi "early alpha" diyor; bazı motor araçları yalnızca temsili (stand-in) hedeflerle test edilmiş, app/oyun davranış kontrolleri kısmen hazır, bazı ajan adaptörleri (örn. Codex) gerçek kurulumda doğrulanmamış
- **Bağımsız ajan şart:** İnşa için bilgisayarınızda giriş yapılmış bir kodlama ajanı (Claude Code vb.) gerekir; abonelik/API maliyeti Craft Anything'e değil size ait ve `doctor` eksikleri gösterir
- **Güvenlik yüzeyi:** Bağımlılık kurulumu (`npm`, `cargo` vb.) sizin makinenizde kod çalıştırır; araç onayına "hep izin ver" demek güvenilen projelerde bile riskli (README bunu açıkça uyarıyor)
- **Hukuk/etetik gri alan:** Clean room kuralı Craft Anything'in sunduğu bir kısıttır, işletim sistemi kum havuzu değildir; logo/fotoğraf/metin kopyalanmaması ajana söyleniyor ama nihai sorumluluk sizde — toplulukta "AI clean-room kopyaları yasal mı?" tartışması da var
- **Devasa kapsam, bakım yükü:** 320 araç, 714 açık issue ve ~7 haftada 54 bin yıldız; viral ilgi sonrası yanıt kalitesi ve alpha kararlılığı izlenmeli
- **Yüksek giriş eşiği:** Rust 1.97+ (kaynak derlemede), Debian/Ubuntu'da çok sayıda sistem paketi; Deep modda Ghidra gibi harici araçlar ayrıca kurulur

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **54.787** · Fork: **10.742** · Açık issue/PR: **683** · Son commit: **2026-12-22** · Son sürüm: **v0.7.0** (2026-12-08) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-22, son sürüm v0.7.0 (2026-12-08); 31 Ekim 2026'dan beri 7 haftada 54.787 yıldız, 683 açık issue birikmiş.

## Best practices
- **Küçük hedefle pilot:** Önce tek sayfalık bir site veya basit bir oyunu (ör. yılan oyunu) Clean room modunda başlatın → karşılaştırma listesini okuyun → farkları tek tek onaylayın. Büyük hedefe ilk denemede Deep ile girmeyin.
- **Ajanı önce hazırlayın:** `craft-anything-cli doctor` çalıştırıp eksik ajan/motoru görün → Claude Code girişinin çalıştığını doğrulayın; sonra `rebuild` komutunu terminalden deneyin.
- **`npm`'e toplu izin vermeyin:** Bağımlılık kurulumlarında komut onaylarını tek tek gözden geçirin; güvenmediğiniz paketlerde `npm install --ignore-scripts` kullanın.
- **İncelemesiz inşa istemeyin:** Sonucu "kanıt kayıtlarına" (evidence) bakarak doğrulayın — her cevabın güven/kapsam bilgisi var; uyuşmayanları "Checks" listesinde görün.
- **CLI/MCP ile otomasyon:** Kendi ajanınıza `craft-anything-cli setup` ile bağlayın; tekrarlı incelemeleri `mcp` sunucusu üzerinden ajana yaptırın.

## Alternatifler
- **Claude Code / Codex (doğrudan)** — yalnızca kod yazdırmak yeterliyse; inceleme+karşılaştırma döngüsüne gerek yoksa katmansız çalışın
- **v0 / Lovable / Replit Agent** — yalnızca web sitesi kopyası istiyorsanız ve tarayıcıda çalışan hazır hizmet yeterliyse (kapalı kaynak, abonelikli)
- **Ghidra (tek başına)** — yalnızca tersine mühendislik/analiz yapacaksanız; inşa aşamasını siz üstleniyorsanız
- **jadx / ILSpy vb.** — tekil platformda (Android/.NET) kod okuma yeterliyse, tüm motoru kurmadan

## Karar özeti
- ✅ **Kullan:** Bir site/uygulama/oyunun nasıl çalıştığını anlamak ve clean-room kopyasını kendi kodlama ajanınla üretmek istiyorsan; incelemeyi kanıtlarla, karşılaştırmayı ölçerek yapmak istiyorsan; CLI/MCP üzerinden kendi ajanına inceleme motoru sunmak istiyorsan.
- ❌ **Kullanma:** Üretime hazır, stabil bir araç arıyorsan (erken alpha); bilgisayarında giriş yapılmış bir kodlama ajanın yoksa veya ajan aboneliği maliyetini üstlenmek istemiyorsan; incelemeye iznin olmayan bir yazılımı Deep modda analiz edeceksen; yalnızca basit bir şablon/site kopyası için tam bir tersine mühendislik motoru gereksizse.
