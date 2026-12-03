# security-audit-skill — kodlama ajanları için çok aşamalı güvenlik denetimi iş akışı

**Repo:** https://github.com/cloudflare/security-audit-skill · **Dil:** JavaScript (skill yönergeleri ağırlıkla Markdown) · **Lisans:** MIT

## Ne işe yarar?
Bu depo, araç kullanabilen ve paralel alt ajan çalıştırabilen kodlama ajanlarına tek bir kod tabanında güvenlik denetimi yaptıran bir skill içerir. Keşif ve kapsam planlamasından bulgu avına, bağımsız doğrulamaya ve şema kontrollü raporlamaya kadar altı aşamalı bir süreç uygular. Klasik, otomatik bir zafiyet tarayıcısı değildir; sonuç kalitesi ajanlara, kapsam planına ve çalıştırma ortamına bağlıdır.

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
- **Canlı (2026-12-03):** Yıldız: **81.783** · Fork: **5.580** · Açık issue/PR: **149** · Son push: 2026-09-14 · Son sürüm: yok
- Son commit: 14 Eylül 2026 · Yıldız: 40.779 · Açık issue: 79 · Son sürüm: Yok
- Değerlendirme: **Aktif, ancak son commit eski** — repo arşivlenmemiş ve 23 Ekim 2026’da GitHub tarafından güncellenmiş görünse de son commit 14 Eylül 2026 tarihli. Issue’larda doğrulayıcı, kurulum ve uyumluluk konuları da yer alıyor; yüksek yıldız sayısı bakım garantisi değildir. Veriler 23 Ekim 2026 tarihli API görünümünden alınmıştır.

## Best practices
- **Senaryo:** Küçük bir servis için kod denetimi → **Nasıl kullanılır:** Önce hedefi ve kapsamı sınırlı tut; sandbox hazır değilse hedef kodu çalıştırma ve doğrulanmamış bulguları teyit edilmiş gibi raporlama.
- **Senaryo:** CI’da pull request öncesi kontrol → **Nasıl kullanılır:** Skill’i tek başına güvenlik kapısı yapma; çıktıları geliştirici incelemesine yönlendir ve dependency taramasını ayrı araçla çalıştır.
- **Senaryo:** Önceki denetimden sonra tekrar tarama → **Nasıl kullanılır:** Önceki ledger ve bulguları aynı proje bağlamında koru; değişen kaynakları ve açık kapsam birimlerini yeniden doğrulat.
- **Senaryo:** Harici katkı veya güvenilmeyen test kodu → **Nasıl kullanılır:** Ağ erişimini kapatan, ortam değişkenlerini temizleyen ve yalnızca ayrılmış geçici dizinlere yazabilen sandbox içinde test et.

## Alternatifler
- CodeQL — desteklenen dillerde tekrarlanabilir statik analiz ve CI entegrasyonu gerektiğinde.
- Semgrep — kural tabanlı, hızlı ve özelleştirilebilir kod taraması gerektiğinde.
- OWASP ZAP — çalışan web uygulamasını dinamik test etmek istediğinde; kaynak kod denetiminin yerine geçmez.

## Karar özeti
- ✅ **Kullan:** Ajan destekli, kapsamı belgelenmiş ve insan gözetimli kod incelemesi istiyorsan; sandbox ve maliyet koşullarını karşılayabiliyorsan.
- ❌ **Kullanma:** Tek başına otomatik güvenlik onayı, kapsamlı dependency CVE taraması veya sandbox olmadan hedef kodu çalıştıran denetim arıyorsan.
