# ECC — "agent harness operating system" iddiasıyla skill, instinct, hafıza ve güvenlik katmanlarını birleştiren paket

**Repo:** https://github.com/affaan-m/ECC · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Kendisini "agent harness performans optimizasyon sistemi" olarak tanımlıyor: beceriler (skills), "instincts", hafıza, güvenlik ve araştırma-öncelikli geliştirme pratiklerini tek pakette topluyor. Claude Code, Codex ve OpenCode gibi harness'lara kurulup ajanın davranışını, iş akışını ve bağlam yönetimini iyileştirmeyi hedefliyor. Yani tek bir skill değil, ajanın etrafındaki çalışma sisteminin tamamına müdahale etmeye çalışan bir çerçeve.

**Kurulum notu.** [package.json](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=18`. Bağımlılık bildiriminde `@iarna/toml`, `ajv`, `js-yaml`, `sql.js` ve `zod` yer alıyor. Paketin tanımladığı betikler arasında `lint`, `test:plugin-setup-platform`, `test:grok:native` ve `test:validators` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/affaan-m/ECC/tree/20601d77d71c3a2b67ce175f622610251143ff4e) GitHub tarafından listelenen 5270 dosyanın 40 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `docs/` (1593), `tests/` (694) ve `skills/` (678). `docs/` altında en sık görülen uzantıların dağılımı 1578 `.md`, 6 `.json` ve 3 `.sarif`. Test adlandırmasına uyan 727 kaynak dosyası arasında [tests/run-all.js](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/tests/run-all.js) ve [tests/__init__.py](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/tests/__init__.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 15 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/.github/workflows/ci.yml) ve [.github/workflows/npmscan.yml](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/.github/workflows/npmscan.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Ajan davranışını (planlama, araştırma, doğrulama) standart bir iş akışına bağlamak.
- Skill'leri ve "instinct" kurallarını merkezi olarak yönetmek.
- Oturumlar arası hafıza ve bağlam yönetimi eklemek.
- Güvenlik kurallarını (izinler, tehlikeli komutlar) önceden tanımlamak.
- Ekipte ajan kullanımını ortak bir çerçeveye oturtmak.
- Farklı harness'larda (Claude Code / Codex / OpenCode) benzer davranış elde etmek.

## Avantajlar
- **Kapsam iddialı:** skill + hafıza + güvenlik + araştırma pratiklerini tek pakette topluyor; parça parça araç birleştirme ihtiyacını azaltıyor.
- **Çok harness desteği:** Claude Code, Codex, OpenCode gibi birden fazla ortamı hedefliyor.
- **MIT lisans:** ticari kullanıma ve değiştirmeye açık.
- **Çok dilli dokümantasyon:** İngilizce dışında Arapça, Portekizce, Çince README'ler var — geniş topluluk işareti.
- **Aktif:** 4.701 dosya, son commit 30 Ekim 2026, 19 sürüm (v2.2.3, 1 Ekim 2026).
- **Denetlenebilir yapı:** dosya bazlı skill/kural tanımları, tek tek okumaya imkân veriyor.

## Dezavantajlar
- **Yıldız sayısı gerçekçi değil:** 294.925 yıldız, GitHub'ın en yıldızlı projeleriyle aynı ligde. İçerik kapsamı geniş olsa da bu oran organik büyümeyle açıklanması zor; popülerliği **doğrulanmış kalite** olarak okumamak gerekir.
- **"Harness OS" iddiası soyut:** tam olarak neyin nasıl iyileştiğini ölçen bir benchmark veya vaka çalışması yok.
- **Devasa yüzey:** 4.701 dosya ve 61 MB; tümünü denetlemek gerçekçi değil. **Harness'a doğrudan müdahale eden** bir paketi okumadan kurmak tedarik zinciri riski.
- **Güvenlik katmanı paradoksu:** paket kendisi güvenlik kuralları getiriyor ama önce ona güvenmen gerekiyor; izin modelini senin tehdit modeline göre doğrulamak şart.
- **201 açık issue** ve yüksek dosya sayısı; bakım yükü ve tutarlılık riski.
- **Sürüm notu az:** 10 ayda 19 release; hızlı büyüyen ama sürüm disiplini zayıf.
- **Kaldırma zorluğu:** derin entegrasyon, sorun çıktığında temiz çıkışı zorlaştırabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **326.426** · Fork: **47.668** · Açık issue/PR: **212** · Son commit: **2026-12-21** · Son sürüm: **v2.2.3** (2026-10-01) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21 ve son push 2026-12-22; 326.426 yıldız/47.668 fork'a ulaşmış ancak son sürüm v2.2.3 2026-10-01'de kalmış (82 gün) ve 212 açık issue/PR birikmiş.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/affaan-m/ECC/commits/20601d77d71c3a2b67ce175f622610251143ff4e/) 2026-12-25 ile 2026-12-30 arasındaki 5 ayrı güne dağılıyor. Bunların 7 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Tümünü kurma. Önce `skills/` ve güvenlik kurallarını oku, yalnızca ihtiyacın olan 3–5 modülü allowlist ile al.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** İzin/komut kurallarını kendi tehdit modelinle karşılaştır; "her şeye izin" varsayılanı varsa kapat. Ağ erişimi ve dosya yazma kapsamını daralt.
- **Senaryo:** Doğrulama → **Nasıl kullanılır:** Kurmadan önce ve sonra aynı görev setini çalıştır; dosya değişikliği sayısı, test geçme oranı, gereksiz refactor miktarı gibi metriklerle karşılaştır.
- **Senaryo:** Geri çıkış → **Nasıl kullanılır:** Kurulumu ayrı bir dalda/dizinde yap, tam kaldırma adımlarını yaz; `.git` içine doğrudan müdahale eden bileşenleri önce izole ortamda dene.
- **Senaryo:** Ekip → **Nasıl kullanılır:** Sürümü sabitle, güncellemeleri PR olarak incele, her yükseltmede kural dosyalarının diff'ine bak.

**Uygulama örneği.** Önce tek bir proje kuralını etkinleştirin. Aynı düzenlemeyi elle ve ajanla yaptığınızda hangi kancaların devreye girdiğini inceleyin. İkinci bir paket eklediğinizde aynı test iki kez çalışıyorsa süreyi model maliyetinden ayrı ölçün.

İlgili kaynak — [COMMANDS-QUICK-REF.md](https://github.com/affaan-m/ECC/blob/20601d77d71c3a2b67ce175f622610251143ff4e/COMMANDS-QUICK-REF.md).

## Alternatifler

- **[101-percent-of-astra-6.3](https://star-signal.winternai.workers.dev/repos/101-percent-of-astra-6.3/)** — Codex için 16 beceri ve ayrı bir Astra profili.
- **[agent-skills](https://star-signal.winternai.workers.dev/repos/agent-skills/)** — AI kodlama ajanları için yazılım yaşam döngüsü becerileri.
- **[superpowers](https://star-signal.winternai.workers.dev/repos/superpowers/)** — Kodlama ajanıyla gereksinimleri netleştirmek, testleri uygulamadan önce yazmak ve planı adım adım hayata geçirmek isteyen ekipler için uygun.

## Karar özeti
- ✅ **Kullan:** Ajan iş akışını uçtan uca standartlaştırmak istiyorsan ve modülleri tek tek seçip güvenlik kurallarını denetleyecek vaktin varsa.
- ❌ **Kullanma:** "Hepsi bir arada" diye tamamını kurmayı düşünüyorsan; ölçülmüş fayda kanıtı arıyorsan; harness'a derin müdahale eden bir paketi okumadan çalıştıracaksan.
