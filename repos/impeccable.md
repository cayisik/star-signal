# impeccable — ajan için tasarım sözlüğü: `polish`, `bolder`, `critique`, `audit` komutlarıyla AI slop'u ship öncesi yakalayan araç

**Repo:** https://github.com/pbakaus/impeccable · **Dil:** Rust (+JS/TS) · **Lisans:** Apache-2.0

## Ne işe yarar?
Kodlama ajanlarına tasarım dili kazandıran bir komut seti. `npx impeccable install` ile projenin köküne kuruluyor, ajan yeniden yüklenince `/impeccable init` çalıştırılıyor. Sonrasında `polish` ve `bolder` ile yönlendirme, `critique` ve `audit` ile gözden geçirme yapılıyor. Amaç, "AI slop" denilen jenerik üretimi ship edilmeden önce yakalamak. Claude Code, Cursor, Codex, Copilot, Devin, Replit, Gemini CLI, OpenCode, Kiro, Trae, Qoder, Pi, Hermes Agent, **DeepSeek Harness** ve daha fazlasıyla çalışıyor.

## Kullanım alanları
- Mevcut arayüzü "daha profesyonel" hale getirmek için ajanı yönlendirmek (`polish`).
- Fazla muhafazakâr bir tasarımı cesaretlendirmek (`bolder`).
- Ship öncesi eleştirel gözden geçirme (`critique`) ve kural tabanlı denetim (`audit`).
- Farklı ajanlarda tutarlı tasarım standardı uygulamak.
- Tasarım geri bildirimini tekrar edilebilir komutlara çevirmek.
- Üretilen arayüzü "jenerik AI çıktısı mı?" diye hızlıca süzmek.

## Avantajlar
- **En geniş ajan desteği:** listede DeepSeek Harness dahil 20'ye yakın araç var; aynı sözlük her yerde çalışıyor.
- **Sürüm disiplini:** 93 release, son sürüm `skill-v4.8.0` (26 Ekim 2026) — sürümlü kurulum ve değişiklik takibi mümkün.
- **Komut sözlüğü netliği:** `polish` / `bolder` / `critique` / `audit` ayrımı, "daha iyi yap" demenin belirsizliğini ortadan kaldırıyor.
- **Rust tabanlı çekirdek:** 11 MB Rust kodu var; lint/CLI tarafında hız ve dağıtım kolaylığı sağlıyor.
- **Apache-2.0:** patent hibesi içeren, ticari kullanıma uygun lisans.
- **Aktif:** 4.443 dosya, son commit 1 Kasım 2026, düzenli katkı ve dokümantasyon (impeccable.style/docs).

## Dezavantajlar
- **Dev repo boyutu:** ~889 MB. Bunun büyük kısmı varlık/binary; CI'da ve ajan bağlamında taşımak maliyetli.
- **Rust çekirdek = denetim zorluğu:** "slop tespiti"nin gerçekten ne yaptığını görmek için Rust kodunu okumak gerekir; JS/TS kısmı yalnızca sarmalayıcı.
- **Heuristic ve öznel:** "AI slop" tanımı modele/kurala bağlı; iyi bir tasarım kararı yanlış pozitif olarak işaretlenebilir.
- **İngilizce tasarım jargonu:** `bolder`, `polish` gibi komutlar İngilizce konuşan ekipler için doğal, diğerleri için ek öğrenme.
- **Hızlı major iterasyon:** v4.x serisi sık değişiyor; kuralların ve komut davranışının sürümler arasında kayması mümkün.
- **61 açık issue** ve tek yürütücü; uzun vadeli yol haritası garantisi yok.
- Ajanın "tasarım zevkini" gerçekten geliştirdiğine dair bağımsız ölçüm yok — etki büyük ölçüde anekdotal.

## Repo sağlığı
- Son commit: **1 Kasım 2026** (`e89e3ad`) · Yıldız: **99.580** · Fork: 5.892 · Açık issue: **61** · Son sürüm: **skill-v4.8.0 (26 Ekim 2026)**, toplam 93
- Oluşturulma: 16 Kasım 2025 · 4.443 dosya · ~889 MB · Rust 11 MB + JS 3 MB
- Değerlendirme: **aktif ve sürümlü** — düzenli release, dokümantasyon; repo boyutu ve denetim yükü dikkat notu

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Proje kökünde `npx impeccable install`, ajanı yeniden yükle, `/impeccable init` çalıştır; sürümü sabitle (`skill-v4.8.0`) ve yükseltmeyi planlı yap.
- **Senaryo:** Ship öncesi kapı → **Nasıl kullanılır:** `audit`'i PR kontrol listesine ekle; `critique` çıktısını insan gözden geçirmesiyle birleştir, tek başına onay kaynağı yapma.
- **Senaryo:** Yönlendirme → **Nasıl kullanılır:** Önce `critique` ile sorunları listele, sonra tek hedefle `polish` veya `bolder` çalıştır; aynı anda ikisini birden istemek sonucu bulanıklaştırır.
- **Senaryo:** Ekip standardı → **Nasıl kullanılır:** `docs`taki kural setini okuyup ekibin kabul ettiği maddeleri seç; kuralları körü körüne açmak iyi tasarımı da eler.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Repoyu ajan bağlamına tamamen verme; sadece ilgili skill dosyalarını ve kural listesini yükle.

## Alternatifler
- **hallmark** — 50 temalı, tarayıcıda lint eden, Floor/Reflex katmanlı alternatif; MIT.
- **frontend-design / anthropic-frontend-design** — daha genel estetik rehberi; komut seti ve lint yok.
- **web-design-guidelines / vercel-web-design-guidelines** — erişilebilirlik ve UX denetimi; üretim değil denetim.
- **Storybook + Chromatic** — görsel regresyon; tasarım kalitesini ölçmek için deterministik yaklaşım.
- **Kendi tasarım token + lint setin** — marka sistemine tam uyum istiyorsan.

## Karar özeti
- ✅ **Kullan:** Birden fazla ajan/araç kullanıyorsan ve tasarım kalitesini tekrar edilebilir komutlara bağlamak istiyorsan; sürümlü kurulum ve geniş ajan desteği senin için önemliyse.
- ❌ **Kullanma:** Tasarım kararlarını araç heuristic'ine devretmek istemiyorsan; 889 MB'lık repoyu taşımak istemiyorsan; "AI slop" tespitinin ölçülebilir/bağımsız doğrulanmış olmasını bekliyorsan.
