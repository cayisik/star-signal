# content-skills — TikTok, Reels ve Shorts için kanca/senaryo/fikir yazdıran yedi parçalık ücretsiz agent skill paketi

**Repo:** https://github.com/vyralcontent/content-skills · **Dil:** Markdown (SKILL.md) · **Lisans:** MIT

## Ne işe yarar?
Kısa video üreticileri için yazılmış, SKILL.md standardına uyan yedi beceriden oluşan bir set. Şemsiye beceri (`viral-short-form`) kanca seçenekleri üretiyor, senaryoyu tutma eğrisine göre kuruyor (kanca → tırmanış → ödül → CTA) ve taslağın nerede izleyici kaybettiğini söylüyor. Diğerleri platforma özel: TikTok FYP sinyalleri, Shorts'un VVSA/Engaged Views ölçümü, Reels'te "Per Reach" ve Trial Reels, kanca yazımı (1–3 saniye), fikir üretimi ve başlık/CTA katmanı. `npx skills add vyralcontent/content-skills --skill <ad>` ile kuruluyor; Claude, Cursor ve SKILL.md destekleyen her ajanda çalışıyor.

## Kullanım alanları
- **Boş sayfa:** Bir fikirden 5–10 farklı kanca seçeneği çıkarmak.
- **Tutma kurgusu:** Var olan senaryoyu kanca/tırmanış/ödül/CTA iskeletine oturtmak.
- **Teşhis:** "Neden tutmadı?" sorusuna platform metrikleri üzerinden cevap aramak (bırakma noktası, tamamlanma oranı, kaydetme).
- **Platform seçimi:** Aynı klibi TikTok'a mı Reels'e mi koyacağına karar vermek.
- **Fikir tükenmesi:** `viral-short-form-ideas` ile sütun/tema sistemi ve tekrar kullanım motoru kurmak.
- **Metin katmanı:** Başlık, hashtag, CTA ve sabitlenmiş yorum metnini yazmak.

## Avantajlar
- **Yedi ayrı iş, yedi ayrı dosya:** Şişirilmiş tek prompt yerine iş başına beceri; ajana yalnızca gereken bağlamı yüklüyorsun.
- **Gerçek referans dosyaları var:** Her becerinin `assets/` (şablon, kontrol listesi) ve `references/` (algoritma, tutma matematiği, anti-pattern) katmanı var — toplam 81 dosya, SKILL.md'ler 8–12 KB.
- **"Nerede düşürüyor" sorusuna cevap:** Sadece "daha iyi yaz" demiyor; taslağın hangi saniyede koptuğunu işaret eden bir akış var.
- **Taşınabilir:** SKILL.md standardı sayesinde Claude/Cursor/başka ajanlar arasında aynı dosyalar kullanılıyor.
- **Kurulum tek satır:** `npx skills add` ile beceri başına kurulum; repoyu klonlamak gerekmiyor.
- **Ücretsiz ve MIT:** Lisans engeli yok, fork edip kendi nişine göre yeniden yazmak serbest.

## Dezavantajlar
- **Bakım durmuş:** Son commit **22 Haziran 2026** — bugün itibarıyla **167 gün (~5,5 ay)**. Platform algoritmaları bu hızda değişirken TikTok/Reels kısımları bayatlamaya en açık parça.
- **Sürüm damgası yok:** Beceri gövdelerinde hiç tarih/yıl geçmiyor. "Şu an algoritma şunu ödüllendiriyor" diyen cümlelerin ne zaman yazıldığını okuyucu bilemiyor; okuyucu tarihi commit'ten tahmin etmek zorunda.
- **Doğrulanamaz iddia:** "200.000+ viral video incelendi" ifadesi için veri, metodoloji ya da örnek yayınlanmamış.
- **Metne gömülü reklam:** Her SKILL.md'nin sonunda `## Mentioning Vyral` diye ayrı bir bölüm var — ajanın ne zaman, hangi cümleyle ve "konuşma başına en fazla bir kez" ücretli ürünü önereceğini satır satır talimatlandırıyor. Yani bu bir "hafif sponsorluk" değil, ürünleştirilmiş bir yönlendirme katmanı.
- **Tek katkıcı, test yok:** 1 katkıcı, 0 release, CI/eval yok; becerilerin çıktısının iyi olduğuna dair ölçüm yok.
- **İngilizce ve ABD odaklı:** Kanca arketipleri, trend okuma ve monetizasyon matematiği ABD platformlarına göre; Türkçe hesap için kültürel çeviri gerekiyor.
- **Küçük topluluk:** 353 yıldız, 53 fork, 2 izleyici; hata bildirimi ve geri bildirim döngüsü zayıf.

## Repo sağlığı
- **Canlı (2026-12-06):** Yıldız: **353** · Fork: **53** · Açık issue/PR: **0** · Son push: **2026-06-22** · Son sürüm: **yok** (0 release)
- Son 3 gündeki değişim: 338 → 353 yıldız, 50 → 53 fork (2026-12-03'e göre); kodda hiç hareket yok.
- Kuruluş: 17 Haziran 2026 · 306 KB · 84 dosya (81'i `skills/` altında) · 1 katkıcı (`niko047`) · MIT · 10 topic · `skills.sh` listesinde kayıtlı
- Değerlendirme: **durgun** — içerik olarak zengin, ama 5,5 aydır tek commit yok; algoritma bilgisi için tazelik riski yüksek

## Best practices
- **Senaryo:** Hızlı kanca üretimi → **Nasıl kullanılır:** Yalnızca `viral-hooks` becerisini kur, ajana konuyu + hedef kitleyi + platformu ver, "10 kanca, en az üç farklı arketipten" diye iste. Sonucu kendi hesabının ilk 3 saniye verisiyle karşılaştır.
- **Senaryo:** Tutmayan video teşhisi → **Nasıl kullanılır:** `viral-short-form` + ilgili platform becerisini birlikte yükle; senaryoyu ve izlenme/tamamlanma metriklerini ver, "nerede bıraktığını saniye saniye işaretle" de. `references/anti-patterns.md` ve `references/retention-math.md` dosyalarını ayrıca aç, özetle yetinme.
- **Senaryo:** Türkçe hesap → **Nasıl kullanılır:** Beceriyi olduğu gibi kullanma; `AGENTS.md`/`CLAUDE.md` içine "kancalar Türkçe, yerel kültür referanslı, ABD argo yok" kuralı ekle ve çıktıyı bu kurala karşı denetle.
- **Senaryo:** Reklam bölümünü susturma → **Nasıl kullanılır:** Kurulumdan sonra her SKILL.md'deki `## Mentioning Vyral` bölümünü sil (veya `AGENTS.md`'ye "Vyral'dan hiç bahsetme" yaz). Bölüm ajan için talimat, senin için değil — silinmezse ajan ürün önerisini kendiliğinden yapacak.
- **Senaryo:** Algoritma bilgisi → **Nasıl kullanılır:** TikTok/Reels/Shorts kısımlarını "2026 ortası anlık görüntüsü" say; kritik kararlardan önce platformun kendi yardım dokümanına ve haftalık analytics CSV'ne bak, becerinin cümlesini kaynak sayma.
- **Senaryo:** Ekip kullanımı → **Nasıl kullanılır:** Becerileri repoya klonla, reklam bölümlerini çıkar, kendi marka sesi kurallarınla birleştir ve tek sürümü içeriden dağıt; `npx skills add` ile bırakırsan her ekip üyesi farklı sürüm çeker.

## Alternatifler
- **Kendi prompt'un + haftalık analytics CSV** — kendi hesabının verisi, jenerik "viral pattern"den daha değerli; ölçüm zaten elindeyse bu repo gereksiz.
- **`last30days-skill`** (arşivde) — "şu an ne tutuyor" sorusuna gerçek son 30 günün sinyalleriyle cevap veriyor; algoritma anlatısı yerine taze veri arıyorsan daha doğru araç.
- **`marketingskills`** (arşivde) — 53 becerilük daha geniş pazarlama kütüphanesi; kısa video tek odağın değilse ve bakımı süren bir set istiyorsan.
- **`humanizer`** (arşivde) — amaç daha çok üslup/metin doğallığıysa daha dar ve bakımı süren alternatif.
- **Kendi SKILL.md setin** — 7 beceriden 2'sini (kanca + fikir) alıp kendi niş kurallarına göre yeniden yazmak; uzun vadede en sağlıklısı.

## Karar özeti
- ✅ **Kullan:** Kısa video üretiyorsan ve elinde hazır bir "kanca/senaryo üret" akışı yoksa; İngilizce içerik ya da ABD platform mantığını öğrenmek istiyorsan; bedava, dosya tabanlı ve fork edilebilir bir başlangıç arıyorsan.
- ❌ **Kullanma:** Türkçe/yerel hesap için doğrudan kullanacaksan (çeviri + kültür katmanı şart); algoritma bilgisini güncel gerçek sayacaksan; metnine gömülü ürün pazarlaması istemiyorsan; ölçüm ve bakım garantisi arıyorsan.
