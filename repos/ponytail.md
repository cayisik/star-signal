# ponytail — ajana "odadaki en tembel kıdemli geliştirici" personası veren, yazmadığın kodun en iyi kod olduğunu öğreten tek dosyalık beceri

**Repo:** https://github.com/DietrichGebert/ponytail · **Dil:** JavaScript (asıl ürün tek bir prompt) · **Lisans:** MIT

## Ne işe yarar?
Tek bir prompt'u (`skills/ponytail/SKILL.md`) yirmiye yakın ajana aynı şekilde yerleştiren bir beceri. Ajanın işi anlamasını engellemiyor; çözümü seçerken yedi basamaklı bir "merdiven" dayatıyor: (1) bu gerçekten var olmalı mı, (2) kod tabanında zaten var mı, (3) standart kütüphane yapıyor mu, (4) platformun kendi özelliği var mı, (5) kurulu bir bağımlılık var mı, (6) tek satırda olur mu, (7) ancak o zaman işe yarayan en küçük hâli. Üstüne `/ponytail-review` (diff'i kıdemli gözüyle, kırılma senaryosuyla okur), `/ponytail-audit` (tüm repoyu sıralar), `/ponytail-debt` (`shortcut:` yorumlarını deftere toplar) ve Claude Code'da maliyet/token bandı geliyor.

## Kullanım alanları
- **Var olan repoda özellik:** "Tarih seçici ekle" dediğinde kütüphane kurup 335 satır yazan ajanı, repodaki `Input` + tarayıcının kendi seçicisiyle 10 satıra indirmek.
- **Aşırı mühendislik freni:** Mikroservis, soyutlama katmanı, yapılandırma dosyası üretme eğilimini kesmek.
- **Merge öncesi gözden geçirme:** Diff'te olmayan ama değişiklikten kırılan dosyaları da yakalayan bir review akışı.
- **Teknik borç hasadı:** "Sonra bakarız" işaretlerini düzenli olarak deftere çevirmek.
- **Maliyet görünürlüğü:** Claude Code kullanıyorsan oturumun token/maliyet/süre bandını görmek.
- **Üslup standardı:** Ekip içinde "gereksiz kod yazma" kültürünü tek dosyayla taşımak.

## Avantajlar
- **Ölçüm yayınlıyor:** 39 görev, aynı ajan (Opus 5.5), 5 tekrar, gerçek FastAPI+React deposu: kod −%53, süre −%41, maliyet −%26, token −%45; riskli mantıkta test oranı %98 (becerisiz %68). Yöntem ve sınırlar repoda.
- **"Tembel" tanımı dürüst:** Doğrulama, hata yönetimi, güvenlik ve erişilebilirlik kesme listesinde değil; güvenlik görevlerinde 30/30 geçmiş.
- **Taşınabilirlik:** Claude Code, Codex, Cursor, Copilot, OpenCode, Gemini, Devin CLI, Hermes Agent, Qoder, Grok Build… aynı prompt; geri kalanlar için `AGENTS.md`.
- **Tek dosya:** Asıl ürün `skills/ponytail/SKILL.md`; okumak, çatallamak, kendi ekibine göre kısaltmak kolay. Kilitli bir servis değil.
- **Komut seti işe yarıyor:** review/audit'in her bulguda "ne yapıyor, ne kırılıyor, nasıl düzeltilir, atlarsan ne olur" dörtlüsünü istemesi, sıradan "LGTM" review'larından belirgin fark.
- **MIT ve olgun kadans:** 30 sürüm, v5.3.3 (29 Ekim 2026), 100+ katkıcı, aktif issue trafiği.

## Dezavantajlar
- **Benchmark yazarın kendi:** Claude Code + tek model üzerinde, yazarın görev setiyle ölçülmüş. Cursor/Copilot/DSH gibi ortamlarda aynı oranları beklemek için kanıt yok.
- **"Az kod" her zaman "iyi kod" değil:** Merdiven, ihtiyaç duyulacak soyutlamayı da kesebilir; sonradan büyüyen özellikte aynı yeri üç kez yeniden yazma riski var.
- **Bant (band) yalnızca Claude Code'da:** 2.1.290+ gerekli; VS Code panelinde, bulut oturumlarında ve `claude -p` ile çalışmıyor.
- **Bant'ın bilinen hataları:** macOS'ta uzun satırlı repolarda ~18 GB belleğe çıkma (#1443), bant gizliyken bile Claude Code'un Code Mode'unu kapatma (#1433), gizleme düğmesi ve İngilizce dışı metin olmaması (#1432).
- **43 açık issue:** Windows'ta büyük/küçük harf (#1440), Vue tek dosya bileşenlerinde saymama (#1439), Kilo'da beceri yüklenmemesi (#1418), durum çubuğu uyarısının her oturumda tekrarı (#1419).
- **DSH'de resmî destek yok:** Desteklenen ajan listesinde DeepSeek Harness geçmiyor; DSH'de ancak `AGENTS.md` kopyalayarak ya da beceri olarak kurarak kullanılıyor.
- **Sahte kopya uyarısı:** README "sadece GitHub/npm'den kur, `.exe`/`.dll` taşıyan kopya benim değil" diyor — isim benzeri paketlere karşı dikkat gerekiyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **203.891** · Fork: **11.690** · Açık issue/PR: **374** · Son push: 2026-11-22 · Son sürüm: **v5.3.3** (2026-10-29)
- Son commit: **29 Ekim 2026** (`v5.3.3` sonrası docs) · Yıldız: **192.639** · Açık issue: **43** (PR dahil 254) · Son sürüm: **v5.3.3 (29 Ekim 2026)**, 30 sürüm
- Kuruluş: 12 Haziran 2026 · ~13 MB · 100+ katkıcı · MIT · desteklenen ~20 ajan
- Değerlendirme: **çok aktif ve popüler** — ama v5 "sıfırdan yeniden yazım" sonrası hızlı değişim ve band tarafında biriken hata yükü var

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Claude Code'da `/plugin marketplace add DietrichGebert/ponytail` + `/plugin install ponytail@ponytail`; başka bir ajanda `AGENTS.md`'yi depo köküne kopyala. Tek seferde `ultra` ile başlama, `full` ile başla.
- **Senaryo:** DSH / AGENTS.md tabanlı ajan → **Nasıl kullanılır:** Repoyu global kural olarak yaymak yerine proje kökündeki `AGENTS.md`'ye ekle; böylece kişisel depolarda da "en küçük değişiklik" kuralı geçerli olur, başkasının deposunda zorlanmaz.
- **Senaryo:** Review → **Nasıl kullanılır:** Merge öncesi `/ponytail-review` çalıştır, çıkan bulguları "must fix / should fix" olarak ayır; `uncommitted` / `staged` / `branch` hedefini açıkça söyle, yoksa kapsam belirsiz kalır.
- **Senaryo:** Borç → **Nasıl kullanılır:** Haftada bir `/ponytail-debt` çalıştır; `shortcut:` yorumlarını deftere al, her birine "ne zaman tekrar bakılacak" tarihi yaz. Aksi hâlde "sonra" hiç gelmiyor.
- **Senaryo:** Test dengesi → **Nasıl kullanılır:** Merdiveni tek başına bırakma; depoda lint + test zorunluluğu varsa ponytail'in "dallanan mantığa bir test" kuralı gerçekten uygulanıyor. Test hattı yoksa "az kod" sessizce "testsiz kod"a dönüşür.

## Alternatifler
- **Arşivdeki andrej-karpathy-skills** — benzer "sade yaz" felsefesi, daha az personası ve ölçüm iddiası var.
- **superpowers / TDD odaklı beceriler** — test-önce disiplini istiyorsan; ponytail testi "riskli mantık" ile sınırlıyor.
- **Kendi `AGENTS.md` kural listen** — 5–10 satırlık "önce ara, sonra yaz" kuralı çoğu projede aynı etkiyi verir, 13 MB repo taşımadan.
- **Kod incelemesi için CodeRabbit / insan review** — asıl ihtiyaç "diff'te kırılan yeri bulmak" ise ajan personasından bağımsız araçlar daha güvenilir.

## Karar özeti
- ✅ **Kullan:** Ajanın sürekli gereksiz soyutlama/kütüphane ürettiği bir kod tabanında çalışıyorsan; maliyet ve token tasarrufunu ölçülmüş bir şeyle desteklemek istiyorsan; Claude Code kullanıyorsan (bant için).
- ❌ **Kullanma:** Uzun ömürlü, büyüyeceği bilinen bir mimari kuruyorsan (merdiven soyutlamayı da keser); DSH'de resmî destek bekliyorsan; review'u tek başına ajan personasına devretmeyi düşünüyorsan.
