# Cindy — Claude Code, Codex ve modelleri tek yerel AI ajanında birleştiren istemci

**Repo:** https://github.com/makecindy/cindy · **Dil:** TypeScript · **Lisans:** Apache-2.0 (istemci deposu; sunucu kodu bu repoda değil)

## Ne işe yarar?
Cindy, Electron masaüstü ve Expo/React Native mobil istemcilerinden oluşan; Claude Code ve Codex gibi ajan altyapılarını, modelleri ve araçları tek çalışma alanında birleştirmeyi amaçlayan açık kaynak bir projedir. Görev sırasında model veya ajan altyapısı değiştirme, paralel ajanlarla çalışma ve yerel dosyalarla etkileşim gibi özellikler sunar. Bu repo istemci kodudur; arka uç ayrı ve açık kaynak değil. Yerel ajanlar için “Skip Sign-In” seçeneği var, ancak sunucu tabanlı özellikler bu durumda kullanılamıyor.

## Kullanım alanları
- Claude Code ve Codex’i aynı masaüstü/mobil istemcide kullanmak
- Görev sırasında farklı model ve ajan altyapıları arasında geçiş yapmak
- Ajanları planlama, paralel yürütme ve gözden geçirme adımlarında birleştirmek
- Yerel dosyalar ve oturum açılmış uygulamalar üzerinde ajanla çalışmak
- MCP, beceriler ve zamanlanmış işler aracılığıyla araç/otomasyon bağlamak

## Avantajlar
- Masaüstü ve mobil istemciler ortak TypeScript/pnpm monorepo’sunda geliştiriliyor
- Mevcut Claude Code/Codex planı, kendi API anahtarları veya yerel modellerle çalışma seçenekleri belgelenmiş
- Yerel dosyaların varsayılan olarak bilgisayarda kaldığı belirtiliyor; ürün anlatımında değişiklik inceleme/geri alma özellikleri var
- Apache-2.0 lisansı ticari kullanım ve fork’a izin veriyor
- macOS, Windows ve Linux için masaüstü dağıtım paketleri ve katkı kuralları mevcut

## Dezavantajlar
- Yalnızca istemci açık kaynak; tam yığın self-hosting bu repodan mümkün değil
- Varsayılan uç noktalar Cindy’nin resmi bulut hizmetlerine bağlanıyor; “Skip Sign-In” sunucu özelliklerini devre dışı bırakıyor
- Resmî derlemeler TapDB analitiği gönderiyor (cihaz/OS/sürüm bilgisi hesap ID’siyle ilişkilendiriliyor); oturum açıkken sınırlı heartbeat de var. README sohbet ve dosya içeriğinin analitiğe gönderilmediğini belirtiyor. Telemetry istemeyenler kaynak derlemesinde kapatmalı
- Node.js 22, pnpm 10 ve Git LFS gerekiyor; depo büyük ve masaüstü/mobil araç zinciri karmaşık
- Repo hızlı değişiyor ve açık issue sayısı çok yüksek (API görünümünde 1.906); destek önceliği belirsiz olabilir
- Farklı modeller, hesaplar ve izinler devreye girdiğinden hassas veride kullanmadan önce dış servis ve araç izinlerini doğrulamak gerekir

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **10.952** · Fork: **1.440** · Açık issue/PR: **4.611** · Son push: 2026-12-03 · Son sürüm: **v0.1.155** (2026-12-02)
- Son commit: 23 Ekim 2026 · Yıldız: 3.320 · Açık issue: 1.906 · Son sürüm: v0.1.115 (23 Ekim 2026)
- Değerlendirme: **Çok aktif, erken aşamada** — sık commit ve sürüm yayımlanıyor; yüksek issue sayısı, hızlı ürün değişimi ve ayrı backend uzun vadeli kararlılık değerlendirmesini zorlaştırıyor. Veriler 23 Ekim 2026’da GitHub API’den alındı.

## Best practices
- **Senaryo:** Kişisel geliştirici akışı → **Nasıl kullanılır:** Önce “Skip Sign-In” ile yerel ajanları dene; hangi özelliklerin bulut hesabı istediğini ayrıca değerlendir.
- **Senaryo:** Hassas kod tabanı → **Nasıl kullanılır:** Resmî uç noktaları ve model sağlayıcılarını incele; araç izinlerini sınırla ve değişiklikleri gözden geçirmeden kabul etme.
- **Senaryo:** Telemetry’siz kullanım → **Nasıl kullanılır:** Kaynaktan derlemeyi değerlendir; README’deki TapDB kapatma adımlarını uygula ve build çıktısını doğrula.
- **Senaryo:** Ekip kurulumu → **Nasıl kullanılır:** Node/pnpm/Git LFS sürümlerini sabitle, DCO katkı kuralını izle; bu deponun tek başına self-hosted backend sağlamadığını hesaba kat.

## Alternatifler
- Continue — IDE içinde model ve sağlayıcı seçimini yönetmek istediğinde.
- Open Interpreter veya OpenHands — farklı yerel/uzak ajan yürütme akışları gerektiğinde.
- Claude Code veya Codex’i doğrudan kullanmak — tek bir ajan altyapısı yeterliyse ve ek istemci istemiyorsan.

## Karar özeti
- ✅ **Kullan:** Farklı agent altyapılarını ve modelleri tek masaüstü/mobil çalışma alanında birleştirmek istiyor, bulut ve telemetry tercihlerini kabul ediyorsan.
- ❌ **Kullanma:** Tam self-hosting, sıfır telemetry/harici servis veya olgun ve düşük değişkenlikli kurumsal platform şartsa.
