# voice-disco-codex — konuşarak, mırıldanarak ve söyleyerek disco parçası kurduran, Codex destekli yerel bir müzik stüdyosu

**Repo:** https://github.com/jamdesignlab/voice-disco-codex · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Voice Disco · Codex edition, boş bir partisyondan başlayıp konuşarak yön vererek, mırıldanarak melodi ve söyleyerek vokal kaydederek disco parçası kurduğunuz yerel bir müzik stüdyosudur; Google ekibinin Voice Disco demosundan esinlenen bağımsız, açık kaynak bir projedir. Tarayıcı mikrofonu AudioWorklet ile alır, yerel işçi perdeyi izleyip tek sesli mırıldanmayı notlara çevirir; konuşulan yönler yerel Node sunucusu üzerinden giriş yapmış Codex CLI'a gider ve Codex, geçerli bir partisyon düzenleme programına (score program) dönüştürür. Tarayıcı, sixteenth-note saatle partisyonu çalar ve reaktif 3B projeksiyonu skorun kendisinden sürer; tüm sesler paketin içindedir, npm kurulumu ya da API anahtarı gerekmez.

## Kullanım alanları
- Canlı sesle parça kurma: "Disco akorlarıyla başla" deyip akorları getirme, org/bas/piyano tonlarını sesle değiştirme, arpej ve tef ekleme
- Mırıldanmadan lead üretme: **H** ile tek bir yerel kayıt; perde paneli canlı not, süre ve frekansı gösterir, kayıt sonrası nicemlenir
- Vokal kaydı: **V** ile tek kayıt, perde kaydırma/parlaklık (Higher) ve sürükleme (coda) ile işleme; mikserden WAV dışa aktarma
- Yazarak yön verme: `/` tuşu ya da klavye düğmesiyle doğal dil; mikrofon kapalıyken bile Codex'e yazılabilir yönergeler gönderme
- Partisyonu elle düzenleme: **C** ile yerel skor komutları (`progression Dm7 Dm7 Fmaj7 G`, `grid bass ...` gibi) — shell ya da JS çalıştıramaz, yalnızca doğrulanmış düzenlemeler
- Performans kaydı ve paket: `npm run record:live` ile kayıt, `npm run pack:local` ile taşınabilir zip; mikserden mono/solo ve tempo kontrolü

## Avantajlar
- Yerel ve anında: sesler pakette, build adımı ve API anahtarı yok; Node 22.22+ ve masaüstü Chrome yeterli, sunucu yalnızca localhost'ta dinler
- İki katmanlı iş: konuşma sınıflandırması Codex'e gider ama preview geçerli programa karşı doğrulanır, gerekirse düzeltilir/geri alınır; araçlar (tools) iki modele de kapalı
- Gizlilik seçeneği: **H/V** yerel kayıtları Codex'siz çalışır, kayıt sekme belleğinde kalır, sunucuya mikrofon kaydı yazılmaz; sürekli dinlemeyi kapatırsanız sızıntı riski biter
- Zengin ama güvenli dilbilgisi: partisyon programı 16/32/64 adımlık desenler, ton değişimleri; düzenleme shell/JS çalıştıramaz, yalnızca doğrulanmış skor programı uygulanır
- Görsel geri bildirim: WebGL 2 tüneli akor/bas/melodi/vurmalıyı ayrı sürer, yoksa 2B yedek render; dört çıkış ölçer çalan parçalardan hesaplanır
- Açık lisans ve testler: MIT kod, CC0 enstrüman kayıtları; `npm test` ve `npm run doctor` çevrimdışı/self-test ve hesap/kullanılabilirlik kontrolü sunar

## Dezavantajlar
- Çok yeni ve tek katkıcı: 22 Aralık 2026'da açıldı, aynı gün v1.0.0 ve son commit; 1 katkıcı, 237 fork ama 0 açık issue — dışarıdan bakım kanıtı yok, tempo tek kişiye bağlı
- Codex hesabı şart (doğal dil için): giriş yapmış Codex CLI, app-server, izole araçlar ve Fast/Ultrafast erişimi gerekir; test hesabı GPT-6.3 Astra ses + GPT-6.2 Sol Ultrafast yazıcı kullanmış — hesap planı yetmezse yönergeler çalışmaz
- Maliyet hesabı sizde: konuşulan yön genelde iki kısa Codex turu, yazılı yön bir tur; Fast/Ultrafast kotayı daha hızlı tüketir, sunucu model/katmanı kontrol eder ama bütçe planınız size ait
- Gizlilik riski: sürekli dinleme, konuşma diye sınıflanan yakın sesleri ve müziği Codex hesabına gönderebilir; özel konuşmalarda kapatmak gerekir
- Algılama sınırları: uzun konuşma ya da üst üste binen sesler perde algılayıcısını şaşırtabilir; Higher kayması yapay duyulabilir, karışık girdide bant kayabilir
- Platform dar: Node 22.22+, güncel masaüstü Chrome, kulaklık önerilir; mobil/tablet ve Safari/Firefox yolu belgelenmemiş, yalnızca Codex uyarlanmış (Claude/Gemini adaptörü örnek amaçlı)

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **251** · Fork: **237** · Açık issue: **0** · Son commit: [2026-12-22](https://github.com/jamdesignlab/voice-disco-codex/commit/9e168403669bbb5034f8d8e3866c2f3e7f3362e2) · Son sürüm: [v1.0.0](https://github.com/jamdesignlab/voice-disco-codex/releases/tag/v1.0.0) (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/jamdesignlab/voice-disco-codex)
- Değerlendirme (2026-12-27): **aktif** — 22 Aralık'ta açılıp aynı gün v1.0.0 yayımlandı; tek katkıcı ve beş gündür yeni commit yok, olgunluk ölçüsü erken.

## Best practices
- **Senaryo:** İlk iki dakikada kurulum doğrulama → **Nasıl kullanılır:** Bağımsız `npm run doctor` ile ses bankası/Codex/erişilebilir ses girişlerini kontrol edin; `npm test` çevrimdışı çalışır, `npm run check:codex` gerçek bir yazılı komut gönderir
- **Senaryo:** Canlı parça kurma → **Nasıl kullanılır:** Boş partisyondan başlayın, D minor 122 BPM'de "play chords" ile akorları getirin, sonra bas/arp/tef ekleyin; her adımı ayrı söyleyin, tünel ve ölçerler skoru izler
- **Senaryo:** Mırıldanma ile lead → **Nasıl kullanılır:** Mikrofon izni ve kulaklık hazırken **H**'ye basın, kısa boşluk bırakın, ifadeyi söyleyin; perde paneliyle notları izleyin, kayıt sonrası nicemlemeyi bekleyin
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Özel konuşmalarda sürekli dinlemeyi kapatın; kaydı yalnızca bilgisayarda tutmak isterseniz **H/V** yerel kayıtlarını kullanın
- **Senaryo:** Dışa aktarma → **Nasıl kullanılır:** Sayfayı yenilemeden önce mikserdeki **Save WAV** ile bir döngüyü 48 kHz stereo dışa aktarın; kayıtlı vokal çalıyorsa dahil edilir, konuşulan yönler kaydedilmez

## Alternatifler
- **Google'ın orijinal Voice Disco demosu** — aynı performans akışının resmi örneğini görmek istiyorsan; bağımsız proje değil, kendi düzenlemeni yapamazsın
- **Ableton Live / Loopback ile kendi kurulumun** — profesyonel DAW'da sesle kontrol ve çok kanallı kayıt istiyorsan; Codex'in skor düzenleme ve reaktif görseli yoktur
- **Suno/Udio gibi üretken müzik servisleri** — metinden tam parça üretmek yeterliyse; canlı mikrofon girdisi, elle partisyon düzenleme ve yerel çalışma yoktur
- **Yerel DAW (Reaper) + MIDI klavye** — enstrüman çalmayı biliyorsan ve tam kontrol istiyorsan; konuşarak yön verme ve mırıldanmadan nota çevirme yoktur

## Karar özeti
- ✅ **Kullan:** Masaüstünde Chrome + giriş yapmış Codex CLI ile konuşarak, mırıldanarak ve söyleyerek canlı bir disco parçası kurup kaydetmek istiyorsan; yerel kayıtlarla gizliliği koruyacaksan.
- ❌ **Kullanma:** Codex hesabın/planın yoksa ya da Fast/Ultrafast erişimin yoksa; mobilde ya da Chrome dışında çalışman şartsa; sürekli dinlerken özel seslerin hesabına gitmesini göze alamıyorsan.
