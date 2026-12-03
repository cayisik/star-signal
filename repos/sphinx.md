# Sphinx — git push öncesi kod değişikliğini anlamayı sınayan yerel hook

**Repo:** https://github.com/parthh01/sphinx · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Sphinx, Git hook’u olarak push öncesi değişiklikle ilgili bir yapay zekâ gözden geçiricisinden soru üretir; kullanıcı kodun davranışı, arıza durumları veya invariant’ları (korunması gereken koşullar) hakkında yanıtlar verir. Başarılı kontrolden sonra bekleyen push devam eder. Bu bir kod güvenlik tarayıcısı veya doğru yazarlığı kanıtlayan sistem değil, geliştiricinin değişikliği anlamasını teşvik eden pratik aracıdır.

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
- **Canlı (2026-12-03):** Yıldız: **512** · Fork: **25** · Açık issue/PR: **7** · Son push: 2026-11-28 · Son sürüm: yok
- Son commit: 22 Ekim 2026 · Yıldız: 354 · Açık issue: 4 · Son sürüm: Yok
- Değerlendirme: **Aktif, erken aşamada** — repo 14 Ekim 2026’da oluşturulmuş, son commit 22 Ekim’de. Aktif değişiklik var fakat uzun süreli bakım ve ölçekli kullanım geçmişi sınırlı. Veriler 23 Ekim 2026 tarihli GitHub API görünümünden alındı.

## Best practices
- **Senaryo:** Kişisel geliştirme makinesine kurulum → **Nasıl kullanılır:** Global hook kapsamını ve mevcut hook zincirini gözden geçir; önce test reposunda kurup `sphinx doctor` çalıştır.
- **Senaryo:** Hassas kaynak kodlu repo → **Nasıl kullanılır:** İlk push’tan önce `.sphinxignore` dosyasını düzenle; model sağlayıcısına gidecek dosya ve bağlamı kontrol et, sırları repodaki normal kaynak dosyalarında bırakma.
- **Senaryo:** Ücretli reviewer → **Nasıl kullanılır:** Model çağrı limiti ve sağlayıcı bütçesi belirle; harcama eşiği olmadan otomatik rutin haline getirme.
- **Senaryo:** Takımın CI/deploy güvenliği → **Nasıl kullanılır:** Sphinx’i tek başına merge/deploy güvenlik kapısı sayma; normal testleri, kod incelemesini ve yetki kontrollerini sürdür.

## Alternatifler
- GitHub pull request review / CODEOWNERS — sunucu tarafı ekip incelemesi ve merge yönetişimi için.
- Git hooks + test/lint komutları — model sağlayıcısına kod göndermeden deterministik kontroller için.
- Aider/Codex/Claude Code açıklama ve test akışları — ayrı global push hook’u kurmadan değişikliği konuşarak anlamak için.

## Karar özeti
- ✅ **Kullan:** Ajan destekli geliştirmede push öncesi öğrenme/öz-farkındalık adımı istiyor ve kodun model sağlayıcısına gönderilmesini kabul ediyorsan.
- ❌ **Kullanma:** Kesin güvenlik doğrulaması, sıfır maliyet, kodun makineden çıkmaması veya push’un asla bloke olmaması gerekiyorsa.
