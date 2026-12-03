# crisperwhisper-turkce-kelime-zamani — 4 GB GPU'da kelime kelime zaman damgalı, "ne söylendiyse onu yazan" Türkçe STT

**Repo:** https://github.com/alexturkey/crisperwhisper-turkce-kelime-zamani · **Dil:** Python · **Lisans:** Apache-2.0 (kod) / **model ağırlıkları ticari kullanıma kapalı**

## Ne işe yarar?
Konuşmayı **olduğu gibi** yazan (verbatim) bir konuşma-metin hattı: dolgu sesleri, yanlış başlangıçlar ve tekrarlar korunuyor. CrisperWhisper 2.0 Turbo modeli CTranslate2 ile int8'e çevrilip CUDA'da çalıştırılıyor, ardından wav2vec2 tabanlı CTC zorlamalı hizalama her kelimeye başlangıç/bitiş zamanı veriyor. Çıktı olarak düz metin, kelime bazlı JSON, cümle bazlı SRT/VTT ve **kelime başına bir altyazı** (karaoke tarzı) üretiyor. Türkçe öncelikli; desteklenen her dilde çalışıyor ama Linux veya WSL2 gerekiyor.

## Kullanım alanları
- Türkçe video/podcast için kelime düzeyinde altyazı ve karaoke altyazı üretmek.
- Transkript editörlerinde kelimeye tıklayıp sese atlamak (kelime zamanı JSON'u bunun için).
- Sözlü tarih/röportaj arşivinde "ne söylendi" kaydını birebir tutmak (verbatim).
- Ses-video senkron işleri, dublaj ve altyazı kalibrasyonu.
- 4 GB VRAM'li eski bir kartla (GTX 1050 Ti sınıfı) yerel STT çalıştırmak.
- Toplu dosya işleme: birden çok ses dosyasını tek yüklemede transkript etmek.

## Avantajlar
- **Kelime düzeyinde gerçek hizalama:** CTC zorlamalı hizalama kullanılıyor; her kelimenin zamanı JSON'da ve **hangi yöntemle** bulunduğu yazılı (`ctc` gerçek hizalama, `ara_deger` komşular arası interpolasyon, `esit_bolme` hizalanamayan segment). Bu şeffaflık nadir.
- **Verbatim çıktı:** temizlenmiş metin değil, gerçekte söylenen; dilbilimsel analiz ve düzeltme iş akışları için doğru temel.
- **4 GB VRAM'de çalışıyor:** int8 CTranslate2 + ölçülmüş bellek yönetimi; GTX 1050 Ti'de 13–33 saniyelik kayıtlar 2–4 saniyede çözülüyor.
- **Dürüst ve ayrıntılı ölçüm:** WER ham ve normalize olarak ayrı ayrı yayınlanmış, normalize kuralları (şapka katlama, sayı yazımı, apostrof, `ile` birleşmesi) tek tek tanımlı — "iyi görünen sayı" üretmek yerine yöntemi açıyor.
- **Türkçe'ye özel:** Türkçe normalizasyon kuralları, Türkçe README, Türkçe örnek; dil algılama (`--dil auto`) 0.992 güvenle Türkçe buluyor.
- **Küçük ve kurulabilir:** 40 dosya, ~239 KB; kurulum betiği idempotent (doğrulanmış indirmeleri atlıyor).
- **Etik belge:** `ETHICS.md` ve model lisansı `NOTICE`'ta açıkça yazılı.

## Dezavantajlar
- **Model lisansı ticari kullanıma kapalı:** CrisperWhisper 2.0 ağırlıkları "nyra health Non-Commercial Research License" ile geliyor. Kod Apache-2.0 olsa da **ücretli bir üründe çalıştırmak Nyra Health'ten ticari lisans gerektirir**. Bu, projeyi ticari kullanım için baştan eler.
- **Benchmark sentetik:** %0,0 normalize WER, kardeş projenin ürettiği **temiz sentetik TTS sesleri** üzerinde ölçülmüş. Dokümanın kendi notu: "temiz sentetik sesler hattın çalıştığını gösterir, gerçek veya gürültülü kayıtta nasıl davrandığını göstermez."
- **Tek günlük yayın:** tüm commit'ler 23 Ekim 2026'da atılmış, o günden beri hareket yok. 103 yıldız, **0 açık issue** — topluluk doğrulaması henüz yok.
- **Windows'ta WSL2 zorunlu:** CTranslate2 fork'u yalnızca Linux tekerlekleri yayınlıyor; Windows kullanıcısı WSL2 kurup NTFS üzerinden çalıştırmak zorunda (ölçümler `/mnt/e` üzerinde alınmış, yani daha yavaş bir yol).
- **Donanım kapısı:** NVIDIA GPU ≥ 4 GB, sürücü ≥ 570 (CUDA 12.8), ~7 GB disk. AMD/Intel ve Apple Silicon kapsam dışı.
- **Küçük test yüzeyi:** 4 test dosyası; hizalama ve çıktı biçimleri sınırlı otomatik korumayla geliyor.
- **Verbatim her zaman istenmez:** dolgu sesleri ve tekrarlar metinde kaldığı için temiz altyazı isteyen akışta ek temizleme adımı gerekir.
- **Dil kapsamı test edilmemiş:** Türkçe ve İngilizce ölçülmüş; diğer diller "deneysel" ve hizalama modeli indirmesi gerekiyor. Japonca örnekte CER %9,4.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **132** · Fork: **23** · Açık issue/PR: **0** · Son push: 2026-11-27 · Son sürüm: yok
- Son commit: **23 Ekim 2026** (`2ca4b16`) · Yıldız: **103** · Fork: 11 · Açık issue: **0** · Son sürüm: **yok**
- Oluşturulma: 23 Ekim 2026 · 40 dosya · ~239 KB · Python · Apache-2.0 (kod)
- Değerlendirme: **durgun/yeni** — tek günlük yayın, 10 gündür hareket yok; dokümantasyon olgunluğu repo geçmişinden yüksek

## Best practices
- **Senaryo:** Lisans kontrolü → **Nasıl kullanılır:** Ticari ürün planlıyorsan önce `NOTICE` ve `THIRD_PARTY.md`'yi oku, Nyra Health ile lisans görüşmesi yap; Apache-2.0 kod lisansına güvenip yayına çıkma.
- **Senaryo:** Kendi verinle doğrulama → **Nasıl kullanılır:** Kendi gerçek kayıtlarından 20–30 cümlelik bir test seti hazırla, `tests/wer_olc.py` ile WER ölç; sentetik TTS sonucunu kendi kullanımına genelleme.
- **Senaryo:** Zaman damgası güvenilirliği → **Nasıl kullanılır:** `kelimeler.json` içindeki `yontem` alanına göre filtrele; `ara_deger` ve `esit_bolme` olan kelimelerin zamanını şüpheli say, altyazıda elle kontrol et.
- **Senaryo:** Windows'ta hız → **Nasıl kullanılır:** WSL2 içinde ext4 bir dizinde çalıştır (`/mnt/e` NTFS mount'u belirgin yavaşlatır); ses dosyalarını kopyalayıp orada işle.
- **Senaryo:** Temiz altyazı → **Nasıl kullanılır:** Verbatim çıktıyı olduğu gibi yayınlama; dolgu seslerini ve tekrarları temizleyen bir son işlem adımı ekle, anlam kaybını gözle kontrol et.
- **Senaryo:** Gürültülü kayıt → **Nasıl kullanılır:** Önce hafif gürültü azaltma/kanal seçimi uygula, sonra hattı çalıştır; sonuçları insan dinlemesiyle doğrula.

## Alternatifler
- **WhisperX** — Whisper + wav2vec2 hizalama; daha geniş topluluk, daha çok dil, olgun.
- **whisper-timestamped** — kelime zaman damgası için popüler, kurulumu daha basit.
- **faster-whisper** — hızlı CTranslate2 Whisper; segment düzeyi zaman damgası, kelime düzeyi için ek araç gerekir.
- **stable-ts** — Whisper çıktısına zaman damgası kararlılığı ekler.
- **NeMo Forced Aligner / Montreal Forced Aligner** — transkript varsa kelime hizalaması; ASR + hizalama ayrı adımlar.
- **ElevenLabs / AssemblyAI / Deepgram** — bulut, kelime zaman damgası hazır, ücretli ve veri dışarı çıkar.
- **Whisper.cpp** — CPU'da hızlı, hafif; kelime düzeyi hizalama ve verbatim desteği yok.

## Karar özeti
- ✅ **Kullan:** Türkçe kelime düzeyinde altyazı/karaoke üretiyorsan, elinde 4 GB civarı NVIDIA kart varsa, yerel/offline çalışmak istiyorsan ve verbatim çıktı işine yarıyorsa; lisansın ticari kullanıma uygun olduğunu doğruladıysan.
- ❌ **Kullanma:** Ücretli bir ürüne gömeceksen ve Nyra Health lisansı almadan yayına çıkacaksan; gerçek/gürültülü kayıtlarda doğrulanmış doğruluk istiyorsan; Windows'ta native çalışmasını bekliyorsan; aktif bakım ve topluluk desteği arıyorsan.
