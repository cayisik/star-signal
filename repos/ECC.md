# ECC — "agent harness operating system" iddiasıyla skill, instinct, hafıza ve güvenlik katmanlarını birleştiren paket

**Repo:** https://github.com/affaan-m/ECC · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Kendisini "agent harness performans optimizasyon sistemi" olarak tanımlıyor: beceriler (skills), "instincts", hafıza, güvenlik ve araştırma-öncelikli geliştirme pratiklerini tek pakette topluyor. Claude Code, Codex ve OpenCode gibi harness'lara kurulup ajanın davranışını, iş akışını ve bağlam yönetimini iyileştirmeyi hedefliyor. Yani tek bir skill değil, ajanın etrafındaki çalışma sisteminin tamamına müdahale etmeye çalışan bir çerçeve.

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
- **Canlı (2026-12-03):** Yıldız: **315.523** · Fork: **46.245** · Açık issue/PR: **266** · Son push: 2026-12-01 · Son sürüm: **v2.2.3** (2026-10-01)
- Son commit: **30 Ekim 2026** (`b38be6a`) · Yıldız: **294.925** · Fork: 43.653 · Açık issue: **201** · Son sürüm: **v2.2.3 (1 Ekim 2026)**, toplam 19
- Oluşturulma: 18 Ocak 2026 · 4.701 dosya · ~61 MB · JavaScript
- Değerlendirme: **aktif** — yoğun geliştirme; ölçüm, sürüm disiplini ve denetlenebilirlik zayıf

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Tümünü kurma. Önce `skills/` ve güvenlik kurallarını oku, yalnızca ihtiyacın olan 3–5 modülü allowlist ile al.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** İzin/komut kurallarını kendi tehdit modelinle karşılaştır; "her şeye izin" varsayılanı varsa kapat. Ağ erişimi ve dosya yazma kapsamını daralt.
- **Senaryo:** Doğrulama → **Nasıl kullanılır:** Kurmadan önce ve sonra aynı görev setini çalıştır; dosya değişikliği sayısı, test geçme oranı, gereksiz refactor miktarı gibi metriklerle karşılaştır.
- **Senaryo:** Geri çıkış → **Nasıl kullanılır:** Kurulumu ayrı bir dalda/dizinde yap, tam kaldırma adımlarını yaz; `.git` içine doğrudan müdahale eden bileşenleri önce izole ortamda dene.
- **Senaryo:** Ekip → **Nasıl kullanılır:** Sürümü sabitle, güncellemeleri PR olarak incele, her yükseltmede kural dosyalarının diff'ine bak.

## Alternatifler
- **Anthropic resmî skill'leri** — lisansı ve bakımı net; daha dar kapsam.
- **andrej-karpathy-skills** — tek dosyalık, hafif davranış rehberi.
- **claude-mem** — yalnızca hafıza katmanı; daha odaklı.
- **Kendi skill + CLAUDE.md setin** — ihtiyaca göre 5–10 dosya; tam kontrol.
- **superpowers** — benzer kapsamda alternatif çerçeve.

## Karar özeti
- ✅ **Kullan:** Ajan iş akışını uçtan uca standartlaştırmak istiyorsan ve modülleri tek tek seçip güvenlik kurallarını denetleyecek vaktin varsa.
- ❌ **Kullanma:** "Hepsi bir arada" diye tamamını kurmayı düşünüyorsan; ölçülmüş fayda kanıtı arıyorsan; harness'a derin müdahale eden bir paketi okumadan çalıştıracaksan.
