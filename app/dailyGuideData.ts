// Daily guidance for each day of Ramadhan, adapted from
// "A Guide to the Best Ramadhan Yet" — The Ramadhan Baby (1441AH / 2020).

export type DailyGuide = {
  /** Aqeedah theme for the day, with its Qur'anic reference. */
  theme: { text: string; ref: string };
  /** Ayah for reflection. */
  ayah: { text: string; ref: string };
  /** Qur'anic du'a: transliteration, translation and reference. */
  dua: { transliteration: string; translation: string; ref: string };
  /** Gratitude prompt — completes "Alhamdulillah for …". */
  gratitude: string;
  /** Short reminder / action for the day. */
  tip: string;
};

export const dailyGuide: DailyGuide[] = [
  {
    theme: { text: "Your Lord, your creator is one", ref: "Al-Anbiya Q21:25" },
    ayah: { text: "And do not consume one another's wealth unjustly or send it [in bribery] to the rulers in order that [they might aid] you [to] consume a portion of the wealth of the people in sin, while you know [it is unlawful].", ref: "Q2:188" },
    dua: { transliteration: "Rabbi innee dhalamtu nafsee faghfir lee", translation: "My Lord, I have indeed wronged myself, so forgive me.", ref: "Q28:16" },
    gratitude: "witnessing the beginning of the month",
    tip: "What a blessing to witness another Ramadhan",
  },
  {
    theme: { text: "Your Lord, nothing compares to Him", ref: "Ash-Shuraa Q42:11" },
    ayah: { text: "If Allah should aid you, no one can overcome you; but if He should forsake you, who is there that can aid you after Him? And upon Allah let the believers rely.", ref: "Q3:160" },
    dua: { transliteration: "Rabbana ‘alayka tawakkalna wa ilayka anabna wa ilaykal maseer", translation: "Our Lord, in You we put our trust, to You we turn in repentance, and to You is our final return.", ref: "Q60:4" },
    gratitude: "help in times of need",
    tip: "Pray to Allah for me instead of praising me",
  },
  {
    theme: { text: "Your Lord, nothing is impossible for Him", ref: "Faatir Q35:44" },
    ayah: { text: "They receive good tidings of favour from Allah and bounty and [of the fact] that Allah does not allow the reward of believers to be lost.", ref: "Q3:171" },
    dua: { transliteration: "Rabbana amanna bima anzalta wattaba‘nar-rasoola faktubna ma‘ash-shaahideen", translation: "Our Lord, we believe in what You have sent down, and we follow the Messenger, so write us down among those who bear witness (to the truth).", ref: "Q3:53" },
    gratitude: "things that didn’t work out",
    tip: "Forgive yourself",
  },
  {
    theme: { text: "Your Lord, He has no partner", ref: "Al-Baqarah Q2:163, Ar-Ra’d Q13:16" },
    ayah: { text: "That is only Satan who frightens [you] of his supporters. So fear them not, but fear Me, if you are [indeed] believers.", ref: "Q3:175" },
    dua: { transliteration: "Rabbi zidnee ‘ilma", translation: "My Lord, increase me in knowledge.", ref: "Q20:114" },
    gratitude: "a solid support system",
    tip: "Show mercy to the children and the elderly",
  },
  {
    theme: { text: "The Creator: eternal without a beginning, everlasting without an end", ref: "Al-Hadeed Q57:3, At-Toor Q52:35, Al-An’aam Q6:102" },
    ayah: { text: "Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection. So he who is drawn away from the Fire and admitted to Paradise has attained [his desire]. And what is the life of this world except the enjoyment of delusion.", ref: "Q3:185" },
    dua: { transliteration: "Rabbighfir warham wa anta khayrur-raahimeen", translation: "My Lord, forgive (me) and have mercy (on me), for You are the best of those who show mercy!", ref: "Q23:118" },
    gratitude: "my mother",
    tip: "Be fair in all your dealings",
  },
  {
    theme: { text: "The Creator: the creatures point to Him", ref: "Al-An’aam Q6:102" },
    ayah: { text: "And to Allah belongs the dominion of the heavens and the earth, and Allah is over all things competent.", ref: "Q3:189" },
    dua: { transliteration: "Rabbana la taj‘alna ma‘al qawmidh-dhalimeen", translation: "Our Lord, do not place us with the people who are wrongdoers.", ref: "Q7:47" },
    gratitude: "my father",
    tip: "Respect others",
  },
  {
    theme: { text: "The Creator: He wills and He wills", ref: "An-Nisaa’ Q4:26, Al-Baqarah Q2:253" },
    ayah: { text: "Our Lord, and grant us what You promised us through Your messengers and do not disgrace us on the Day of Resurrection. Indeed, You do not fail in [Your] promise.", ref: "Q3:194" },
    dua: { transliteration: "Rabbana atmim lana noorana waghfir lana, innaka ‘ala kulli shay’in qadeer", translation: "Our Lord, keep perfect our light for us and grant us forgiveness. Verily, You are able to do all things.", ref: "Q66:8" },
    gratitude: "my siblings",
    tip: "Play your role within the home",
  },
  {
    theme: { text: "The Creator: no imagination can fathom Him", ref: "Al-Hashr Q59:23-24" },
    ayah: { text: "But those who feared their Lord will have gardens beneath which rivers flow, abiding eternally therein, as accommodation from Allah. And that which is with Allah is best for the righteous.", ref: "Q3:198" },
    dua: { transliteration: "Rabbi hab lee minas-saaliheen", translation: "My Lord, grant me (offspring) from among the righteous.", ref: "Q37:100" },
    gratitude: "the intellect and senses",
    tip: "Be dutiful to your parents",
  },
  {
    theme: { text: "Our Lord: not in the hue of man", ref: "Ash-Shuraa Q42:11" },
    ayah: { text: "And give to the orphans their properties and do not substitute the defective [of your own] for the good [of theirs]. And do not consume their properties into your own. Indeed, that is ever a great sin.", ref: "Q4:2" },
    dua: { transliteration: "Rabbana dhalamna anfusana wa il-lam taghfir lana wa tarhamna lanakoonanna minal-khaasireen", translation: "Our Lord, we have wronged ourselves. If You do not forgive us and bestow Your mercy upon us, we shall certainly be of the losers.", ref: "Q7:23" },
    gratitude: "sound health",
    tip: "Stay away from distractions",
  },
  {
    theme: { text: "He lives, never to die; sustains, never sleeps", ref: "Al-Baqarah Q2:255" },
    ayah: { text: "And seek forgiveness of Allah. Indeed, Allah is ever Forgiving and Merciful.", ref: "Q4:106" },
    dua: { transliteration: "Rabbi innee a‘oodhu bika an as’alaka ma laysa lee bihi ‘ilm, wa illa taghfir lee wa tarhamnee akun minal-khaasireen", translation: "My Lord, I seek refuge with You from asking You that of which I have no knowledge. And unless You forgive me and have mercy on me, I will indeed be one of the losers.", ref: "Q11:47" },
    gratitude: "a chance to build society",
    tip: "Take stock of the Ramadhan journey so far",
  },
  {
    theme: { text: "He creates without a need; He sustains unburdened", ref: "Adh-Dhaariyaat Q51:56-58" },
    ayah: { text: "And to Allah belongs whatever is in the heavens and whatever is on the earth. And ever is Allah, of all things, encompassing.", ref: "Q4:126" },
    dua: { transliteration: "Rabbighfir lee wa liwaalidayya wa liman dakhala baytiya mu’minan wa lil-mu’mineena wal-mu’minaat", translation: "My Lord, forgive me and my parents, and whoever enters my home as a believer, and all the believing men and women.", ref: "Q71:28" },
    gratitude: "the present",
    tip: "Your smile is an excellent adornment",
  },
  {
    theme: { text: "He causes death without fear, He resurrects without effort", ref: "Al-Mulk Q67:2" },
    ayah: { text: "O you who have believed, believe in Allah and His Messenger and the Book that He sent down upon His Messenger and the Scripture which He sent down before. And whoever disbelieves in Allah, His angels, His books, His messengers, and the Last Day has certainly gone far astray.", ref: "Q4:136" },
    dua: { transliteration: "Rabbanaghfir lee wa liwaalidayya wa lil-mu’mineena yawma yaqoomul-hisaab", translation: "Our Lord, forgive me and my parents, and (all) the believers on the Day when the reckoning will be established.", ref: "Q14:41" },
    gratitude: "the past and the future",
    tip: "Relieve someone’s burden",
  },
  {
    theme: { text: "He is perfect and nothing else is", ref: "Al-Hashr Q59:23" },
    ayah: { text: "Allah has promised those who believe and do righteous deeds [that] for them there is forgiveness and great reward.", ref: "Q5:9" },
    dua: { transliteration: "Rabbij‘alnee muqeemas-salaati wa min dhurriyyatee, Rabbana wa taqabbal du‘aa’", translation: "My Lord, make me and my offspring establishers of prayer. Our Lord, and accept my supplication.", ref: "Q14:40" },
    gratitude: "the gift of Islam",
    tip: "Give to charity",
  },
  {
    theme: { text: "Your Lord: He created all with full knowledge", ref: "Ash-Shuraa Q42:11" },
    ayah: { text: "O you who have believed, fear Allah and seek the means [of nearness] to Him and strive in His cause that you may succeed.", ref: "Q5:35" },
    dua: { transliteration: "Rabbana taqabbal minna innaka antas-Samee‘ul-‘Aleem, wa tub ‘alayna innaka antat-Tawwaabur-Raheem", translation: "Our Lord, accept (this) from us; You are the All-Hearing, the All-Knowing. And accept our repentance; truly You are the Accepter of repentance, the Most Merciful.", ref: "Q2:127-128" },
    gratitude: "radiant sunshine",
    tip: "The Qur’an — recite, memorise, reflect",
  },
  {
    theme: { text: "He erected the creation on His absolute knowledge", ref: "Al-Mulk Q67:14, Al-An’aam Q6:59" },
    ayah: { text: "To Allah belongs the dominion of the heavens and the earth and whatever is within them. And He is over all things competent.", ref: "Q5:120" },
    dua: { transliteration: "Rabbana la taj‘alna fitnatal-lilladheena kafaroo waghfir lana Rabbana, innaka antal-‘Azeezul-Hakeem", translation: "Our Lord, do not make us a trial for the disbelievers, and forgive us, our Lord. Verily, You are the All-Mighty, the All-Wise.", ref: "Q60:5" },
    gratitude: "the first half of the month",
    tip: "Busy the tongue with dhikr",
  },
  {
    theme: { text: "He ordained all things in due measure", ref: "Al-Furqaan Q25:2" },
    ayah: { text: "And He is Allah, [the only deity] in the heavens and the earth. He knows your secret and what you make public, and He knows that which you earn.", ref: "Q6:3" },
    dua: { transliteration: "Rabbana amanna faktubna ma‘ash-shaahideen", translation: "Our Lord, we believe, so write us down among the witnesses.", ref: "Q5:83" },
    gratitude: "rain and rich harvests",
    tip: "Make du’a for yourself and those you love",
  },
  {
    theme: { text: "He fixed the lifespan and the means", ref: "Yunus Q10:49" },
    ayah: { text: "And the worldly life is not but amusement and diversion; but the home of the Hereafter is best for those who fear Allah, so will you not reason?", ref: "Q6:32" },
    dua: { transliteration: "Rabbi la tadharnee fardan wa anta khayrul-waaritheen", translation: "My Lord, leave me not alone (without offspring), while You are the best of inheritors.", ref: "Q21:89" },
    gratitude: "happy moments",
    tip: "Hate the bad deeds",
  },
  {
    theme: { text: "He is All-Knowing; nothing has or will escape Him", ref: "Al-Baqarah Q2:255" },
    ayah: { text: "And We send not the messengers except as bringers of good tidings and warners. So whoever believes and reforms — there will be no fear concerning them, nor will they grieve.", ref: "Q6:48" },
    dua: { transliteration: "Rabbishrah lee sadree, wa yassir lee amree, wahlul ‘uqdatan min lisaanee, yafqahoo qawlee", translation: "My Lord, expand for me my chest, ease my task for me, and untie the knot from my tongue, that they may understand my speech.", ref: "Q20:25-28" },
    gratitude: "the miracle of the Qur’an",
    tip: "Be patient, Allah knows everything",
  },
  {
    theme: { text: "Things happen exactly as He ordains", ref: "Al-Insaan Q76:30" },
    ayah: { text: "Say, \"Indeed, I have been forbidden to worship those you invoke besides Allah.\" Say, \"I will not follow your desires, for I would then have gone astray, and I would not be of the [rightly] guided.\"", ref: "Q6:56" },
    dua: { transliteration: "Rabbana la taj‘alna fitnatal-lil-qawmidh-dhaalimeen, wa najjina birahmatika minal-qawmil-kaafireen", translation: "Our Lord, make us not a trial for the wrongdoing people, and save us by Your mercy from the disbelieving people.", ref: "Q10:85-86" },
    gratitude: "the opportunity of repentance",
    tip: "May Allah increase your iman",
  },
  {
    theme: { text: "By His mercy He guides, by His justice He leads astray", ref: "Yunus Q10:44" },
    ayah: { text: "And with Him are the keys of the unseen; none knows them except Him. And He knows what is on the land and in the sea. Not a leaf falls but that He knows it. And no grain is there within the darknesses of the earth and no moist or dry [thing] but that it is [written] in a clear record.", ref: "Q6:59" },
    dua: { transliteration: "Rabbanaghfir lana dhunoobana wa israafana fee amrina wa thabbit aqdaamana wansurna ‘alal-qawmil-kaafireen", translation: "Our Lord, forgive us our sins and our excesses in our affairs, make firm our feet, and give us victory over the disbelieving people.", ref: "Q3:147" },
    gratitude: "friends old and new",
    tip: "Cherish health, family, intellect — little and big blessings",
  },
  {
    theme: { text: "He has all rights over His subjects, yet He is just", ref: "Al-Kahf Q18:51" },
    ayah: { text: "Say, \"Who rescues you from the darknesses of the land and sea [when] you call upon Him imploring [aloud] and privately, 'If He should save us from this [crisis], we will surely be among the thankful.'\"", ref: "Q6:63" },
    dua: { transliteration: "Rabbana aatina mil-ladunka rahmatan wa hayyi’ lana min amrina rashada", translation: "Our Lord, grant us mercy from Yourself, and prepare for us right guidance in our affair.", ref: "Q18:10" },
    gratitude: "the colour of my skin",
    tip: "Remember the departed",
  },
  {
    theme: { text: "He is exalted above having opponents or equals", ref: "Al-Ikhlas Q112:4" },
    ayah: { text: "Indeed, I have turned my face toward He who created the heavens and the earth, inclining toward truth, and I am not of those who associate others with Allah.", ref: "Q6:79" },
    dua: { transliteration: "Rabbi a‘oodhu bika min hamazaatish-shayaateen, wa a‘oodhu bika Rabbi an yahduroon", translation: "My Lord, I seek refuge in You from the whisperings of the devils, and I seek refuge in You, my Lord, lest they come near me.", ref: "Q23:97-98" },
    gratitude: "illness that sheds my sins",
    tip: "Don’t hold the world tight to your chest",
  },
  {
    theme: { text: "None can reverse His decision or resist His command", ref: "Al-An’aam Q6:17-18" },
    ayah: { text: "Whoever comes [on the Day of Judgement] with a good deed will have ten times the like thereof [to his credit], and whoever comes with an evil deed will not be recompensed except the like thereof; and they will not be wronged.", ref: "Q6:160" },
    dua: { transliteration: "Rabbana aatina fid-dunya hasanatan wa fil-aakhirati hasanatan wa qina ‘adhaaban-naar", translation: "Our Lord, give us in this world that which is good and in the Hereafter that which is good, and protect us from the punishment of the Fire.", ref: "Q2:201" },
    gratitude: "the love of knowledge",
    tip: "Build friendships for Jannah",
  },
  {
    theme: { text: "Muhammad ﷺ is His last Prophet and Messenger", ref: "Al-Ahzaab Q33:40" },
    ayah: { text: "Say, \"Indeed, my Lord has guided me to a straight path — a correct religion — the way of Abraham, inclining toward truth. And he was not among those who associated others with Allah.\"", ref: "Q6:161" },
    dua: { transliteration: "Sami‘na wa ata‘na, ghufraanaka Rabbana wa ilaykal-maseer", translation: "We hear and we obey. (We seek) Your forgiveness, our Lord, and to You is the final return.", ref: "Q2:285" },
    gratitude: "near misses",
    tip: "Be the best husband, father, son, nephew, brother",
  },
  {
    theme: { text: "Muhammad ﷺ, the slave of Allah, not a deity", ref: "Aal-‘Imran Q3:144" },
    ayah: { text: "Say, \"Indeed, my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord of the worlds.\"", ref: "Q6:162" },
    dua: { transliteration: "Rabbi innee lima anzalta ilayya min khayrin faqeer", translation: "My Lord, truly I am in need of whatever good You send down to me.", ref: "Q28:24" },
    gratitude: "peacetime",
    tip: "Be the best wife, mother, daughter, niece, sister",
  },
  {
    theme: { text: "The Qur’an is the speech of Allah, not His creation", ref: "An-Nisaa’ Q4:164" },
    ayah: { text: "And it is He who has made you successors upon the earth and has raised some of you above others in degrees [of rank] that He may try you through what He has given you. Indeed, your Lord is swift in penalty; but indeed, He is Forgiving and Merciful.", ref: "Q6:165" },
    dua: { transliteration: "Rabbinsurnee ‘alal-qawmil-mufsideen", translation: "My Lord, support me against the corrupting people.", ref: "Q29:30" },
    gratitude: "fields, gardens, forests and oceans",
    tip: "May Allah protect you from evil",
  },
  {
    theme: { text: "The people of Paradise will see Allah", ref: "Al-Qiyaamah Q75:22-23" },
    ayah: { text: "And the weighing [of deeds] that Day will be the truth. So those whose scales are heavy — it is they who will be the successful.", ref: "Q7:8" },
    dua: { transliteration: "Rabbana la tu’aakhidhna in naseena aw akhta’na", translation: "Our Lord, do not take us to task if we forget or fall into error.", ref: "Q2:286" },
    gratitude: "water and food security",
    tip: "Stay strong, you are doing great",
  },
  {
    theme: { text: "We believe in Al-Isra’ and Al-Mi‘raj", ref: "Al-Isra’ Q17:1" },
    ayah: { text: "And We have certainly established you upon the earth and made for you therein ways of livelihood. Little are you grateful.", ref: "Q7:10" },
    dua: { transliteration: "Rabbana innaka man tudkhilin-naara faqad akhzaytah, wa ma lidh-dhaalimeena min ansaar", translation: "Our Lord, whoever You admit into the Fire, You have disgraced him, and the wrongdoers will have no helpers.", ref: "Q3:192" },
    gratitude: "shelter from the elements",
    tip: "Fortify your deeds with sincerity",
  },
  {
    theme: { text: "In the Hereafter: a fountain that quenches thirst", ref: "Al-Kawthar Q108:1" },
    ayah: { text: "They said, \"Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.\"", ref: "Q7:23" },
    dua: { transliteration: "Rabbi hab lee hukman wa alhiqnee bis-saaliheen", translation: "My Lord, grant me wisdom and join me with the righteous.", ref: "Q26:83" },
    gratitude: "freedom",
    tip: "Pay Zakatul Fitr",
  },
  {
    theme: { text: "Surely with every difficulty comes ease", ref: "Ash-Sharh Q94:6" },
    ayah: { text: "And as for those who were [destined to be] prosperous, they will be in Paradise, abiding therein as long as the heavens and the earth endure, except what your Lord should will — a bestowal uninterrupted.", ref: "Q11:108" },
    dua: { transliteration: "Waj‘al lee lisaana sidqin fil-aakhireen, waj‘alnee min warathati jannatin-na‘eem", translation: "Grant me an honourable mention among later generations, and make me among the inheritors of the Garden of Pleasure.", ref: "Q26:84-85" },
    gratitude: "the best Ramadhan yet",
    tip: "Prepare for Eid",
  },
];

export const guideForDay = (day: number): DailyGuide =>
  dailyGuide[Math.min(dailyGuide.length, Math.max(1, day)) - 1];
