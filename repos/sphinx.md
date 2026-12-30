# Sphinx — git push öncesi kod değişikliğini anlamayı sınayan yerel hook

**Repo:** https://github.com/parthh01/sphinx · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Sphinx, Git hook’u olarak push öncesi değişiklikle ilgili bir yapay zekâ gözden geçiricisinden soru üretir; kullanıcı kodun davranışı, arıza durumları veya invariant’ları (korunması gereken koşullar) hakkında yanıtlar verir. Başarılı kontrolden sonra bekleyen push devam eder. Bu bir kod güvenlik tarayıcısı veya doğru yazarlığı kanıtlayan sistem değil, geliştiricinin değişikliği anlamasını teşvik eden pratik aracıdır.

**Kurulum notu.** [package.json](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=22.19.0`. Bağımlılık bildiriminde `@earendil-works/pi-ai` ve `@earendil-works/pi-coding-agent` yer alıyor. Paketin tanımladığı betikler arasında `test` ve `check` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/parthh01/sphinx/tree/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25) GitHub tarafından listelenen 268 dosyanın 14 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `site/` (64), `test/` (60) ve `src/` (56). `site/` altında en sık görülen uzantıların dağılımı 46 `.png`, 5 `.mjs` ve 4 `.jsx`. Test adlandırmasına uyan 59 kaynak dosyası arasında [test/cli.test.js](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/test/cli.test.js) ve [test/git.test.js](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/test/git.test.js) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/test.yml](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/.github/workflows/test.yml) ve [.github/workflows/sphinx.yml](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/.github/workflows/sphinx.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Ajanla yazılan kodu göndermeden önce geliştiricinin değişikliği kavramasını desteklemek
- Push’larda belirli branch’lere veya olaylara yönelik soru adımı eklemek
- Claude Code, Codex, Cursor, OpenCode, Pi veya düz `git push` ile kullanmak
- Soru derinliğini, model sağlayıcısını ve repo politikasını yapılandırmak
- Geçiş/ekip içinde öğrenme kontrolü olarak kullanmak

## Avantajlar
- Sorular dosya adı ezberletmek yerine davranış ve hata senaryolarına odaklanmayı amaçlıyor
- Reviewer modeli, değişikliği üreten ajan konuşmasını görmeden commit’i okuyor
- Yerel browser veya terminal arayüzü; duraklatma, devam etme, itiraz ve tek seferlik atlama seçenekleri var
- Gizli dosya türlerini varsayılan dışlama ve `.sphinxignore` ile ek yolları engelleme imkânı sunuyor
- MIT lisanslı; yerel testler canlı model çağrısı yapmadan çalışabiliyor

## Dezavantajlar
- Kurulum global `core.hooksPath` ayarını değiştirir ve varsayılan olarak birden çok repodaki main/master push’larını etkiler; kurmadan önce kapsamı anlamak gerekir
- Push’u bloke eder; inceleme 25 dakikaya kadar sürebilir ve coding-agent shell zaman aşımı daha erken olabilir
- Değişen kod ve ilgili dosyalar seçilen model sağlayıcısına gönderilir; `.sphinxignore` yol bazlıdır ve normal kaynak dosyasına yapıştırılmış gizliyi otomatik yakalayamaz
- Model çağrılarına varsayılan üst sınır yok; ücretli sağlayıcıda maliyet limiti ayarlamak gerekir
- LLM yanlış soru sorabilir veya yanıtı hatalı değerlendirebilir; Sphinx’in kendi README’si bunu güvenlik kapısı değil, pratik olarak niteler
- Kurulum için Node.js 22.19+, Git ve macOS/Linux/WSL gerekir; Windows yerel olarak desteklenmiyor, ayrıca yayımlanmış Release yok

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **518** · Fork: **24** · Açık issue/PR: **7** · Son commit: **2026-12-12** · Son sürüm: **yok** · Son push: 2026-12-12 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-12 ve yıldız 3 haftada 512'den 518'e çıkmış; ancak GitHub release'i hâlâ yok ve repo tek kişilik.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/parthh01/sphinx/commits/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/) 2026-10-30 ile 2026-12-12 arasındaki 12 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-12 · ca3cd7b](https://github.com/parthh01/sphinx/commit/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25) — 2 dosyada 3 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `package-lock.json` ve `package.json`.

- [2026-12-12 · 8297960](https://github.com/parthh01/sphinx/commit/8297960f095596e909a8b9365310558bf93c3d4d) — 3 dosyada 79 satır eklenmiş, 3 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `test/git.test.js` ve `src/git.js`.

- [2026-12-11 · 3d9c7cf](https://github.com/parthh01/sphinx/commit/3d9c7cf3e990477b3028caa643f06334fc5588eb) — 2 dosyada 3 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `package-lock.json` ve `package.json`.

## Best practices
- **Senaryo:** Kişisel geliştirme makinesine kurulum → **Nasıl kullanılır:** Global hook kapsamını ve mevcut hook zincirini gözden geçir; önce test reposunda kurup `sphinx doctor` çalıştır.
- **Senaryo:** Hassas kaynak kodlu repo → **Nasıl kullanılır:** İlk push’tan önce `.sphinxignore` dosyasını düzenle; model sağlayıcısına gidecek dosya ve bağlamı kontrol et, sırları repodaki normal kaynak dosyalarında bırakma.
- **Senaryo:** Ücretli reviewer → **Nasıl kullanılır:** Model çağrı limiti ve sağlayıcı bütçesi belirle; harcama eşiği olmadan otomatik rutin haline getirme.
- **Senaryo:** Takımın CI/deploy güvenliği → **Nasıl kullanılır:** Sphinx’i tek başına merge/deploy güvenlik kapısı sayma; normal testleri, kod incelemesini ve yetki kontrollerini sürdür.

**Uygulama örneği.** Küçük bir değişiklikte yazardan önce hangi eski davranışın korunacağını açıklamasını isteyin. Ardından aracın sorularında o davranışın gerçekten sınanıp sınanmadığına bakın. Cevabın ezberlenebilmesiyle değişikliğin etkisini anlamak farklıdır. Yerel kancanın çalışmadığı başka bir istemciden gelen katkılar için ekip incelemesini sürdürün.

İlgili kaynak — [WORKFLOW.md](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/WORKFLOW.md).

## Alternatifler
- GitHub pull request review / CODEOWNERS — sunucu tarafı ekip incelemesi ve merge yönetişimi için.
- Git hooks + test/lint komutları — model sağlayıcısına kod göndermeden deterministik kontroller için.
- Aider/Codex/Claude Code açıklama ve test akışları — ayrı global push hook’u kurmadan değişikliği konuşarak anlamak için.

## Karar özeti
- ✅ **Kullan:** Ajan destekli geliştirmede push öncesi öğrenme/öz-farkındalık adımı istiyor ve kodun model sağlayıcısına gönderilmesini kabul ediyorsan.
- ❌ **Kullanma:** Kesin güvenlik doğrulaması, sıfır maliyet, kodun makineden çıkmaması veya push’un asla bloke olmaması gerekiyorsa.
