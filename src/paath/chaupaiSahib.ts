/**
 * Chaupai Sahib, verses 377-405 with the Svaiya and Dohra: 130 lines, in the
 * order the recording is timed in (chaupaiSahibTimings.ts), so keep that order.
 *
 * Source: screenshots of the sangat's gutka app, kept as it gives them:
 * - Gurmukhi with its vishraams (";" for a main pause, "." for a short one).
 * - Its pronunciation notes, where it has them.
 * - Its transliteration scheme: ⁿ = nasal sound, a small letter below
 *   (ᵣ ₑ ᵤ ₕ) = a half letter written under the one before it, capitals
 *   (A, Y, CHH, KH, DH, J, D, T, L) = the app's own markers for specific letters.
 * - Its English, typos included. (Verse 405's English is the sangat's giani's,
 *   as the app has none.)
 *
 * Six lines (the last of 381, all of 382, the first of 383) weren't in the
 * screenshots: they still have the SikhiToTheMax print's text and spelling.
 */
export interface PaathLine {
  gurmukhi: string;
  /** How to pronounce a tricky word, in Gurmukhi; only on some lines. */
  pronunciation?: string;
  transliteration: string;
  /** Empty where the source gives no English for the line. */
  english: string;
}

export const CHAUPAI_SAHIB: readonly PaathLine[] = [
  { gurmukhi: "ੴ ਸ੍ਰੀ ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫ਼ਤਹ ॥", transliteration: "ek oaⁿkaar sᵣee vaaheguroo jee kee phatah ||", english: "There is one god and Victory is his." },
  { gurmukhi: "ਪਾਤਸਾਹੀ ੧੦ ॥", transliteration: "paatsaahee ੧੦ ||", english: "(By) TheTenth King (Guru)." },
  { gurmukhi: "ਕਬ੍ਯੋ ਬਾਚ ਬੇਨਤੀ ॥", pronunciation: "ਕਬ੍ਯੋ: ਕਬਿਓ।", transliteration: "kabₑo baach bayntee ||", english: "Speech of the poet." },
  { gurmukhi: "ਚੌਪਈ ॥", transliteration: "chaupaee ||", english: "Chaupai" },

  // 377
  { gurmukhi: "ਹਮਰੀ ਕਰੋ; ਹਾਥ ਦੈ ਰੱਛਾ ॥", transliteration: "hamree karo; haath dai raCHHaa ||", english: "Protect me O Lord! with Thine own Hands" },
  { gurmukhi: "ਪੂਰਨ ਹੋਇ; ਚਿਤ ਕੀ ਇੱਛਾ ॥", transliteration: "pooran hoe; chet kee eCHHaa ||", english: "all the desires of my heart be fulfilled." },
  { gurmukhi: "ਤਵ ਚਰਨਨ; ਮਨ ਰਹੈ ਹਮਾਰਾ ॥", pronunciation: "ਚਰਨਨ: ਨੰਨੇ ਪੂਰੇ ਖਿਆਲ ਨਾਲ ਬੋਲੋ ਜੀ।", transliteration: "tav charnan; man rahai hamaaraa ||", english: "Let my mind rest under Thy Feet" },
  { gurmukhi: "ਅਪਨਾ ਜਾਨ; ਕਰੋ ਪ੍ਰਤਿਪਾਰਾ ॥੩੭੭॥", transliteration: "Apnaa jaan; karo pᵣatepaaraa ||੩੭੭||", english: "Sustain me, considering me Thine own.377." },

  // 378
  { gurmukhi: "ਹਮਰੇ ਦੁਸਟ ਸਭੈ; ਤੁਮ ਘਾਵਹੁ ॥", pronunciation: "ਘਾਵ-ਹੁ ਕੰਨੇ ਪੂਰੇ ਚਾੜ ਕੇ ਬੋਲੋ, ਵਾਵੇ ਪੂਰੇ ਸਵਾਰ ਕੇ ਬੋਲੋ ਜੀ।", transliteration: "hamray dustt sabhai; tum ghaavahu ||", english: "Destroy, O Lord! all my enemies and" },
  { gurmukhi: "ਆਪੁ ਹਾਥ ਦੈ; ਮੋਹਿ ਬਚਾਵਹੁ ॥", pronunciation: "ਬਚਾਵ-ਹੁ: ਕੰਨੇ ਪੂਰੇ ਚਾੜ ਕੇ ਬੋਲੋ, ਵਾਵੇ ਪੂਰੇ ਸਵਾਰ ਕੇ ਬੋਲੋ ਜੀ।", transliteration: "aapu haath dai; mohe bachaavahu ||", english: "protect me with Thine won Hands." },
  { gurmukhi: "ਸੁਖੀ ਬਸੈ; ਮੋਰੋ ਪਰਿਵਾਰਾ ॥", transliteration: "sukhee basai; moro parevaaraa ||", english: "May my family live in comfort" },
  { gurmukhi: "ਸੇਵਕ ਸਿੱਖ੍ਯ ਸਭੈ; ਕਰਤਾਰਾ ॥੩੭੮॥", pronunciation: "ਸਿੱਖ੍ਯ: ਸਿੱਖਿਅ।", transliteration: "sayvak seKHₑa sabhai; kartaaraa ||੩੭੮||", english: "and ease alongwith all my servants and disciples.378." },

  // 379
  { gurmukhi: "ਮੋ ਰੱਛਾ; ਨਿਜੁ ਕਰ ਦੈ ਕਰਿਯੈ ॥", pronunciation: "ਕਰਿ-ਯੈ: ਰਾਰੇ ਸਿਹਾਰੀ ਬੋਲੋ ਬਿਹਾਰੀ ਨਹੀ, ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ। ਪ੍ਰੇਮ ਬਿਨੈ: ਜਿਥੇ ਯ ਆਵੇ ਯ ਹੀ ਬੋਲੋ ਜੀ।", transliteration: "mo raCHHaa; neju kar dai kareYai ||", english: "Protect me O Lord! with Thine own Hands" },
  { gurmukhi: "ਸਭ ਬੈਰਨ ਕੌ; ਆਜ ਸੰਘਰਿਯੈ ॥", pronunciation: "ਸੰਘਰਿ-ਯੈ: ਰਾਰੇ ਸਿਹਾਰੀ ਬੋਲੋ ਬਿਹਾਰੀ ਨਹੀ, ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ। ਪ੍ਰੇਮ ਬਿਨੈ: ਜਿਥੇ ਯ ਆਵੇ ਯ ਹੀ ਬੋਲੋ ਜੀ।", transliteration: "sabh bairan kau; aaj saⁿghareYai ||", english: "and destroy this day all my enemies" },
  { gurmukhi: "ਪੂਰਨ ਹੋਇ; ਹਮਾਰੀ ਆਸਾ ॥", transliteration: "pooran hoe; hamaaree aasaa ||", english: "May all the aspirations be fulfilled" },
  { gurmukhi: "ਤੋਰਿ ਭਜਨ ਕੀ; ਰਹੈ ਪਯਾਸਾ ॥੩੭੯॥", pronunciation: "ਪ-ਯਾਸਾ: ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ, ਪਿਆਸਾ ਨਹੀ ਬੋਲਣਾ।", transliteration: "tore bhajan kee; rahai paYaasaa ||੩੭੯||", english: "Let my thirst for Thy Name remain afresh.379." },

  // 380
  { gurmukhi: "ਤੁਮਹਿ ਛਾਡਿ; ਕੋਈ ਅਵਰ ਨ ਧ੍ਯਾਊਂ ॥", pronunciation: "ਧ੍ਯਾਊਂ: ਧਿਆਊਂ।", transliteration: "tumahe chhaadde; koee Avar na dhₑaaooⁿ ||", english: "I may remember none else except Thee" },
  { gurmukhi: "ਜੋ ਬਰ ਚਾਹੌਂ; ਸੁ ਤੁਮ ਤੇ ਪਾਊਂ ॥", transliteration: "jo bar chaahauⁿ; su tum tay paaooⁿ ||", english: "And obtain all the required boons from Thee" },
  { gurmukhi: "ਸੇਵਕ ਸਿੱਖ੍ਯ ਹਮਾਰੇ; ਤਾਰੀਅਹਿ ॥", pronunciation: "ਸਿੱਖ੍ਯ: ਸਿੱਖਿਅ।", transliteration: "sayvak seKHₑa hamaaray; taareeAhe ||", english: "Let my servants and disciples cross the world-ocean" },
  { gurmukhi: "ਚੁਨਿ ਚੁਨਿ ਸਤ੍ਰ ਹਮਾਰੇ; ਮਾਰੀਅਹਿ ॥੩੮੦॥", transliteration: "chune chune satᵣa hamaaray; maareeAhe ||੩੮੦||", english: "All my enemies be singled out and killed.380." },

  // 381
  { gurmukhi: "ਆਪੁ ਹਾਥ ਦੈ; ਮੁਝੈ ਉਬਰਿਯੈ ॥", pronunciation: "ਉਬਰਿ-ਯੈ: ਰਾਰੇ ਸਿਹਾਰੀ ਬੋਲੋ, ਬਿਹਾਰੀ ਨਹੀ, ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ।", transliteration: "aapu haath dai; mujhai ubareYai ||", english: "Protect me O Lord! with Thine own Hands and" },
  { gurmukhi: "ਮਰਨ ਕਾਲ ਕਾ ਤ੍ਰਾਸ; ਨਿਵਰਿਯੈ ॥", pronunciation: "ਨਿਵਰਿ-ਯੈ: ਰਾਰੇ ਸਿਹਾਰੀ ਬੋਲੋ, ਬਿਹਾਰੀ ਨਹੀ, ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ।", transliteration: "maran kaal kaa tᵣaas; nevareYai ||", english: "relieve me form the fear of death" },
  { gurmukhi: "ਹੂਜੋ ਸਦਾ; ਹਮਾਰੇ ਪੱਛਾ ॥", pronunciation: "ਹੂ-ਜੋ।", transliteration: "hoojo sadaa; hamaaray paCHHaa ||", english: "May Thou ever Bestow Thy favours on my side" },
  // Not in the screenshots yet: SikhiToTheMax text.
  { gurmukhi: "ਸ੍ਰੀ ਅਸਿਧੁਜ ਜੂ ਕਰਿਯਹੁ ਰੱਛਾ ॥੩੮੧॥", transliteration: "sree asidhuj joo kariyahu ra'chhaa ||381||", english: "Protect me O Lord! Thou, the Supreme Destroyer.381." },

  // 382 — not in the screenshots yet: SikhiToTheMax text.
  { gurmukhi: "ਰਾਖਿ ਲੇਹੁ ਮੁਹਿ ਰਾਖਨਹਾਰੇ ॥", transliteration: "raakh leh muh raakhanahaare ||", english: "Protect me, O Protector Lord!" },
  { gurmukhi: "ਸਾਹਿਬ ਸੰਤ ਸਹਾਇ ਪਿਯਾਰੇ ॥", transliteration: "saahib sa(n)t sahai piyaare ||", english: "Most dear, the Protector of the Saints:" },
  { gurmukhi: "ਦੀਨ ਬੰਧੁ ਦੁਸਟਨ ਕੇ ਹੰਤਾ ॥", transliteration: "dheen ba(n)dh dhusaTan ke ha(n)taa ||", english: "Friend of poor and the Destroyer of the enemies" },
  { gurmukhi: "ਤੁਮ ਹੋ ਪੁਰੀ ਚਤੁਰ ਦਸ ਕੰਤਾ ॥੩੮੨॥", transliteration: "tum ho puree chatur dhas ka(n)taa ||382||", english: "Thou art the Master of the fourteen worlds.382." },

  // 383 (first line not in the screenshots yet: SikhiToTheMax text)
  { gurmukhi: "ਕਾਲ ਪਾਇ ਬ੍ਰਹਮਾ ਬਪੁ ਧਰਾ ॥", transliteration: "kaal pai brahamaa bap dharaa ||", english: "In due time Brahma appeared in physical form" },
  { gurmukhi: "ਕਾਲ ਪਾਇ; ਸਿਵਜੂ ਅਵਤਰਾ ॥", transliteration: "kaal paae; sevjoo Avtaraa ||", english: "In due time Shiva incarnated" },
  { gurmukhi: "ਕਾਲ ਪਾਇ ਕਰਿ; ਬਿਸਨ ਪ੍ਰਕਾਸਾ ॥", transliteration: "kaal paae kare; besan pᵣakaasaa ||", english: "In due time Vishnu manifested himself" },
  { gurmukhi: "ਸਕਲ ਕਾਲ ਕਾ; ਕੀਆ ਤਮਾਸਾ ॥੩੮੩॥", transliteration: "sakal kaal kaa; keeaa tamaasaa ||੩੮੩||", english: "All this is the play of the Temporal Lord.383." },

  // 384
  { gurmukhi: "ਜਵਨ ਕਾਲ; ਜੋਗੀ ਸਿਵ ਕੀਓ ॥", transliteration: "javan kaal; jogee sev keeo ||", english: "The Temporal Lord, who created Shiva, the Yogi" },
  { gurmukhi: "ਬੇਦ ਰਾਜ; ਬ੍ਰਹਮਾ ਜੂ ਥੀਓ ॥", transliteration: "bayd raaj; bᵣahamaa joo theeo ||", english: "Who created Brahma, the Master of the Vedas" },
  { gurmukhi: "ਜਵਨ ਕਾਲ; ਸਭ ਲੋਕ ਸਵਾਰਾ ॥", transliteration: "javan kaal; sabh lok savaaraa ||", english: "The Temporal Lord who fashioned the entire world" },
  { gurmukhi: "ਨਮਸਕਾਰ ਹੈ ਤਾਹਿ ਹਮਾਰਾ ॥੩੮੪॥", transliteration: "namaskaar hai taahe hamaaraa ||੩੮੪||", english: "I salute the same Lord.384." },

  // 385
  { gurmukhi: "ਜਵਨ ਕਾਲ; ਸਭ ਜਗਤ ਬਨਾਯੋ ॥", pronunciation: "ਬਨਾ-ਯੋ: ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ।", transliteration: "javan kaal; sabh jagat banaaYo ||", english: "The Temporal Lord, who created the whole world" },
  { gurmukhi: "ਦੇਵ ਦੈਤ; ਜੱਛਨ ਉਪਜਾਯੋ ॥", pronunciation: "ਦੈਂਤ। ਉਪਜਾ-ਯੋ: ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ।", transliteration: "dayv dait; jaCHHan upjaaYo ||", english: "Who created gods, demons and yakshas" },
  { gurmukhi: "ਆਦਿ ਅੰਤਿ; ਏਕੈ ਅਵਤਾਰਾ ॥", transliteration: "aade Aⁿte; aykai Avtaaraa ||", english: "He is the only one form the beginning to the end" },
  { gurmukhi: "ਸੋਈ ਗੁਰੂ; ਸਮਝਿਯਹੁ ਹਮਾਰਾ ॥੩੮੫॥", pronunciation: "ਸਮਝਿ-ਯਹੁ: ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ, ਝੱਝੇ ਸਿਹਾਰੀ ਹੀ ਬੋਲੋ, ਬਿਹਾਰੀ ਨਹੀ ਲਾਉਣੀ।", transliteration: "soee guroo; samjheYahu hamaaraa ||੩੮੫||", english: "I consider Him only my Guru.385." },

  // 386
  { gurmukhi: "ਨਮਸਕਾਰ. ਤਿਸਹੀ ਕੋ; ਹਮਾਰੀ ॥", transliteration: "namaskaar. tesahee ko; hamaaree ||", english: "I salute Him, non else, but Him" },
  { gurmukhi: "ਸਕਲ ਪ੍ਰਜਾ; ਜਿਨ ਆਪ ਸਵਾਰੀ ॥", transliteration: "sakal pᵣajaa; jen aap savaaree ||", english: "Who has created Himself and His subject" },
  { gurmukhi: "ਸਿਵਕਨ ਕੋ; ਸਵਗੁਨ ਸੁਖ ਦੀਓ ॥", transliteration: "sevkan ko; savgun sukh deeo ||", english: "He bestows Divine virtues and happiness on His servants" },
  { gurmukhi: "ਸੱਤ੍ਰੁਨ ਕੋ; ਪਲ ਮੋ ਬਧ ਕੀਓ ॥੩੮੬॥", transliteration: "satᵣun ko; pal mo badh keeo ||੩੮੬||", english: "He destroys the enemies instantly.386." },

  // 387
  { gurmukhi: "ਘਟ ਘਟ ਕੇ; ਅੰਤਰ ਕੀ ਜਾਨਤ ॥", pronunciation: "ਘਟ ਘਟ: ਪੋਲੇ ਬੋਲੋ ਜੀ।", transliteration: "ghatt ghatt kay; Aⁿtar kee jaanat ||", english: "He knows the inner feelings of every heart" },
  { gurmukhi: "ਭਲੇ ਬੁਰੇ ਕੀ; ਪੀਰ ਪਛਾਨਤ ॥", transliteration: "bhalay buray kee; peer pachhaanat ||", english: "He knows the anguish of both good and bad" },
  { gurmukhi: "ਚੀਟੀ ਤੇ; ਕੁੰਚਰ ਅਸਥੂਲਾ ॥", transliteration: "cheettee tay; kuⁿchar Asthoolaa ||", english: "From the ant to the solid elephant" },
  { gurmukhi: "ਸਭ ਪਰ ਕ੍ਰਿਪਾ ਦ੍ਰਿਸਟਿ ਕਰ; ਫੂਲਾ ॥੩੮੭॥", transliteration: "sabh par kᵣepaa dᵣestte kar; phoolaa ||੩੮੭||", english: "He casts His Graceful glance on all and feels pleased.387." },

  // 388
  { gurmukhi: "ਸੰਤਨ ਦੁਖ ਪਾਏ ਤੇ; ਦੁਖੀ ॥", pronunciation: "ਦੁੱਖ। ਦੁਖੀ ਪੋਲਾ ਬੋਲੋ।", transliteration: "saⁿtan dukh paa-ay tay; dukhee ||", english: "He is painful, when He sees His saints in grief" },
  { gurmukhi: "ਸੁਖ ਪਾਏ ਸਾਧਨ ਕੇ; ਸੁਖੀ ॥", pronunciation: "ਸੁਖ, ਸੁਖੀ ਪੋਲੇ ਬੋਲੋ ਜੀ।", transliteration: "sukh paa-ay saadhan kay; sukhee ||", english: "He is happy, when His saints are happy." },
  { gurmukhi: "ਏਕ ਏਕ ਕੀ; ਪੀਰ ਪਛਾਨੈ ॥", transliteration: "ayk ayk kee; peer pachhaanai ||", english: "He knows the agony of everyone" },
  { gurmukhi: "ਘਟ ਘਟ ਕੇ; ਪਟ ਪਟ ਕੀ ਜਾਨੈ ॥੩੮੮॥", pronunciation: "ਘਟ ਘਟ, ਪਟ ਪਟ: ਪੋਲੇ ਬੋਲੋ ਜੀ।", transliteration: "ghatt ghatt kay; patt patt kee jaanai ||੩੮੮||", english: "He knows the innermost secrets of every heart.388." },

  // 389
  { gurmukhi: "ਜਬ ਉਦਕਰਖ ਕਰਾ; ਕਰਤਾਰਾ ॥", transliteration: "jab udkarakh karaa; kartaaraa ||", english: "When the Creator projected Himself," },
  { gurmukhi: "ਪ੍ਰਜਾ ਧਰਤ; ਤਬ ਦੇਹ ਅਪਾਰਾ ॥", pronunciation: "ਦੇਹ: ਲਾਂ ਲੰਬੀ ਬੋਲ ਕੇ, ਹਾਹਾ ਮੁਕਤਾ ਉਚਾਰੋ, ਹਾਹੇ ਸਿਹਾਰੀ ਨਹੀਂ ਲਾਉਣੀ।", transliteration: "pᵣajaa dhart; tab dayh Apaaraa ||", english: "His creation manifested itself in innumerable forms" },
  { gurmukhi: "ਜਬ ਆਕਰਖ; ਕਰਤ ਹੋ ਕਬਹੂੰ ॥", pronunciation: "ਆ-ਕਰਖ: ਐੜੇ ਦਾ ਕੰਨਾ ਖੋਲ੍ਹ ਕੇ ਬੋਲੋ ਜੀ।", transliteration: "jab aakarakh; karat ho kabahooⁿ ||", english: "When at any time He withdraws His creation," },
  { gurmukhi: "ਤੁਮ ਮੈਂ ਮਿਲਤ; ਦੇਹ ਧਰ ਸਭਹੂੰ ॥੩੮੯॥", transliteration: "tum maiⁿ melat; dayh dhar sabhahooⁿ ||੩੮੯||", english: "all the physical forms are merged in Him.389." },

  // 390
  { gurmukhi: "ਜੇਤੇ ਬਦਨ; ਸ੍ਰਿਸਟਿ ਸਭ ਧਾਰੈ ॥", transliteration: "jaytay badan; sᵣestte sabh dhaarai ||", english: "All the bodies of living beings created in the world" },
  { gurmukhi: "ਆਪੁ ਆਪਨੀ ਬੂਝਿ; ਉਚਾਰੈ ॥", pronunciation: "ਬੂੱਝਿ", transliteration: "aapu aapnee boojhe; uchaarai ||", english: "speak about Him according to their understanding" },
  { gurmukhi: "ਤੁਮ ਸਭ ਹੀ ਤੇ ਰਹਤ ਨਿਰਾਲਮ ॥", pronunciation: "ਰਹਤ: ਤਿਨੇ ਅੱਖਰ ਮੁਕਤੇ ਬੋਲੋ ਜੀ।", transliteration: "tum sabh hee tay rahat neraalam ||", english: "But Thou, O Lord! live quite apart from everything" },
  { gurmukhi: "ਜਾਨਤ ਬੇਦ ਭੇਦ; ਅਰੁ ਆਲਮ ॥੩੯੦॥", transliteration: "jaanat bayd bhayd; Aru aalam ||੩੯੦||", english: "this fact is know to the Vedas and the learned.390." },

  // 391
  { gurmukhi: "ਨਿਰੰਕਾਰ ਨ੍ਰਿਬਿਕਾਰ; ਨ੍ਰਿਲੰਭ ॥", transliteration: "neraⁿkaar nᵣebekaar; nᵣelaⁿbh ||", english: "The Lord is Formless, Sinless and shelterless:" },
  { gurmukhi: "ਆਦਿ ਅਨੀਲ; ਅਨਾਦਿ ਅਸੰਭ ॥", transliteration: "aade Aneel; Anaade Asaⁿbh ||", english: "He is the Primal Power, without Blemish, without Beginning and Unborn" },
  { gurmukhi: "ਤਾ ਕਾ; ਮੂੜ੍ਹ ਉਚਾਰਤ ਭੇਦਾ ॥", transliteration: "taa kaa; moorrₕa uchaarat bhaydaa ||", english: "The fool claims boastfully about the knowledge of His secrets," },
  { gurmukhi: "ਜਾ ਕੋ ਭੇਵ; ਨ ਪਾਵਤ ਬੇਦਾ ॥੩੯੧॥", pronunciation: "ਬੇਦਾਂ।", transliteration: "jaa ko bhayv; na paavat baydaa ||੩੯੧||", english: "which even the Vedas do not know.391." },

  // 392
  { gurmukhi: "ਤਾ ਕੌ; ਕਰਿ ਪਾਹਨ ਅਨੁਮਾਨਤ ॥", transliteration: "taa kau; kare paahan anumaanat ||", english: "The fool considers Him a stone," },
  { gurmukhi: "ਮਹਾ ਮੂੜ੍ਹ; ਕਛੁ ਭੇਦ ਨ ਜਾਨਤ ॥", transliteration: "mahaa moorrₕa; kachhu bhayd na jaanat ||", english: "but the great fool does not know any secret" },
  { gurmukhi: "ਮਹਾਂਦੇਵ ਕੌਂ; ਕਹਤ ਸਦਾ ਸਿਵ ॥", pronunciation: "ਕਹਤ: ਤਿਨੇ ਅੱਖਰ ਮੁਕਤੇ ਬੋਲੋ ਜੀ।", transliteration: "mahaaⁿdayv kau; kahat sadaa sev ||", english: "He calls Shiva “The Eternal Lord," },
  { gurmukhi: "ਨਿਰੰਕਾਰ ਕਾ; ਚੀਨਤ ਨਹਿ ਭਿਵ ॥੩੯੨॥", pronunciation: "ਨ-ਹਿ।", transliteration: "neraⁿkaar kaa; cheenat nahe bhev ||੩੯੨||", english: "“but he does not know the secret of the Formless Lord.392." },

  // 393
  { gurmukhi: "ਆਪੁ ਆਪੁਨੀ; ਬੁਧਿ ਹੈ ਜੇਤੀ ॥", pronunciation: "ਬੁੱਧਿ।", transliteration: "aapu aapunee; budhe hai jaytee ||", english: "According to ones won intellect," },
  { gurmukhi: "ਬਰਨਤ ਭਿੰਨ ਭਿੰਨ; ਤੁਹਿ ਤੇਤੀ ॥", transliteration: "barnat bheⁿn bheⁿn; tuhe taytee ||", english: "one describes Thee differently" },
  { gurmukhi: "ਤੁਮਰਾ ਲਖਾ ਨ ਜਾਇ ਪਸਾਰਾ ॥", pronunciation: "ਲਖਾ: ਪੋਲਾ ਬੋਲੋ ਜੀ।", transliteration: "tumraa lakhaa na jaae pasaaraa ||", english: "The limits of Thy creation cannot be known" },
  { gurmukhi: "ਕਿਹ ਬਿਧਿ ਸਜਾ; ਪ੍ਰਥਮ ਸੰਸਾਰਾ ॥੩੯੩॥", pronunciation: "ਕਿਹ: ਕੱਕੇ ਨੂੰ ਸਿਹਾਰੀ, ਹਾਹਾ ਮੁਕਤਾ ਖਿਆਲ ਨਾਲ ਬੋਲੋ ਜੀ। ਪ੍ਰਥਮ: ਸਾਰੇ ਅੱਖਰ ਮੁਕਤੇ ਬੋਲੋ. ਰਾਰੇ ਸਿਹਾਰੀ ਨਹੀ ਲਾਉਣੀ।", transliteration: "keha bedhe sajaa; pᵣatham saⁿsaaraa ||੩੯੩||", english: "and how the world was fashioned in the beginning?393." },

  // 394
  { gurmukhi: "ਏਕੈ ਰੂਪ; ਅਨੂਪ ਸਰੂਪਾ ॥", transliteration: "aykai roop; Anoop saroopaa ||", english: "He hath only one unparalleled Form" },
  { gurmukhi: "ਰੰਕ ਭਯੋ; ਰਾਵ ਕਹੀ ਭੂਪਾ ॥", pronunciation: "ਭਯੋ: ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ।", transliteration: "raⁿk bhaYo; raav kahee bhoopaa ||", english: "He manifests Himself as a poor man or a king at different places" },
  { gurmukhi: "ਅੰਡਜ ਜੇਰਜ ਸੇਤਜ ਕੀਨੀ ॥", transliteration: "Aⁿddaj jayraj saytaj keenee ||", english: "He created creatures from eggs, wombs and perspiration" },
  { gurmukhi: "ਉਤਭੁਜ ਖਾਨਿ; ਬਹੁਰਿ ਰਚਿ ਦੀਨੀ ॥੩੯੪॥", transliteration: "utbhuj khaane; bahure rache deenee ||੩੯੪||", english: "Then He created the vegetable kingdom.394." },

  // 395
  { gurmukhi: "ਕਹੂੰ ਫੂਲਿ; ਰਾਜਾ ਹ੍ਵੈ ਬੈਠਾ ॥", pronunciation: "ਹ੍ਵੈ: ਅਧਾ ਵਾਵਾ ਪੋਲਾ ਬੋਲੋ।", transliteration: "kahooⁿ phoole; raajaa hᵤai baitthaa ||", english: "Somewhere He sits joyfully as a king" },
  { gurmukhi: "ਕਹੂੰ ਸਿਮਟਿ; ਭਯੋ ਸੰਕਰ ਇਕੈਠਾ ॥", pronunciation: "ਭਯੋ: ਯ ਪੂਰਾ ਬੋਲੋ ਜੀ।", transliteration: "kahooⁿ sematte; bhaYo saⁿkar ekaitthaa ||", english: "Somewhere He contracts Himself as Shiva, the Yogi" },
  { gurmukhi: "ਸਿਗਰੀ ਸ੍ਰਿਸਟਿ ਦਿਖਾਇ ਅਚੰਭਵ ॥", transliteration: "segree sᵣestte dekhaae Achaⁿbhav ||", english: "All His creation unfolds wonderful things" },
  { gurmukhi: "ਆਦਿ ਜੁਗਾਦਿ ਸਰੂਪ ਸੁਯੰਭਵ ॥੩੯੫॥", pronunciation: "ਜੁੱਗਾਦਿ। ਸੁਯੰਭਵ: ਯ ਪੂਰਾ ਬੋਲੋ ਜੀ।", transliteration: "aade jugaade saroop suyaⁿbhav ||੩੯੫||", english: "He, the Primal Power, is from the beginning and Self-Existent.395." },

  // 396
  { gurmukhi: "ਅਬ ਰੱਛਾ ਮੇਰੀ; ਤੁਮ ਕਰੋ ॥", transliteration: "Ab raCHHaa mayree; tum karo ||", english: "O Lord! keep me now under Thy protection" },
  { gurmukhi: "ਸਿੱਖ੍ਯ ਉਬਾਰਿ; ਅਸਿੱਖ੍ਯ ਸੰਘਰੋ ॥", pronunciation: "ਸਿੱਖ੍ਯ: ਸਿੱਖਿਅ। ਅਸਿੱਖ੍ਯ: ਅਸਿੱਖਿਅ।", transliteration: "seKHₑa ubaare; AseKHₑa saⁿgharo ||", english: "Protect my disciples and destroy my enemies" },
  { gurmukhi: "ਦੁਸਟ ਜਿਤੇ; ਉਠਵਤ ਉਤਪਾਤਾ ॥", transliteration: "dustt jetay; utthvat utpaataa ||", english: "All the villains creations outrage" },
  { gurmukhi: "ਸਕਲ ਮਲੇਛ; ਕਰੋ ਰਣ ਘਾਤਾ ॥੩੯੬॥", pronunciation: "ਮਲੇਛ: ਛੱਛਾ ਉਚਾਰੋ, ਸ਼ਸ਼ਾ ਨਹੀ।", transliteration: "sakal malaychh; karo rann ghaataa ||੩੯੬||", english: "and all the infidels be destroyed in the battlefield.396." },

  // 397
  { gurmukhi: "ਜੇ ਅਸਿਧੁਜ; ਤਵ ਸਰਨੀ ਪਰੇ ॥", transliteration: "jay Asedhuj; tav sarnee paray ||", english: "O Supreme Destroyer! those who sought Thy refuge," },
  { gurmukhi: "ਤਿਨ ਕੇ ਦੁਸਟ; ਦੁਖਿਤ ਹ੍ਵੈ ਮਰੇ ॥", transliteration: "ten kay dustt; dukhet hᵤai maray ||", english: "their enemies met painful death" },
  { gurmukhi: "ਪੁਰਖ ਜਵਨ; ਪਗ ਪਰੇ ਤਿਹਾਰੇ ॥", pronunciation: "ਪਗ: ਪੋਲਾ ਬੋਲੋ ਜੀ।", transliteration: "purakh javan; pag paray tehaaray ||", english: "The persons who fell at Thy Feet," },
  { gurmukhi: "ਤਿਨ ਕੇ; ਤੁਮ ਸੰਕਟ ਸਭ ਟਾਰੇ ॥੩੯੭॥", transliteration: "ten kay; tum saⁿkatt sabh ttaaray ||੩੯੭||", english: "thou didst remove all their troubles.397." },

  // 398
  { gurmukhi: "ਜੋ ਕਲਿ ਕੋ; ਇਕ ਬਾਰ ਧਿਐਹੈ ॥", pronunciation: "ਧਿਐ-ਹੈ।", transliteration: "jo kale ko; ek baar dheaihai ||", english: "" },
  { gurmukhi: "ਤਾ ਕੇ; ਕਾਲ ਨਿਕਟਿ ਨਹਿ ਐਹੈ ॥", pronunciation: "ਐ-ਹੈ।", transliteration: "taa kay; kaal nekatte nahe aihai ||", english: "Those who meditate even on the Supreme Destroyer, the death cannot approach them" },
  { gurmukhi: "ਰੱਛਾ ਹੋਇ ਤਾਹਿ; ਸਭ ਕਾਲਾ ॥", transliteration: "raCHHaa hoe taahe; sabh kaalaa ||", english: "They remain protected at all times" },
  { gurmukhi: "ਦੁਸਟ ਅਰਿਸਟ; ਟਰੈਂ ਤਤਕਾਲਾ ॥੩੯੮॥", pronunciation: "ਤੱਤਕਾਲਾ", transliteration: "dustt Arestt; ttaraiⁿ tatkaalaa ||੩੯੮||", english: "Their enemies and troubles come to and end instantly.398." },

  // 399
  { gurmukhi: "ਕ੍ਰਿਪਾ ਦ੍ਰਿਸਟਿ; ਤਨ ਜਾਹਿ ਨਿਹਰਿਹੋ ॥", pronunciation: "ਨਿ-ਹਰਿ-ਹੋ।", transliteration: "kᵣepaa dᵣestte; tan jaahe nehareho ||", english: "Upon whomsoever Thou dost cast Thy favourable glance," },
  { gurmukhi: "ਤਾ ਕੇ ਤਾਪ; ਤਨਕ ਮਹਿ ਹਰਿਹੋ ॥", pronunciation: "ਹਰਿ-ਹੋ।", transliteration: "taa kay taap; tanak mahe hareho ||", english: "they are absolved of sins instantly" },
  { gurmukhi: "ਰਿੱਧਿ ਸਿੱਧਿ; ਘਰ ਮੋ ਸਭ ਹੋਈ ॥", transliteration: "reDHe seDHe; ghar mo sabh hoee ||", english: "They have all the worldly and spiritual pleasures in their homes" },
  { gurmukhi: "ਦੁਸਟ ਛਾਹ; ਛ੍ਵੈ ਸਕੈ ਨ ਕੋਈ ॥੩੯੯॥", pronunciation: "ਛ੍ਵੈ: ਅਧਾ ਵਾਵਾ ਪੋਲਾ ਬੋਲੋ।", transliteration: "dustt chhaah; chhᵤai sakai na koee ||੩੯੯||", english: "None of their enemies can even touch their shadow.399." },

  // 400
  { gurmukhi: "ਏਕ ਬਾਰ; ਜਿਨ ਤੁਮੈ ਸੰਭਾਰਾ ॥", transliteration: "ayk baar; jen tumai saⁿbhaaraa ||", english: "He, who remembered Thee even once," },
  { gurmukhi: "ਕਾਲ ਫਾਸ ਤੇ; ਤਾਹਿ ਉਬਾਰਾ ॥", transliteration: "kaal phaas tay; taahe ubaaraa ||", english: "thou didst protect him from the noose of death" },
  { gurmukhi: "ਜਿਨ ਨਰ; ਨਾਮ ਤਿਹਾਰੋ ਕਹਾ ॥", transliteration: "jen nar; naam tehaaro kahaa ||", english: "Those persons, who repeated Thy Name," },
  { gurmukhi: "ਦਾਰਿਦ ਦੁਸਟ; ਦੋਖ ਤੇ ਰਹਾ ॥੪੦੦॥", transliteration: "daared dustt; dokh tay rahaa ||੪੦੦||", english: "they were saved from poverty and attacks of enemies.400." },

  // 401
  // English: cut off in the screenshot, so this is still the SikhiToTheMax translation.
  { gurmukhi: "ਖੜਗਕੇਤ; ਮੈ ਸਰਣਿ ਤਿਹਾਰੀ ॥", pronunciation: "ਬਿਸ੍ਰਾਮ ਖਿਆਲ ਨਾਲ ਲਾਉ।", transliteration: "kharragkayt; mai saranne tehaaree ||", english: "O Immortal Being (with the sword on Your banner)! I am under Your protection." },
  { gurmukhi: "ਆਪੁ ਹਾਥ ਦੈ; ਲੇਹੁ ਉਬਾਰੀ ॥", transliteration: "aapu haath dai; layhu ubaaree ||", english: "Bestow thy help own me at all places protect me from the design of my enemies. 401." },
  { gurmukhi: "ਸਰਬ ਠੌਰ; ਮੋ ਹੋਹੁ ਸਹਾਈ ॥", transliteration: "sarab tthaur; mo hohu sahaaee ||", english: "" },
  { gurmukhi: "ਦੁਸਟ ਦੋਖ ਤੇ; ਲੇਹੁ ਬਚਾਈ ॥੪੦੧॥", transliteration: "dustt dokh tay; layhu bachaaee ||੪੦੧||", english: "Bestow Thy help on me at all places and protect me from the designs of my enemies.401." },

  // 402
  { gurmukhi: "ਕ੍ਰਿਪਾ ਕਰੀ; ਹਮ ਪਰ ਜਗਮਾਤਾ ॥", pronunciation: "ਜਗਮਾਤਾ: ਜੱਗ, ਮਾਤਾ ਪੋਲਾ ਬੋਲੋ ਜੀ।", transliteration: "kᵣepaa karee; ham par jagamaataa ||", english: "The Mother of the world has been kind towards me" },
  { gurmukhi: "ਗ੍ਰੰਥ ਕਰਾ ਪੂਰਨ; ਸੁਭ ਰਾਤਾ ॥", transliteration: "gᵣaⁿth karaa pooran; subh raataa ||", english: "and I have completed the book this auspicious night" },
  { gurmukhi: "ਕਿਲਬਿਖ ਸਕਲ ਦੇਹ ਕੋ; ਹਰਤਾ ॥", transliteration: "kelbekh sakal dayh ko; hartaa ||", english: "The Lord is the destroyer of all the sins of the body" },
  { gurmukhi: "ਦੁਸਟ ਦੋਖਿਯਨ ਕੋ; ਛੈ ਕਰਤਾ ॥੪੦੨॥", pronunciation: "ਦੋਖਿ-ਯਨ: ਯ ਤਾਲੂ ਤੋਂ ਬੋਲੋ ਜੀ, ਖੱਖੇ ਬਿਹਾਰੀ ਨਹੀ ਲਾਉਣੀ।", transliteration: "dustt dokheYan ko; chhai kartaa ||੪੦੨||", english: "and all the malicious and wicked persons.402." },

  // 403
  { gurmukhi: "ਸ੍ਰੀ ਅਸਿਧੁਜ; ਜਬ ਭਏ ਦਇਆਲਾ ॥", pronunciation: "ਦ-ਇਆਲਾ: ਦੱਦਾ ਮੁਕਤਾ, ਦੱਦੇ ਸਿਹਾਰੀ ਨਹੀ ਬੋਲਣੀ।", transliteration: "sᵣee Asedhuj; jab bhay daeaalaa ||", english: "When Mahakal became kind," },
  { gurmukhi: "ਪੂਰਨ ਕਰਾ ਗ੍ਰੰਥ; ਤਤਕਾਲਾ ॥", transliteration: "pooran karaa gᵣaⁿth; tatkaalaa ||", english: "he immediately caused me to complete this book" },
  { gurmukhi: "ਮਨ ਬਾਂਛਤ ਫਲ; ਪਾਵੈ ਸੋਈ ॥", transliteration: "man baaⁿchhat phal; paavai soee ||", english: "He will obtain the fruit desired by the mind (who will read or listen to this book)" },
  { gurmukhi: "ਦੂਖ ਨ ਤਿਸੈ; ਬਿਆਪਤ ਕੋਈ ॥੪੦੩॥", transliteration: "dookh na tesai; beaapat koee ||੪੦੩||", english: "and no suffering will occur to him.403." },

  // Arril, 404
  { gurmukhi: "ਅੜਿੱਲ ॥", transliteration: "ArreL ||", english: "ARRIL" },
  { gurmukhi: "ਸੁਨੈ ਗੁੰਗ ਜੋ ਯਾਹਿ; ਸੁ ਰਸਨਾ ਪਾਵਈ ॥", transliteration: "sunai guⁿg jo Yaahe; su rasnaa paavaee ||", english: "The dumb, who will listen to it, will be blessed with the tongue to speak" },
  { gurmukhi: "ਸੁਨੈ ਮੂੜ ਚਿਤ ਲਾਇ; ਚਤੁਰਤਾ ਆਵਈ ॥", transliteration: "sunai moorr chet laae; chaturtaa aavaee ||", english: "The fool, who will listen to it attentively, will get wisdom" },
  { gurmukhi: "ਦੂਖ ਦਰਦ ਭੌ; ਨਿਕਟ ਨ. ਤਿਨ ਨਰ ਕੇ ਰਹੈ ॥", transliteration: "dookh dard bhau; nekatt na. ten nar kay rahai ||", english: "That person will be absolved of suffering, pain or fear," },
  { gurmukhi: "ਹੋ ਜੋ ਯਾਕੀ ਇਕ ਬਾਰ; ਚੌਪਈ ਕੋ ਕਹੈ ॥੪੦੪॥", transliteration: "ho jo Yaakee ek baar; chaupaee ko kahai ||੪੦੪||", english: "Who will even once recite this Chaupai-prayer.404." },

  // Chaupai, 405. The app has no English here: this is the sangat's giani's
  // translation. Its first sentence covers the first two lines, so it sits on
  // the second, as the app does with a translation that spans lines.
  { gurmukhi: "ਚੌਪਈ ॥", transliteration: "chaupaee ||", english: "CHAUPAI" },
  { gurmukhi: "ਸੰਬਤ ਸੱਤ੍ਰਹ; ਸਹਸ ਭਣਿੱਜੈ ॥", transliteration: "saⁿbat saTᵣaha; sahas bhanneJai ||", english: "" },
  { gurmukhi: "ਅਰਧ ਸਹਸ; ਫੁਨਿ ਤੀਨਿ ਕਹਿੱਜੈ ॥", transliteration: "Aradh sahas; phune teene kaheJai ||", english: "It was Bikrami 1753" },
  { gurmukhi: "ਭਾਦ੍ਰਵ ਸੁਦੀ ਅਸਟਮੀ; ਰਵਿਵਾਰਾ ॥", transliteration: "bhaadᵣav sudee Asttmee; ravevaaraa ||", english: "the eighth Sudi of the month of Bhadon on a Sunday" },
  { gurmukhi: "ਤੀਰ ਸਤੁੱਦ੍ਰਵ; ਗ੍ਰੰਥ ਸੁਧਾਰਾ ॥੪੦੫॥", transliteration: "teer satuDᵣav; gᵣaⁿth sudhaaraa ||੪੦੫||", english: "The book was completed on the banks of the Sutlej.405." },

  // Svaiya
  { gurmukhi: "ਸ੍ਵੈਯਾ ॥", transliteration: "sᵤaiYaa ||", english: "SWAYYA" },
  { gurmukhi: "ਪਾਂਇ ਗਹੇ ਜਬ ਤੇ ਤੁਮਰੇ; ਤਬ ਤੇ ਕੋਊ ਆਂਖ ਤਰੇ ਨਹੀ ਆਨ੍ਯੋ ॥", transliteration: "paaⁿe gahay jab tay tumray; tab tay ko-oo aaⁿkh taray nahee aanₑo ||", english: "O God! the day when I caught hold of your feet, I do not bring anyone else under my sight" },
  { gurmukhi: "ਰਾਮ ਰਹੀਮ ਪੁਰਾਨ ਕੁਰਾਨ; ਅਨੇਕ ਕਹੈਂ ਮਤ; ਏਕ ਨ ਮਾਨ੍ਯੋ ॥", transliteration: "raam raheem puraan kuraan; Anayk kahaiⁿ mat; ayk na maanₑo ||", english: "None other is liked by me now the Puranas and the Quran try to know Thee by the names of Ram and Rahim and talk about you through several stories," },
  { gurmukhi: "ਸਿੰਮ੍ਰਿਤਿ ਸਾਸਤ੍ਰ ਬੇਦ ਸਭੈ; ਬਹੁ ਭੇਦ ਕਹੈਂ; ਹਮ ਏਕ ਨ ਜਾਨ੍ਯੋ ॥", transliteration: "seⁿmᵣete saastᵣa bayd sabhai; bahu bhayd kahaiⁿ; ham ayk na jaanₑo ||", english: "The Simritis, Shastras and Vedas describe several mysteries of yours, but I do not agree with any of them." },
  { gurmukhi: "ਸ੍ਰੀ ਅਸਿਪਾਨ ਕ੍ਰਿਪਾ ਤੁਮਰੀ ਕਰਿ; ਮੈ ਨ ਕਹ੍ਯੋ; ਸਭ ਤੋਹਿ ਬਖਾਨ੍ਯੋ ॥੮੬੩॥", transliteration: "sᵣee Asepaan kᵣepaa tumree kare; mai na kahₑo; sabh tohe bakhaanₑo ||੮੬੩||", english: "O sword-wielder God! This all has been described by Thy Grace, what power can I have to write all this?.863." },

  // Dohra
  { gurmukhi: "ਦੋਹਰਾ ॥", transliteration: "dohraa ||", english: "DOHRA" },
  { gurmukhi: "ਸਗਲ ਦੁਆਰ ਕਉ ਛਾਡਿ ਕੈ; ਗਹਿਓ ਤੁਹਾਰੋ ਦੁਆਰ ॥", transliteration: "sagal duaar ku chhaadde kai; gaheo tuhaaro duaar ||", english: "O Lord! I have forsaken all other doors and have caught hold of only Thy door. O Lord! Thou has caught hold of my arm" },
  { gurmukhi: "ਬਾਂਹਿ ਗਹੇ ਕੀ ਲਾਜ ਅਸ; ਗੋਬਿੰਦ ਦਾਸ ਤੁਹਾਰ ॥੮੬੪॥", transliteration: "baaⁿhe gahay kee laaj As; gobeⁿd daas tuhaar ||੮੬੪||", english: "I, Govind, am Thy serf, kindly take (care of me and) protect my honour.864." },
];
