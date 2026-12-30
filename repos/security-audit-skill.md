# security-audit-skill — kodlama ajanları için çok aşamalı güvenlik denetimi iş akışı

**Repo:** https://github.com/cloudflare/security-audit-skill · **Dil:** JavaScript (skill yönergeleri ağırlıkla Markdown) · **Lisans:** MIT

## Ne işe yarar?
Bu depo, araç kullanabilen ve paralel alt ajan çalıştırabilen kodlama ajanlarına tek bir kod tabanında güvenlik denetimi yaptıran bir skill içerir. Keşif ve kapsam planlamasından bulgu avına, bağımsız doğrulamaya ve şema kontrollü raporlamaya kadar altı aşamalı bir süreç uygular. Klasik, otomatik bir zafiyet tarayıcısı değildir; sonuç kalitesi ajanlara, kapsam planına ve çalıştırma ortamına bağlıdır.

**Depo yapısı.** [İncelenen sürümde](https://github.com/cloudflare/security-audit-skill/tree/ff8913ca900023b4b50b7d0db54fb9c321d7d29f) GitHub tarafından listelenen 637 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `bench/` (535), `skills/` (85) ve `.github/` (6). `bench/` altında en sık görülen uzantıların dağılımı 451 `.json`, 46 `.md` ve 36 `.py`. Test adlandırmasına uyan 1 kaynak dosyası arasında [skills/security-audit/delegate/omp-source.test.py](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/skills/security-audit/delegate/omp-source.test.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/tests.yml](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/.github/workflows/tests.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Kod tabanında güven sınırlarını ve saldırı yüzeylerini haritalamak
- Güvenlik kontrollerini kapsam defterine göre sistematik biçimde yürütmek
- Aday bulguları farklı bir ajana doğrulatmaya çalışmak
- Bulguları `confirmed`, `needs_validation` ve `rejected` olarak yapılandırmak
- Aynı kod tabanındaki tekrar denetimlerde önceki bulgular ve kapsam açıklarını izlemek

## Avantajlar
- Altı aşamalı iş akışı ve ayrı doğrulayıcı ajanlarla bulguya itiraz etmeyi tasarıma dahil ediyor
- JSON şemaları ve sıfır-bağımlılıklı Node.js doğrulayıcıları ile çıktı biçimini denetliyor
- Belirsiz bulguyu doğrulanmış gibi sunmak yerine `needs_validation` olarak ayırıyor
- Birçok hedef türüne yönelik ayrı saldırı sınıfı yönergeleri içeriyor
- MIT lisanslı; belgelenmiş kurulum ve kullanım örnekleri var

## Dezavantajlar
- Paralel alt ajan çalıştırabilen, araç kullanan bir kodlama ajanı ve Node.js gerekiyor; her ajan platformuyla uyumlu olduğu varsayılamaz
- Hedef kodu çalıştırmak için dış ağı kapatan, kaynakları sınırlayan ve yazmaları yalıtan işletim sistemi düzeyinde sandbox şart. Bu yoksa dinamik doğrulama yapılmamalı ve bulgular belirsiz kalabilir
- Token, zaman ve hesaplama maliyeti yüksek olabilir; tekrarlı denetimler kapsamı artırsa da gideri de artırır
- Sonuçların doğruluğu keşif ve kapsam ledger’ının kalitesine bağlı; yönerge dışı hata sınıfları gözden kaçabilir
- Bağımlılık CVE’leri gibi dış kaynakla doğrulama gerektiren taramaların yerine geçmez; bağımsız paket tarayıcıları gerekir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **89.470** · Fork: **6.171** · Açık issue/PR: **44** · Son commit: **2026-12-17** · Son sürüm: **yok** · Son push: 2026-12-17 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve push 2026-12-17; release yayınlanmasa da 89.470 yıldız ve 6.171 forkluk repoda geliştirme sürüyor, 44 açık issue/PR bulunuyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/cloudflare/security-audit-skill/commits/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/) 2026-12-14 ile 2026-12-17 arasındaki 4 ayrı güne dağılıyor. Bunların 10 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-17 · ff8913c](https://github.com/cloudflare/security-audit-skill/commit/ff8913ca900023b4b50b7d0db54fb9c321d7d29f) — 6 dosyada 6 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `skills/security-audit/examples/sparse-checkout/README.md` ve `skills/security-audit/advise.test.cjs`.

- [2026-12-16 · 0f8d276](https://github.com/cloudflare/security-audit-skill/commit/0f8d276b99c3d6ad50bd37c919d8ee76f92c5ba9) — 3 dosyada 35 satır eklenmiş, 8 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `skills/security-audit/delegate/run-agents.test.cjs` ve `skills/security-audit/diff-review/gate.cjs`.

- [2026-12-16 · 1a5ad72](https://github.com/cloudflare/security-audit-skill/commit/1a5ad720191a34d5dee2ea9f269949a94f674960) — 2 dosyada 71 satır eklenmiş, 7 satır silinmiş. Değişen dosyalar — `skills/security-audit/delegate/run-agents.test.cjs` ve `skills/security-audit/delegate/run-agents.cjs`.

## Best practices
- **Senaryo:** Küçük bir servis için kod denetimi → **Nasıl kullanılır:** Önce hedefi ve kapsamı sınırlı tut; sandbox hazır değilse hedef kodu çalıştırma ve doğrulanmamış bulguları teyit edilmiş gibi raporlama.
- **Senaryo:** CI’da pull request öncesi kontrol → **Nasıl kullanılır:** Skill’i tek başına güvenlik kapısı yapma; çıktıları geliştirici incelemesine yönlendir ve dependency taramasını ayrı araçla çalıştır.
- **Senaryo:** Önceki denetimden sonra tekrar tarama → **Nasıl kullanılır:** Önceki ledger ve bulguları aynı proje bağlamında koru; değişen kaynakları ve açık kapsam birimlerini yeniden doğrulat.
- **Senaryo:** Harici katkı veya güvenilmeyen test kodu → **Nasıl kullanılır:** Ağ erişimini kapatan, ortam değişkenlerini temizleyen ve yalnızca ayrılmış geçici dizinlere yazabilen sandbox içinde test et.

**Uygulama örneği.** Ekibin önceden çözüp belgelediği bir erişim politikası değişikliğini örnek inceleme olarak kullanın. Raporda beklenen davranış, eldeki kanıt ve önerilen düzeltme ayrı okunabiliyor mu kontrol edin. Aynı bulgunun farklı aşamalarda tekrar edilmesini yeni bir sorun gibi saymayın. Karar için sorumlu kişinin gözden geçirmesini koruyun.

İlgili kaynak — [SECURITY.md](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/SECURITY.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/cloudflare/security-audit-skill/blob/ff8913ca900023b4b50b7d0db54fb9c321d7d29f/SECURITY.md).

## Alternatifler
- CodeQL — desteklenen dillerde tekrarlanabilir statik analiz ve CI entegrasyonu gerektiğinde.
- Semgrep — kural tabanlı, hızlı ve özelleştirilebilir kod taraması gerektiğinde.
- OWASP ZAP — çalışan web uygulamasını dinamik test etmek istediğinde; kaynak kod denetiminin yerine geçmez.

## Karar özeti
- ✅ **Kullan:** Ajan destekli, kapsamı belgelenmiş ve insan gözetimli kod incelemesi istiyorsan; sandbox ve maliyet koşullarını karşılayabiliyorsan.
- ❌ **Kullanma:** Tek başına otomatik güvenlik onayı, kapsamlı dependency CVE taraması veya sandbox olmadan hedef kodu çalıştıran denetim arıyorsan.
