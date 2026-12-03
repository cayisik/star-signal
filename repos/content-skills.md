# content-skills — TikTok, Reels ve Shorts için kanca/metin/fikir yazdıran yedi parçalık ücretsiz agent skill paketi

**Repo:** https://github.com/vyralcontent/content-skills · **Dil:** Markdown (SKILL.md) · **Lisans:** MIT

## Ne işe yarar?
Kısa video üreticileri için yazılmış, SKILL.md standardına uyan yedi beceriden oluşan bir set. Şemsiye beceri (`viral-short-form`) kanca seçenekleri üretiyor, senaryoyu tutma eğrisine göre kuruyor (kanca → tırmanış → ödül → CTA) ve taslağın nerede izleyici kaybettiğini söylüyor. Diğerleri platforma özel: TikTok FYP sinyalleri, Shorts'un VVSA/Engaged Views ölçümü, Reels'te "Per Reach" ve Trial Reels, kanca yazımı (1–3 saniye), fikir üretimi ve başlık/CTA katmanı. `npx skills add vyralcontent/content-skills --skill <ad>` ile kuruluyor; Claude, Cursor ve SKILL.md destekleyen her ajanda çalışıyor.

## Kullanım alanları
- **Boş sayfa:** Bir fikirden 5–10 farklı kanca seçeneği çıkarmak.
- **Tutma kurgusu:** Var olan senaryoyu kanca/tırmanış/ödül/CTA iskeletine oturtmak.
- **Teşhis:** "Neden tutmadı?" sorusuna platform metrikleri üzerinden cevap aramak (bırakma noktası, tamamlanma oranı, kaydetme).
- **Platform seçimi:** Aynı klibi TikTok'a mı Reels'e mi koyacağına karar vermek.
- **Fikir tükenmesi:** Sütun/tema sistemi ve madencilik (yorumlar, Reddit, otomatik tamamlama) ile fikir stoğu doldurmak.
- **Metin katmanı:** Başlık, ekran metni, hashtag, CTA ve sabitlenmiş yorum.

## Avantajlar
- **Bedava ve düz markdown:** Model, hesap, API yok; dosyalar okunabilir ve düzenlenebilir, kilitli bir SaaS değil.
- **Tek iş, tek beceri:** Kanca, senaryo, fikir, başlık ayrı ayrı; ajana yalnızca gereken parçayı yükleyip bağlamı şişirmiyorsun.
- **Platform ayrımı ciddi:** TikTok'un üç sinyal kategorisi, Shorts'un VVSA'sı, Reels'te "Per Reach" ve Trail Reels gibi birbirine karıştırılan kavramlar ayrı ayrı anlatılıyor.
- **"Nerede düşürüyor" sorusuna cevap:** Sadece "daha iyi yaz" demiyor; taslağın hangi saniyede koptuğunu işaret eden bir akış var.
- **Taşınabilir:** SKILL.md standardı sayesinde Claude/Cursor/başka ajanlar arasında aynı dosyalar kullanılıyor.
- **Kurulum tek satır:** `npx skills add` ile beceri başına kurulum; repoyu klonlamak gerekmiyor.

## Dezavantajlar
- **Bakım durmuş:** Son commit **22 Haziran 2026**, yani ~5 ay. Platform algoritmaları bu hızda değişirken TikTok/Reels kısımları bayatlamaya en açık parça.
- **Doğrulanamaz iddia:** "200.000+ viral video incelendi" ifadesi için veri, metodoloji ya da örnek yayınlanmamış; satış sayfasıyla aynı iddia.
- **Sponsorlu içerik:** Repo bir ticari ürünün (Vyral) ücretsiz ön kapısı; ücretli sürüme yönlendirme her beceride var. Tarafsız "en iyi pratik" beklentisiyle okumamalı.
- **Tek katkıcı, test yok:** 1 katkıcı, 0 release, eval yok; becerilerin çıktısının iyi olduğuna dair ölçüm yok.
- **İngilizce ve ABD odaklı:** Kanca arketipleri, trend okuma ve monetizasyon matematiği ABD platformlarına göre; Türkçe hesap için kültürel çeviri gerekiyor.
- **Algoritma iddiaları hızla eskir:** "Şu an şunu ödüllendiriyor" cümleleri tarih damgası taşımıyor; 2025'te doğru olan 2026'da yanlış olabilir.
- **Küçük topluluk:** 248 yıldız, 36 fork; sorun bildirimi ve geri bildirim döngüsü zayıf.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **338** · Fork: **50** · Açık issue/PR: **0** · Son push: 2026-06-22 · Son sürüm: yok
- Son commit: **22 Haziran 2026** (`349e495`) · Yıldız: **248** · Açık issue: **0** · Son sürüm: **yok** (0 release)
- Kuruluş: 17 Haziran 2026 · ~306 KB · 1 katkıcı · MIT · `skills.sh` listesinde kayıtlı
- Değerlendirme: **durgun** — içerik olarak zengin, ama 5 aydır dokunulmamış; algoritma bilgisi için tazelik riski yüksek

## Best practices
- **Senaryo:** Hızlı kanca üretimi → **Nasıl kullanılır:** Yalnızca `viral-hooks` becerisini kur, ajan oturumuna konuyu + hedef kitleyi + platformu ver, "10 kanca seçeneği, her biri farklı arketipten" diye iste. Sonucu kendi hesabının ilk 3 saniye verisiyle karşılaştır.
- **Senaryo:** Tutmayan video teşhisi → **Nasıl kullanılır:** `viral-short-form` + platform becerisini birlikte yükle; senaryoyu ve izlenme/tamamlanma metriklerini ver, "nerede bıraktığını saniye saniye işaretle" de. Çıktıyı tahmin olarak oku, kesin bilgi olarak değil.
- **Senaryo:** Türkçe hesap → **Nasıl kullanılır:** Beceriyi olduğu gibi kullanma; `AGENTS.md`/`CLAUDE.md` içine "kancalar Türkçe, yerel kültür referanslı, ABD argo yok" kuralı ekle ve çıktıyı bu kurala karşı denetle.
- **Senaryo:** Algoritma bilgisi → **Nasıl kullanılır:** TikTok/Reels/Shorts kısımlarını "2026 ortası anlık görüntüsü" say; kritik kararlardan önce platformun kendi yardım dokümanına ve haftalık analytics CSV'ne bak, becerinin cümlesini kaynak sayma.
- **Senaryo:** Ekip kullanımı → **Nasıl kullanılır:** Becerileri repoya klonlayıp kendi marka sesi kurallarınla birleştir; doğrudan `npx skills add` ile kurup bırakırsan her ekip üyesi farklı sürüm çeker.

## Alternatifler
- **Kendi prompt'un + haftalık analytics CSV** — kendi hesabının verisi, jenerik "viral pattern"den daha değerli; ölçüm zaten elindeyse bu repo gereksiz.
- **Arşivdeki humanizer** — amaç daha çok üslup/metin doğallığıysa daha dar ve bakımı süren alternatif.
- **x-post-generate (yerel beceri)** — X/Twitter metni için kanıta dayalı playbook; kısa video değil ama kanal başına ölçüm disiplini daha güçlü.
- **Kendi SKILL.md setin** — 7 beceriden 2'sini (kanca + fikir) alıp kendi niş kurallarına göre yeniden yazmak; uzun vadede en sağlıklısı.

## Karar özeti
- ✅ **Kullan:** Kısa video üretiyorsan ve elinde hazır bir "kanca/senaryo üret" akışı yoksa; İngilizce içerik ya da ABD platform mantığını öğrenmek istiyorsan; bedava ve dosya tabanlı bir başlangıç arıyorsan.
- ❌ **Kullanma:** Türkçe/yerel hesap için doğrudan kullanacaksan (çeviri + kültür katmanı şart); algoritma bilgisini güncel gerçek sayacaksan; ölçüm ve bakım garantisi arıyorsan; ticari ürün tanıtımından hoşlanmıyorsan.
