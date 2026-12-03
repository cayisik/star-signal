# dsh-output-styles — DSH'de yanıt stilini oturum bazında değiştiren prompt katmanı

**Repo:** https://github.com/PerryLink/dsh-output-styles · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Claude Code'un `outputStyles` özelliğinin DSH karşılığı. Stiller `styles/*.md` dosyalarında duruyor: frontmatter meta veriyi, gövde ise modele verilen direktifi taşıyor. `/style concise` yazdığında seçim `output_style` storage domain'ine oturum kimliğiyle kaydediliyor ve her prompt birleşiminde `systemPrompt.section()` (order 90) üzerinden sistem promptuna ekleniyor. Kutuda altı stil var: `concise`, `explanatory`, `formal`, `learning`, `proactive`, `step-by-step`.

## Kullanım alanları
- Uzun kodlama oturumlarında kısa, giriş cümlesiz yanıt almak (`/style concise`).
- Bir kod tabanını öğrenirken her adımda kısa "Insight" isteyen öğretici mod (`learning`, `explanatory`).
- Rapor, sürüm notu ve dokümantasyon üretiminde tam cümleli resmi dil (`formal`).
- Gözetimsiz çok adımlı işlerde onay sormadan ilerleyen mod (`proactive`).
- Oturumu Markdown veya temizlenmiş HTML olarak dışa aktarmak: `/transcript md --save report.md`.
- Claude Code `outputStyles` JSON'undaki stilleri ve `CLAUDE.md` tarzı dosyaları taşımak (`compatJson`, `stylesDir`).

## Avantajlar
- Gerçekten anında etkili: sistem promptu her istekte yeniden birleştiği için Claude Code'daki gibi `/clear` veya yeni oturum gerekmiyor.
- Kalıcı ve oturum kapsamlı: seçim `output_style` alanında sessionId ile saklanıyor, restart sonrası hatırlanıyor.
- Şeffaf: stil adı `command/run`, enjekte edilen metin `system/message` olayından okunabiliyor; yeni bir oturum olay tipi icat edilmemiş.
- Claude Code uyumluluğu geniş: `keep-coding-instructions`, `force-for-plugin`, katmanlı `stylesDir`, dosya değişince otomatik yenileme (`watchStyles`).
- Küçük ve tek amaçlı: 1 MB civarı repo, 156 test, Apache-2.0; okunması ve denetlenmesi kolay.
- Çekirdek çakışmasına karşı dürüst: ileride resmî bir `outputStyles` servisi gelirse kendini kısıyor ve her `/style` yanıtına "degraded coexistence mode" notu ekliyor.

## Dezavantajlar
- **Yalnızca ana konuşma:** alt ajan oturumları kendi promptlarıyla çalışıyor, stil onlara geçmiyor. Claude Code ile aynı davranış ama "her yerde geçerli olur" beklentisini karşılamaz.
- **Prompt bütçesi:** stil gövdesi `maxStyleChars` (varsayılan 4000) sınırında kırpılıyor; uzun bir stil sessizce kısalır, yalnızca `[style truncated]` işareti kalır.
- **`keep-coding-instructions: false` kapısı açık:** bir stil dosyası bunu false yaparsa harness'ın kendi promptu değiştirilir. Paketteki altı stil `true` kullanıyor, ama kullanıcı eklediği stilde bu risk var.
- **Topluluk doğrulaması zayıf:** 13 yıldız, 3 katkıcı, 0 açık issue. Sıfır issue bakım disiplini göstergesi olabilir; aynı zamanda çok az kişinin gerçekten kullandığı anlamına da gelir.
- DSH `0.2.1-0`/`0.2.2-0` aralığına bağlı; 0.1.7'de ayarlar API'si değiştiği için eski `output-style` ayar bölümleri kaldırılmış, `cordis.yml` tarafında elle taşıma gerekiyor.
- `/transcript --save` workspace'e dosya yazıyor; onay servisi yoksa yazmıyor (fail-closed) ama onay varsa yazma yetkisi gerçek.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **17** · Fork: **2** · Açık issue/PR: **0** · Son push: 2026-12-01 · Son sürüm: **v0.8.5** (2026-11-22)
- Son commit: **5 Kasım 2026** · Yıldız: **13** · Açık issue: **0** · Son sürüm: **v0.8.3 (5 Kasım 2026)**, toplam 31
- Değerlendirme: **aktif** — düzenli sürüm ritmi, temiz issue tablosu ve CI; ancak kullanıcı tabanı çok küçük, bu yüzden "olgun" demek için erken.

## Best practices
- **Senaryo:** Günlük kodlama → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-output-styles`, sonra `/style concise`; kurulumu `dsh --profile web --dump-config | grep -A3 'id: output-styles'` ile doğrula.
- **Senaryo:** Kendi stilin → **Nasıl kullanılır:** `stylesDir: ["./styles"]` ekle, `styles/mystyle.md` içine `name` ve `description` frontmatter'ı ile gövde yaz; `watchStyles: true` sayesinde reload beklemeden dene.
- **Senaryo:** Proje varsayılanı → **Nasıl kullanılır:** `defaultStyle: concise` ayarla (Web'de Plugins sayfasından canlı düzenlenebilir); `/style off` bu değere döner.
- **Senaryo:** Araç bazlı sunum → **Nasıl kullanılır:** `rules: [{match: {tool: 'bash'}, style: 'concise'}]` kullan; renderer `output.render/before` waterfall'ından geçer ve orijinal metin korunur.
- **Senaryo:** Rapor çıkarma → **Nasıl kullanılır:** `/transcript md --save report.md`; onay istendiğinde içerik `sanitizeText` sonrası yazılır, HTML çıktısı temizlenmiş olur.

## Alternatifler
- **AGENTS.md / proje sistem promptu** — tek proje için sabit ton yeterliyse eklentiye hiç gerek yok.
- **dsh-soul-md** — ton değil persona/karakter odaklıysa (README'nin komşu olarak andığı eklenti).
- **Claude Code outputStyles** — zaten Claude Code kullanıyorsan ve DSH'ye geçmiyorsan.
- **Kendi slash komutun + kısa prompt parçası** — yalnızca birkaç cümlelik ton değişimi istiyorsan.
- **Model tarafında system prompt ayarı** — DSH dışı bir istemcide çalışıyorsan.

## Karar özeti
- ✅ **Kullan:** Aynı oturum içinde yanıt tonunu değiştirmek istiyorsan; Claude Code stil dosyalarını taşıyorsan; hafif, tek amaçlı ve okunabilir bir eklenti arıyorsan.
- ❌ **Kullanma:** Alt ajanlarda da stilin geçerli olmasını bekliyorsan; promptun birebir aynı kalması kritikse (4000 karakter kırpma); geniş topluluk doğrulaması ve uzun vadeli kullanıcı kanıtı arıyorsan.
