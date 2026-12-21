# goutoujunshi — önce duyguyu karşılayıp ilişkiyi analiz eden, aksiyon planı veren Çince Codex "ilişki danışmanı" skill'i

**Repo:** https://github.com/shengjidaguai-china/goutoujunshi · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Çin'de "狗头军师" (Goutoujunshi) adı verilen, Codex ve benzeri kodlama ajanlarına yerel bir Skill olarak kurulan bir ilişki danışmanıdır. Kullanıcının anlattığı veya ekran görüntüsü/sohbet dökümü olarak verdiği durumu önce duygusal olarak karşılar; sonra olgu, tahmin ve bilinmeyeni ayırır, ilişki psikolojisi/hukuk/iletişim alanlarından 135 kaynaklık bir bilgi tabanından yalnızca ilgili 1-3 dosyayı yükler ve tek bir öncelikli öneri, gönderilebilir bir mesaj, gözlem penceresi ile "durma koşulu" üretir. Yapay zekâya "ne yazsam?" sorusunun ötesinde, flört/çatışma/ayrılık/evlilik kararı gibi senaryolarda gerekçeli bir sonraki adım isteyen Çince konuşan kullanıcılar için tasarlanmıştır.

## Kullanım alanları
- Bir mesaja nasıl cevap verileceği: önce kopyalanabilir bir yanıt, ardından zamanlama ve olası karşılıklar
- Flört, yeniden iletişim, buluşma daveti, ilişkiyi ilerletme veya netleştirme planı
- Uzun sohbet dökümü/ekran görüntüsü analizi: konuşmacıları kilitleyip olgu-tahmin ayrımı yapma (isteğe bağlı ChatLab entegrasyonu)
- İki kişi arasında seçim, karşılıklılık/gerçekçilik/risk/alternatif maliyet karşılaştırması
- Ayrılık, aldatma, barışma, evlilik ve aile kararları; Çin hukuku ve güvenlik yönlendirmeleri
- Açık rıza sonrası yerel "kısa hafıza": önceki oturumlardan profil ve gelişmeleri hatırlama, duraklatma/silme

## Avantajlar
- Net ve tekrarlanabilir iş akışı: duygu → profil → olgu/tahmin/bilinmeyen ayrımı → bilgi yükleme → öneri → eylem + gözlem penceresi + durma koşulu
- Kapsamlı, kanıt düzeyi etiketli bilgi tabanı: ilişki psikolojisi, bağlanma, MBTI sınırları, iletişim, PUA riskleri, cinsellik, evlilik, Çin aile hukuku, felsefe
- Etik sınırlar yazılı: manipülasyon/ghosting/baskı yerine düşük riskli alternatifler; açık ret, şiddet, takip, intihar riskinde güvenlik protokolü
- Mahremiyet bilinçli tasarım: yerel skill, sunucu/telemetri yok; hafıza yalnızca açık rıza ile, sınırlı SQLite'ta; görüntüleme/duraklatma/iptal/silme var
- Bakım araçları: `validate_skill.py` doğrulayıcı ve GitHub Actions CI; ayrıca çok dilli README (EN/JA) ve katkı rehberi
- MIT lisansı; ticari kullanım ve değiştirme serbest

## Dezavantajlar
- Resmî sürüm/paket yok: GitHub Releases boş (404) ve klonlama/ kurulum README'de "AI asistanına doğal dilde kurdur" veya `~/.codex/skills/` altına elle `git clone` şeklinde
- İçerik ve çıktı büyük ölçüde Çince; Çin hukuku/sosyal bağlamına göre yazılmış, Türkçe/başka kültürler için uyarlama yok
- Sürdürülebilirlik riski: Eylül 2026'dan beri commit yok, tek/az sayıda bakımcılı topluluk projesi; README/rozet linkleri hâlâ eski `powerycy/goutoujunshi` ad alanına işaret ediyor
- Bir "danışman" değil, dil modeline verilen talimat + Markdown bilgi tabanı: önerilerin kalitesi kullanılan modelin (Codex/Claude vb.) yeteneğine bağlı, bağımsız etkinlik ölçümü yok
- 135 referans iddiası kendi beyanı; kaynakların doğruluğu ve güncelliği bağımsız denetlenmemiş
- Hassas veri riski: gerçek ilişki/sohbet verisi vermek kullanıcı sorumluluğunda; hafıza özelliği açılırsa makinede kişisel profil dosyası oluşur

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **10.953** · Fork: **1.097** · Açık issue: **13** · Son commit: **2026-09-15** ("docs: make skill installation prompt platform-neutral (#35)") · Son push: 2026-09-20 · Son sürüm: **yok** (Releases 404) · Arşivlenmemiş
- Değerlendirme: **durgun** — Temmuz 2026'da açılıp hızla ~11B yıldıza ulaşmış, ancak son 3 aydır commit yok, sürüm yayınlamıyor; içerik olarak kullanılabilir fakat aktif geliştirme desteği beklenmemeli.

## Best practices
- **Hızlı kurulum (Codex):** Skill dizinine klonla (`~/.codex/skills/goutoujunshi`) → `python3 scripts/validate_skill.py` ile yapıyı doğrula → `$goutoujunshi` ile çağır. Farklı ajanlarda (Claude Code/OpenCode) `skills` CLI veya SKILL.md'yi ilgili dizine kopyala.
- **İlk görüşme formu:** MBTI/0-100 puan yerine mümkünse davranış ve olay anlat (ör. "3 gün cevap vermedi, sonra kısa yazdı"); bilinmeyen alanları boş bırak, model sadece öneriyi değiştirecek bilgiyi sorsun.
- **Sohbet analizi:** Uzun döküm için ekran görüntüsü yerine metin dışa aktarımı ver; konuşmacı eşlemesini ilk adımda açıkça onayla, aksi halde karışabilir.
- **Hafıza:** İlk kullanımda rıza sorulduğunda gerçek ad/telefon/şirket gibi kimlik bilgilerini değil takma ad kullan; rızayı sonradan geri çekmek veya kaydı silmek için ilgili komutu kullan.
- **Güvenlik:** Şiddet, takip, tehdit, intihar düşüncesi veya hukuki ihtilaf varsa skill'in genel flört tavsiyesi yerine profesyonel/kriz hattı yönlendirmesini takip et; çıktı tıbbi/hukuki tavsiye değildir.

## Alternatifler
- **Claude/Codex'in kendi genel sohbeti** — basit "ne cevap yazsam" soruları için ek yapı istemiyorsan
- **Agentmemory / CLAUDE.md tabanlı hafıza skill'leri** — hafıza katmanı zaten varsa; goutoujunshi'yi sadece ilişki bilgi tabanı olarak Markdown kaynağı yap
- **Terapist / çift terapisinin birebir seansı** — ruh sağlığı, travma veya ayrılık krizi ciddi boyuttaysa; bu araç bunun yerine geçmez
- **ChatLab veya benzeri sohbet analiz araçları** — sadece mesaj istatistikleri/konuşmacı analizi gerekiyorsa; altyapı olarak zaten opsiyonel entegre
- **Türkçe yerel bir ilişki asistanı / kendi SYSTEM PROMPT'un** — dil ve kültür uyumu önemliyse Çince bilgi tabanı yerine

## Karar özeti
- ✅ **Kullan:** Çince biliyorsan ve Codex/Claude/OpenCode gibi bir ajana günlük ilişki sorularında yapılandırılmış, gerekçeli ve etik sınırları belirli bir danışma akışı eklemek istiyorsan; özellikle Çin bağlamında ilişki/hukuk bilgisi ve rızalı yerel hafıza işine yarayacaksa; MIT lisansı ve offline çalışma önemliyse.
- ❌ **Kullanma:** Üretim/otomatik bir ürünün parçası olarak stabil sürüm ve aktif bakım gerekiyorsa (3 aydır commit yok, release yok); Türkçe/Çince dışı kültürde doğrudan tavsiye kalitesi beklenecekse; gerçek chat verisini makinede kalıcı saklama iznin yoksa; ruh sağlığı krizi, hukuk davası veya güvenlik tehdidi gibi ciddi durumlarda profesyonel desteğin yerine kullanılacaksa.
