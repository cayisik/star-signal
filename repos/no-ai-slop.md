# no-ai-slop — AI yazımının 20+ klişe kalıbını yazarın sesini bozmadan temizleyen ajan becerisi

**Repo:** https://github.com/petergyang/no-ai-slop · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Peter Yang'ın hazırladığı bir ajan becerisi (agent skill): Claude Code, Codex, ChatGPT gibi kodlama/sohbet ajanlarına "keskin bir insan editör" gibi davranmayı öğretiyor. `skills/no-ai-slop/SKILL.md` içindeki kurallar, "It's not X. It's Y.", "What nobody tells you…", "Here's the thing", süslü iki nokta açılışları, "delve/leverage/robust" gibi kelimeler, yapay zekâya özgü kapanış cümleleri gibi 20+ kalıbı listeden çıkarıyor; amaç metni jenerik cilalı hale getirmek değil, yazarın kelime seçimini, ritmini ve mizahını korumak. İki modu var: **Düzenle** (metni düzeltip "What changed" raporu verir) ve **Tespit et** (hiçbir şeyi değiştirmeden bulduğu her kalıbı satır alıntısıyla gösterir; AI yazıp yazmadığını tahmin etmez). `eval.md` ise düzenlemeden sonra ajanın kendi çıktısını geçirdiği bir kontrol listesi. Kod tarafı neredeyse yok: depo bir Markdown istem paketi + plugin paketleyen küçük bir Python betiği (`scripts/build_plugin.py`).

## Kullanım alanları
- Kendi yazdığın bülten, blog, LinkedIn/X taslağını "AI gibi kokmadan" düzeltmek (asıl hedef kitle: içerik üreticileri)
- Ajanın ürettiği README, dokümantasyon veya duyuru metnini yayından önce süzgeçten geçirmek
- Bir metinde hangi AI kalıplarının geçtiğini değiştirmeden raporlamak (detect modu)
- Ekipte ortak bir "yazım hijyeni" kontrol listesi oluşturmak (`eval.md`'yi pre-push kontrolüne eklemek)
- Şaka amaçlı: "Draft an AI slop post about …" ile kasten en cringe AI gönderisini üretmek (satir)

## Avantajlar
- Tek dosyalık, bağımlılıksız: `npx skills add petergyang/no-ai-slop --skill no-ai-slop --global --yes` ya da ajana "Install the /no-ai-slop skill globally from https://github.com/petergyang/no-ai-slop" yazmak yeterli
- "Minimum etkili düzenleme" ilkesi: güçlü insan cümlelerine dokunmaz, "I think / maybe / to be honest" gibi gerçek belirsizlik ifadelerini korur; agresif "kill all adverbs" tipi kurallardan farklı
- Detect modu AI yazarlığı iddiasında bulunmaz; sadece alıntılanabilir kanıt (kalıp + satır) verir — bu yüzden yanlış suçlama üretmez
- `eval.md` ile ajan kendi çıktısını değiştirmeden önce denetler; ayrıca kaynaksız iddiaları silmek yerine "kaynak gerekli" diye işaretler
- Bağımsız testlerde olumlu sonuçlar: Growth Method'un 10 beceri karşılaştırmasında 78/100 ile 4., jüri puanı 8.1/10 (en yüksek ikinci); WebReactiva'nın 3 metinlik testinde 67/75 ile birinci; SkillDemo'da 20 kör karşılaştırmanın 14'ünü kazandı
- MIT lisanslı, tamamen ücretsiz ve düzenlenebilir; İngilizce dışına uyarlamak için tek dosyayı çevirmek yeterli

## Dezavantajlar
- Statik kural listesi: AI kalıpları model sürümleriyle değişiyor; depo 2 Eylül 2026'dan beri güncellenmemiş, 32 açık issue/PR birikmiş (14 issue + 18 PR)
- Etki modelin kendisine bağlı: bazı testlerde kuralları uygularken tüm "Sonuç" bölümünü sildiği, bazı testlerde 66 AI izinden 39'unu bıraktığı gözlendi
- `eval.md` pasif bir "dosyaya bak" bağlantısı gibi durduğu için bir testte ajanlar bu kontrol listesini koşuların yalnızca %12,5'inde çalıştırdı — kritik kuralların her zaman uygulanacağı garanti değil
- Yüzeysel kalıpları temizler, boş içeriği doldurmaz: kalıpsız ama fikirsiz bir metin "profesyonel görünen boş metin" üretir
- İngilizce merkezli kural seti (kelime listeleri, cümle kalıpları); Türkçe veya başka dillerde ve kod yorumlarında beklenen isabeti vermez
- Yazarın kişisel sisteminden çıkarılmış tek kişinin kulağına dayalı bir stil rehberi; ücretsiz MIT olsa da README ücretli bülten/kursa yönlendiriyor. Tespit modu AI yazarlık kanıtı değildir; denetim/güvenlik kararlarında kullanılamaz

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **14.355** · Fork: **1.018** · Açık issue/PR: **32** (14 issue + 18 PR) · Son commit: 2026-09-02 · Son sürüm: **v1.0.6** (2026-08-01) · Oluşturma: 2026-07-07 · Arşivli değil
- Değerlendirme: **durgun** — 5,5 ayda 14 bin yıldız alan küçük bir Markdown becerisi; Eylül 2026'dan beri commit yok ve issue/PR birikiyor. Kod olmadığı için sık sürüm gerekmez ama topluluk düzeltmeleri birikmiş durumda.

## Best practices
- **Kendi metnini düzeltirken:** Önce taslağı elle yaz, sonra ajana `/no-ai-slop (taslağın)` ver; "detect" modunu sadece bulguları görmek istediğinde kullan, kararı sen ver. Ajanın ürettiği metinlerde ise edit modunu yayından önce rutin haline getir (kaynak blogun AGENTS.md'sindeki desen).
- **Kurulum:** Global kullanım için `npx skills add petergyang/no-ai-slop --skill no-ai-slop --global --yes`; ChatGPT/Codex tarafında depodaki `.codex-plugin/plugin.json` paketi kullanılabilir.
- **Ajana otomatik uygulatmak:** Kuralı AGENTS.md/CLAUDE.md'ye "yeni eklenen/ düzenlenen prozayı `no-ai-slop` detect modundan geçir ve bulguları alıntıyla raporla" şeklinde yaz; chat yanıtları, commit mesajları ve kod yorumlarına uygulama.
- **Eval kontrolünü zorunlu kılmak:** `eval.md` pasif bağlantı olarak kalınca atlanıyor; kritik maddeleri (kaynak uydurma yasağı, mevcut "Sonuç" bölümünü silmeme) SKILL.md veya proje talimatına açıkça kopyala.
- **Türkçe kullanacaksan:** Kalıp listesini Türkçe karşılıklarıyla (ör. "bilmeniz gereken şu ki", "işin sırrı şurada") kendi forkunda güncelle ve test et; İngilizce kural setini Türkçe metne doğrudan uygulatma.

## Alternatifler
- **humanizer (blader)** — Growth Method sıralamasında 1. (81/100), daha güçlü AI izi temizliği istiyorsan; ama daha çok iddia değiştirir (24)
- **zero-slop / ce-noslop** — Gerçeklerin korunması kritikse (zero-slop 4 değişiklikle 79/100)
- **avoid-ai-writing / the-antislop** — Deterministik kod tabanlı denetim veya CI için; RegisterBench'te no-ai-slop'tan yüksek yakalama oranı
- **unslop** — Hukuki/teknik metinlerde insan yazısına neredeyse hiç dokunmadan yalnızca bariz izleri temizlemek istiyorsan
- **stop-slop** — Daha sert, mutlak kurallı ("adverb'leri öldür", "em dash yok") agresif bir pas istiyorsan; insan metnini fazla bozma riski yüksek
- **Düz insan düzeltmesi / kendi kısa prompt'un** — AI izi avı değil, sadece netlik istiyorsan; bağımlılık ve bakım yükü sıfır

## Karar özeti
- ✅ **Kullan:** İngilizce içerik üretiyorsan ve kendi taslaklarındaki AI kokusunu yazarın sesini koruyarak azaltmak istiyorsan; ajan çıktılarına hafif bir yayın öncesi süzgeç arıyorsan; MIT lisanslı, tek dosyalık, hemen kurulabilir bir çözüm yeterliyse.
- ❌ **Kullanma:** Türkçe veya çok dilli yazım için doğrudan kullanacaksan (kural seti İngilizce); CI'da deterministik, ölçülebilir bir denetim arıyorsan; AI yazarlığı hakkında kanıt/karar bekliyorsan; düzenli bakım ve issue çözümü istiyorsan (son commit Eylül 2026).
