# tsrs — TypeScript 7 derleyicisinin Rust portu: daha az bellek, daha hızlı tip denetimi

**Repo:** https://github.com/oxc-project/tsrs · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
TypeScript 7'nin (Go ile yazılmış `tsgo`) **fonksiyon fonksiyon Rust portu**; `tsc` ve dil sunucusu için bırakıp-çalıştır (drop-in) bir yedek olmayı hedefliyor. Varsayılan modda sabitlenmiş TypeScript derleyicisinin checker davranışını koruyor; `--fast` ile checker sayısını makineye göre uyarlıyor, işleri grupluyor, ek önbellek ve bellek optimizasyonları açıyor. Hedef, TypeScript 7.1'e karşı **%100 uyum**; şu an 0.22.0 ile beta seviyesinde ve npm'de platforma özel ikili paketler + `@tsrs/wasm` (WASI) olarak yayınlanıyor. Cloudflare'in TypeScript Rust portu duyurusunun parçası.

**Kurulum notu.** [Cargo.toml](https://github.com/oxc-project/tsrs/blob/4e307f246f634e98c889986465310f01d170c760/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Rust 1.100`. Bağımlılık bildiriminde `criterion2`, `base64`, `rustc-hash`, `indexmap` ve `hashbrown` yer alıyor. Paketin tanımladığı betikler arasında `build:dev`, `lint`, `lint:source` ve `lint:rust` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

## Kullanım alanları
- CI'da `tsc --noEmit` yerine daha hızlı/az bellekli tip denetimi.
- Büyük monorepo'larda tip denetim süresini ve RAM tepe noktasını düşürmek.
- Editör/dil sunucusu tarafında hızlı tanılama (LSP hedefi).
- WebAssembly ile tarayıcıda/kenarda TypeScript derleme (`@tsrs/wasm`).
- TypeScript 7'ye geçiş öncesi performans kıyaslaması (aynı tanılamaları üretiyor mu?).
- Go derleyicisine alternatif, bellek güvenli bir uygulama üzerinde araştırma/katkı.

## Avantajlar
- **Güçlü uyum kanıtı:** beta doğrulamasında 13.700 hata, 12.998 `.types`/`.symbols`, 13.626 JS/declaration baseline'ı, source map kayıtları Go ve kanonik checker geçmişinde eşleşiyor; top-repo uyum testi 1.000 popüler TS deposunda çalışıyor.
- **Performans odağı:** `--fast` ile uyarlanabilir checker sayısı, lazy member'lar, ek önbellekler; benchmark'ta tsrs/tsrs --fast ile TypeScript 7.1 beta'nın süre ve tepe bellek karşılaştırması yayınlanıyor.
- **Olgun mühendislik:** 2.070 commit, 586 birleşmiş PR, 13 katkıcı, 8 sürüm; CI'da tam karşılaştırma, Fourslash kapısı, platform paketleri.
- **Kolay kullanım:** `pnpm add -D tsrs`, `pnpm exec tsrs --noEmit --fast`; npm paketleri işletim sistemi/CPU'ya göre yalnızca eşleşeni kuruyor.
- **WASM ve API:** `@tsrs/wasm` ile Node 22+/tarayıcı; JavaScript API ve `tsrs-lint` launcher'ı.
- **Apache-2.0 ve oxc ekosistemi; açık yol haritası ve durum günlüğü.**

## Dezavantajlar
- **Henüz %100 uyum yok:** 0.22.0, TypeScript 7.1 **beta**'ya sabitlenmiş; bilinen boşluklar `COMPATIBILITY.md`'de. Sürüm yükseldikçe tanılama farkları çıkabilir; "drop-in" bugün tam garanti değil.
- **`--fast` tanılamaları değiştirebilir:** varsayılan moddan farklı tanılamalar/exit code ve incremental cache geçersizleşmesi mümkün; CI'da hangi modun kullanıldığı net olmalı.
- **Erken sürüm:** 1.0 öncesi; API/CLI ve performans davranışı değişebilir. Üretimde sürüm pinlemek gerekir.
- **TypeScript'e bağımlı:** hedef sürüm beta; upstream değişince port bakımı yoğun (112 commit'lik kaynak yükseltme günlüğü). TypeScript ekosisteminin tüm özelliklerini (ör. bazı emit/LSP yüzeyleri) kapsamayabilir.
- **Platform sınırları:** native paketler belirli OS/arch/libc ile sınırlı; WASM tek iş parçacıklı ve WASI Preview 1.
- **Repo büyük (42 MB) ve gürültülü:** 2 bin commit, hızlı hareket; katkı için Go derleyicisi bilgisi ve ağır test altyapısı gerekir.
- **Ölçüm bağımsızlığı:** performans grafiği projenin kendi benchmark'ı; kendi kod tabanınızda ölçmeden karar vermeyin.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **3.794** · Fork: **98** · Açık issue/PR: **126** · Son commit: **2026-12-21** · Son sürüm: **v7.1.0** (2026-12-18) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21, son push 2026-12-22 ve son sürüm v7.1.0 (2026-12-18) ile haftalık sürüm temposu sürüyor.

## Best practices
- **Senaryo:** CI'da hız → **Nasıl kullanılır:** Önce `tsrs --noEmit` (varsayılan, TypeScript davranışı), sonra `--fast` ile süre/bellek ölçün; tanılama farkı çıkarsa fast'i yalnızca güvenli projelerde kullanın ve iki modu ayrı job'larda çalıştırın.
- **Senaryo:** Geçiş doğrulaması → **Nasıl kullanılır:** Aynı commit'te `tsc` ve `tsrs` çıktısını diff'leyin; `--pretty false` ile tanılamaları normalize edin; exit code ve hata sırasını karşılaştırın.
- **Senaryo:** Monorepo → **Nasıl kullanılır:** `--fast` ve `TSRS_FAST=1`i sabitleyin; incremental cache'i CI'da ayrı tutun (mod değişince geçersiz); bellek limitini gözlemleyin.
- **Senaryo:** Tarayıcı/WASM → **Nasıl kullanılır:** `@tsrs/wasm` ile `tsc()` API'sini kullanın; tek iş parçacıklı olduğunu ve WASI Preview 1 hedefini hesaba katın.
- **Senaryo:** Sürüm yönetimi → **Nasıl kullanılır:** `tsrs`yi tam sürüme pinleyin; `COMPATIBILITY.md` ve sürüm notlarını okuyun; TypeScript hedef sürümü değiştiğinde uyum testlerini yeniden çalıştırın.

**Uygulama örneği.** Aynı TypeScript projesinde bilinen bir tür hatasını koruyarak iki derleyiciyi karşılaştırın. Hata kodu, dosya konumu ve çıkış durumunu eşleştirdikten sonra süreyi ölçün. Eksik dosya tarayan bir çalıştırma hızlı görünebilir.

İlgili kaynak — [Cargo.toml](https://github.com/oxc-project/tsrs/blob/4e307f246f634e98c889986465310f01d170c760/Cargo.toml).

## Alternatifler
- **TypeScript 7 / tsgo (Go)** — resmî hızlı derleyici; tsrs'in referansı, bugün daha olgun.
- **TypeScript 5.x (JS)** — en geniş ekosistem/uyumluluk; daha yavaş ve daha çok bellek.
- **swc** — hızlı TS/JS transpile; tip denetimi yapmaz.
- **esbuild** — çok hızlı bundle/transpile; tip denetimi yok.
- **oxlint** — oxc'nin lint aracı; tip denetimi değil, tamamlayıcı.
- **Bun/Deno yerleşik transpile** — hızlı çalıştırma; derin tip denetimi için tsc gerekir.

## Karar özeti
- ✅ **Kullan:** Büyük TS monorepo'sunda CI süresi/RAM'i düşürmek istiyorsan; TypeScript 7 beta ile uyumu test etmeye hazırsan; WASM'de TS derleme ihtiyacın varsa; oxc/Rust ekosistemine katkı vereceksen.
- ❌ **Kullanma:** %100 üretim uyumluluğu ve kararlı API şartsa; tanılama farkı kabul edilemiyorsa; eski TypeScript sürümlerine bağlıysan; bağımsız doğrulanmış benchmark olmadan karar veremiyorsan; sürüm pinlemeden otomatik güncelleme yapacaksan.
