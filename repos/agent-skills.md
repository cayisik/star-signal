# agent-skills — AI kodlama ajanları için yazılım yaşam döngüsü becerileri

**Repo:** https://github.com/addyosmani/agent-skills · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
agent-skills, kodlama ajanlarına bir özelliği fikir aşamasından canlıya almaya kadar adım adım yaptırmayı amaçlayan 25 becerilik bir koleksiyon. Akışı altı aşamada düzenliyor: **Define → Plan → Build → Verify → Review → Ship**. Bu akış için dokuz slash command, dört uzman inceleme ajanı ve paylaşılan kontrol listeleri sunuyor. Skill’ler talimat/metodoloji içeriyor; ajan tarafından yazılan kodu çalıştıran veya doğruluğunu garanti eden bir yazılım ürünü değil.

**Depo yapısı.** [İncelenen sürümde](https://github.com/addyosmani/agent-skills/tree/abeb209c43eb9fff62ab078d48c16d8d11d6257c) GitHub tarafından listelenen 306 dosyanın 8 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `evals/` (141), `skills/` (55) ve `scripts/` (25). `evals/` altında en sık görülen uzantıların dağılımı 75 `.md`, 28 `.json` ve 21 `.js`. Test adlandırmasına uyan 16 kaynak dosyası arasında [hooks/sdd-cache-test.sh](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/hooks/sdd-cache-test.sh) ve [scripts/run-evals-test.js](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/scripts/run-evals-test.js) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/test-plugin-install.yml](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/.github/workflows/test-plugin-install.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Belirsiz bir fikri spesifikasyon ve küçük uygulama adımlarına dönüştürmek
- Test odaklı geliştirme ve sistematik hata ayıklama
- Kod, güvenlik ve web performansı incelemesi
- CI/CD, gözlemlenebilirlik, dokümantasyon ve sürümleme
- Bir özelliği insan onaylarıyla üretime hazırlamak

## Avantajlar
- Yalnızca kod yazma değil, tasarım, test, güvenlik ve yayınlama aşamalarını da kapsıyor
- 25 skill, 9 komut, 4 uzman persona ve Definition of Done dahil ortak referans listeleri içeriyor
- Claude Code, Codex, Cursor, Copilot ve diğer ajanlara kurulum yolları belgelenmiş; `npx skills` ile 70+ ajana kurulum sunuluyor
- Rasyonelleştirme karşıtı uyarılar ve doğrulanabilir çıkış ölçütleri, adımların atlanmasını azaltmayı hedefliyor
- Skill tanımı ve yönlendirmesini test etmeye çalışan eval altyapısı var
- MIT lisanslı; ekip standardına göre uyarlanabilir

## Dezavantajlar
- **Süreç maliyeti:** Küçük değişikliklerde spec, plan ve review adımları ağır gelebilir; `/build auto` hızlandırsa da plan onayı ve doğrulamayı kaldırmaz
- Kurallar ajanın talimatları uygulamasına dayanır; TDD akışı gerçek test ve CI kanıtının yerine geçmez
- Ajanlar arasında özellik eşit değil: örneğin Copilot’ta Claude Code slash command’leri yok; skill’ler isimleriyle çağrılıyor
- Tek bir skill’i `npx skills` ile kurarken repo kökündeki ortak `references/` dosyaları kopyalanmıyor; issue #361’de takip edilen bu durum ek kurulum gerektirebilir
- Geniş kapsamlı yönergeler ekibin mimari, test veya yayın standardıyla çelişebilir
- Yıldız ve popülerlik, üretilen kodun kalitesi ya da güvenliği için kanıt değildir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **126.127** · Fork: **13.117** · Açık issue/PR: **122** · Son commit: **2026-12-19** · Son sürüm: **0.6.20** (2026-12-19) · Son push: 2026-12-19 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve 0.6.20 sürümü 2026-12-19'da aynı gün yayımlandı (2026-12-19); 126.127 yıldızla geliştirme hızlı sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/addyosmani/agent-skills/commits/abeb209c43eb9fff62ab078d48c16d8d11d6257c/) 2026-12-28 ile 2026-12-30 arasındaki 3 ayrı güne dağılıyor. Bunların 23 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · abeb209](https://github.com/addyosmani/agent-skills/commit/abeb209c43eb9fff62ab078d48c16d8d11d6257c) — 5 dosyada 5 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `.agents/plugins/marketplace.json` ve `.claude-plugin/marketplace.json`.

- [2026-12-29 · f5f942e](https://github.com/addyosmani/agent-skills/commit/f5f942e2fa0b35dc089fa3df4ddea8d8962dcfdc) — 1 dosyada 3 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `skills/frontend-ui-engineering/SKILL.md`.

- [2026-12-29 · b61c5e0](https://github.com/addyosmani/agent-skills/commit/b61c5e0575aeaffcb9b9cd57ae58d7d57ab3e295) — 1 dosyada 15 satır eklenmiş, 15 satır silinmiş. Değişen dosyalar — `scripts/floor-guard-reference-test.js`.

## Best practices
- **Yeni ürün özelliği:** `/spec` ile kapsamı ve kabul ölçütlerini netleştir; `/plan` çıktısını inceleyip onayladıktan sonra `/build` kullan.
- **Küçük, acil düzeltme:** Tüm yaşam döngüsünü çalıştırmak yerine değişiklik riskine göre `/test` ve `/review` seç; ekipçe zorunlu tutulan adımları atlama.
- **Güvenlik etkili değişiklik:** Kimlik doğrulama, kullanıcı girdisi veya dış entegrasyon varsa güvenlik skill/persona’sını devreye al; bulguları gerçek testlerle doğrula.
- **Kurumsal kurulum:** Tekil skill kopyalamak yerine eklenti/tam repo kurulumunu değerlendir; gerekli `references/` dosyalarının erişilebilirliğini doğrula.
- **Ekip standardı:** Önce pilot repoda dene; TDD yaklaşımının ve kontrol listelerinin mevcut CI/review politikanızla çakışmadığını kontrol et.

**Uygulama örneği.** Tek bir özellik için kabul koşulunu yazın ve aynı koşulu planlama, uygulama ve inceleme çıktılarında izleyin. Üç aşamada üç ayrı kapsam oluşuyorsa daha çok beceri eklemek yerine hangi belgenin kararı taşıdığını netleştirin. İncelemeye yalnız değişikliği ve baştaki koşulu vererek bağımsız okunabilirliğini sınayın.

İlgili kaynak — [agents/code-reviewer.md](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/agents/code-reviewer.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/addyosmani/agent-skills/blob/abeb209c43eb9fff62ab078d48c16d8d11d6257c/CONTRIBUTING.md).

## Alternatifler

- **[101-percent-of-astra-6.3](https://star-signal.winternai.workers.dev/repos/101-percent-of-astra-6.3/)** — Codex için 16 beceri ve ayrı bir Astra profili.
- **[ECC](https://star-signal.winternai.workers.dev/repos/ECC/)** — Ajan becerilerini, oturum belleğini ve güvenlik kontrollerini bir arada yapılandırmak isteyen ekipler için uygun.
- **[superpowers](https://star-signal.winternai.workers.dev/repos/superpowers/)** — Kodlama ajanıyla gereksinimleri netleştirmek, testleri uygulamadan önce yazmak ve planı adım adım hayata geçirmek isteyen ekipler için uygun.
- **[aegis](https://star-signal.winternai.workers.dev/repos/aegis/)** — kodlama ajanlarına mimari farkındalık ve kanıta dayalı "bitti" disiplini kazandıran metod paketi.
- **[skills](https://star-signal.winternai.workers.dev/repos/skills/)** — mühendislik ve iş akışları için küçük, uyarlanabilir agent skills.
- **[tstack](https://star-signal.winternai.workers.dev/repos/tstack/)** — Theo Browne'un her gün kullandığı ajan becerileri: PR açma, çoklu-model review ve otonom merge.

## Karar özeti
- ✅ **Kullan:** Ajanla geliştirme sürecinde test, güvenlik, review ve yayınlama adımlarını ortaklaştırmak istiyorsan; pilotta dene, ekibine göre uyarla ve sürüme sabitle.
- ❌ **Kullanma:** Hafif, minimum müdahaleli bir workflow arıyor veya ajan talimatlarını gerçek test/review yerine koymayı planlıyorsan.
