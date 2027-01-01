/** The words and pictures every design of the parish story shares. Generated from docs/parish-history.md. */
export type Text = { en: string; am: string };
export interface Chapter {
  id: string;
  year: string;
  /** the Ethiopian date, where the priest gave one */
  ec: Text | null;
  title: Text;
  body: Text[];
  photo: { src: string; alt: string; caption: Text };
}

export const HEADING: Text = {
  "en": "Our Story",
  "am": "ታሪካችን"
};
export const INVOCATION: Text = {
  "en": "In the name of the Father, and of the Son, and of the Holy Spirit, one God. Amen.",
  "am": "በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን"
};
export const TITLE: Text = {
  "en": "The long journey and history of the founding of Hamere Noah Kidane Mihret Ethiopian Orthodox Tewahedo Church in Sioux Falls, South Dakota.",
  "am": "የሐመረ ኖኅ ኪዳነ ምሕረት የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሱ ፎልስ ሳውዝ ዳኮታ አመሠራረት የረጅም ጊዜ ሂደትና ታሪክ።"
};
export const CHAPTERS: Chapter[] = [
  {
    "id": "homes",
    "year": "1998",
    "ec": {
      "en": "Hidar 1991 E.C.",
      "am": "ኅዳር 1991 ዓ.ም."
    },
    "title": {
      "en": "In our homes",
      "am": "በቤቶቻችን"
    },
    "body": [
      {
        "en": "Hamere Noah Kidane Mihret Church began in Hidar 1991 in the Ethiopian calendar (November 1998), when a few Ethiopians met in one another’s homes to teach each other and to sing hymns.",
        "am": "ሐመረ ኖኅ ኪዳነ ምሕረት ቤተ ክርስቲያን እንደ ኢትዮጵያ አቆጣጠር በኅዳር ወር 1991 ወይም (November 1998) በውስን ኢትዮጵያውያን በግለሰቦች ቤት እርስ በእርስ በመማማር እና በመዝሙር ተጀመረ።"
      }
    ],
    "photo": {
      "src": "/images/parish/church/congregation-in-worship.jpg",
      "alt": "The congregation at worship",
      "caption": {
        "en": "The faithful at worship",
        "am": "ምእመናን በጸሎት"
      }
    }
  },
  {
    "id": "rented",
    "year": "1999",
    "ec": {
      "en": "Hidar 1992 E.C.",
      "am": "ኅዳር 1992 ዓ.ም."
    },
    "title": {
      "en": "The first rented church",
      "am": "የመጀመሪያው የኪራይ ቤተ ክርስቲያን"
    },
    "body": [
      {
        "en": "As word of these gatherings spread, the number of the faithful grew. In Hidar 1992 (November 1999) a church was rented from local people of another faith. Our father His Grace Abune Zena Markos was invited and blessed it, and the Divine Liturgy, hymns and preaching began to be offered almost in full. His Grace Abune Melke Tsedek was then invited to teach and encourage the faithful.",
        "am": "ከላይ የተጠቀሰው አገልግሎት እየተሰጠ መሆኑ በብዙዎች ዘንድ እየተሰማ ሲሄድ የምእመኑ ቁጥር እየበዛ በመሄዱ በኅዳር ወር 1992 ወይም (November 1999) ሌላ እምነት ካላቸው የዚህ አገር ዜጎች ቤተ ክርስቲያን በመከራየት ብፁዕ አባታችን አቡነ ዜና ማርቆስን በማስመጣት ተባርኮ ከሞላ ጎደል ቅዳሴ እና የመዝሙር እና የስብከት አገልግሎት መስጠት ተጀመረ በመቀጠልም ብፁዕ አቡነ መልከ ጼዴቅን በማስመጣት ለምእመናኑ የማንቃቂያ ትምህርት እንዲሰጥ ተደርጓል።"
      }
    ],
    "photo": {
      "src": "/images/parish/church/church-service.jpg",
      "alt": "Clergy and faithful at a church service",
      "caption": {
        "en": "A service of the Church",
        "am": "የቤተ ክርስቲያን አገልግሎት"
      }
    }
  },
  {
    "id": "better",
    "year": "2000",
    "ec": {
      "en": "1993 E.C.",
      "am": "1993 ዓ.ም."
    },
    "title": {
      "en": "A better place",
      "am": "የተሻለ ቦታ"
    },
    "body": [
      {
        "en": "Then, in 1993 (2000), a better place was found to rent and the services continued there. His Grace Abune Melke Tsedek was invited once more to give the faithful his blessing.",
        "am": "በመቀጠልም በ1993 ወይም 2000 ዓ.ም. ሌላ የተሻለ የኪራይ ቦታ በመፈለግ አገልግሎቱን በማስቀጠል በድጋሚ ብፁዕ አቡነ መልከ ጼዴቅን በማስመጣት ለምእመናኑ ቡራኬ እንዲሰጡ ተደርጓል።"
      }
    ],
    "photo": {
      "src": "/images/parish/church/community-before-sanctuary-1.jpg",
      "alt": "The parish gathered before the sanctuary",
      "caption": {
        "en": "The parish together",
        "am": "የደብሩ ማኅበረሰብ"
      }
    }
  },
  {
    "id": "own",
    "year": "2002",
    "ec": {
      "en": "Tikimt 1995 E.C.",
      "am": "ጥቅምት 1995 ዓ.ም."
    },
    "title": {
      "en": "A church of our own",
      "am": "የራሳችን ቤተ ክርስቲያን"
    },
    "body": [
      {
        "en": "Day by day the number of Christians grew, and it became hard to go on renting. The parish needed a place of worship of its own, so it bought a very small church. In Tikimt 1995 (2002) three fathers were invited: first His Holiness Abune Merkorios, second His Grace Abune Zena Markos, and third His Grace Abune Melke Tsedek. His Holiness Abune Merkorios, Patriarch and Head of the Archbishops of Ethiopia, performed the rite of blessing, and worship continued in the parish’s own church.",
        "am": "ከዕለት ወደ ዕለት የሕዝበ ክርስቲያኑ ቁጥር እየበዛ በመሄዱ እና በኪራይ ለመቀጠል አስቸጋሪ በመሆኑ የራስ የሆነ የአምልኮት ቦታ አስፈላጊ በመሆኑ እጅግ በጣም አነስተኛ ቤተ ክርስቲያን በመግዛት በጥቅምት ወር 1995 ወይም 2002 1ኛ ብፁዕ ወቅዱስ አቡነ መርቆሬዎስን 2ኛ ብፁዕ አቡነ ዜና ማርቆስን እና 3ኛ ብፁዕ አቡነ መልከ ጼዴቅን በማስመጣት በብፁዕ ወቅዱስ አቡነ መርቆሬዎስ ፓትርያርክ ርእሰ ሊቃነ ጳጳሳት ዘኢትዮጵያ ሥርዓተ ቡራኬ ተከናውኖ በራስ ቤተ ክርስቲያን አገልግሎት ቀጠለ።"
      }
    ],
    "photo": {
      "src": "/images/parish/church/outdoor-procession.jpg",
      "alt": "Clergy and faithful in an outdoor procession",
      "caption": {
        "en": "A procession of the Church",
        "am": "የቤተ ክርስቲያን ዑደት"
      }
    }
  },
  {
    "id": "abebe",
    "year": "2004",
    "ec": null,
    "title": {
      "en": "Kesis Abebe arrives",
      "am": "የቀሲስ አበበ መምጣት"
    },
    "body": [
      {
        "en": "Like any other Ethiopian, Melake Berhan Abebe Lamesgin received the chance to come to the United States through the Diversity Visa (DV) lottery. People from Hawassa who heard of it told the church. The church seized this good opportunity: in 2004 it covered all the costs and brought him here with his family, and the ministry continued with the three deacons then serving.",
        "am": "መልአከ ብርሃን አበበ ላመስግን እንደ ማንኛውም ኢትዮጵያዊ በዲቪ ወደ ሀገረ አሜሪካ የመምጣት ዕድል ሲገጥማቸው የሰሙ የአዋሳ ልጆች ለቤተ ክርስቲያኑ በማሳወቃቸው ቤተ ክርስቲያኑ ይህንን መልካም አጋጣሚ ተጠቅሞ በ2004 እንደ አውሮፓውያን አቆጣጠር ሙሉ ወጪያቸውን ሸፍኖ ከነቤተሰባቸው አስመጥቶ ካሉት 3 ዲያቆናት ጋር አገልግሎቱ ቀጠለ"
      },
      {
        "en": "The parish council and the head priest then took counsel together: first to renovate the church and pay off its debt, and next to form a building committee and rally the people to buy a better church building.",
        "am": "ከዚያም የሰበካ ጉባኤው እና አስተዳዳሪው በመመካከር መጀመሪያ ቤተ ክርስቲያኗን ማሳደስ እንዲሁም ዕዳዋን መክፈል በመቀጠልም የሕንጻ ኮሚቴ አቋቋሞ የተሻለ ሕንጻ ቤተ ክርስቲያን ለመግዛት ሕዝብ ማንቀሳቀስ ተጀመረ"
      }
    ],
    "photo": {
      "src": "/images/parish/clergy/kesis-abebe-lamesgin.jpg",
      "alt": "Portrait of Melake Berhan Kesis Abebe Lamesgin",
      "caption": {
        "en": "Melake Berhan Kesis Abebe Lamesgin",
        "am": "መልአከ ብርሃን ቀሲስ አበበ ላመስግን"
      }
    }
  },
  {
    "id": "ermiyas",
    "year": "2013",
    "ec": {
      "en": "Sene 2005 E.C.",
      "am": "ሰኔ 2005 ዓ.ም."
    },
    "title": {
      "en": "One more priest",
      "am": "ተጨማሪ ካህን"
    },
    "body": [
      {
        "en": "For this plan to succeed, at least one more priest was needed, so Like Berhanat Kesis Ermiyas Sahilu was brought in Sene 2005 (June 2013).",
        "am": "የታሰበው ይሳካ ዘንድ ቢያንስ አንድ ካህን መጨመር የግድ ስለሆነ ሊቀ ብርሃናት ቀሲስ ኤርምያስ ሳህሉ በሰኔ ወር 2005 ወይም June 2013 እንዲመጡ ተደረገ"
      }
    ],
    "photo": {
      "src": "/images/parish/clergy/kesis-ermiyas-sahilu.jpg",
      "alt": "Portrait of Like Berhanat Kesis Ermiyas Sahilu",
      "caption": {
        "en": "Like Berhanat Kesis Ermiyas Sahilu",
        "am": "ሊቀ ብርሃናት ቀሲስ ኤርምያስ ሣህሉ"
      }
    }
  },
  {
    "id": "church",
    "year": "2014",
    "ec": null,
    "title": {
      "en": "The church we worship in today",
      "am": "ዛሬ የምንገለገልበት ቤተ ክርስቲያን"
    },
    "body": [
      {
        "en": "Though the road was long and wearying, by the goodness of God and through the prayers and intercession of Our Lady, in August 2013 we bought the church building where we worship today. On July 14, 2014, His Grace Abune Zekarias, then Archbishop of the Diocese of New York and its surroundings, blessed it with the prayer of consecration. We entered the new church, and services began.",
        "am": "ጉዞው ረጅምና አሰልቺ ቢሆንም በእግዚአብሔር ቸርነት በእመቤታችን ጸሎታና ምልጃ በነሐሴ ወር 2013 ዓ.ም. እንደ አውሮፓ አቆጣጠር አሁን የምንገለገልበትን ሕንጻ ቤተ ክርስቲያን ገዝተን በሐምሌ 14 2014 በብፁዕ አቡነ ዘካርያስ በወቅቱ የኒው ዮርክና አካባቢው ሀገረ ስብከት ሊቀ ጳጳስ ጸሎተ ቡራኬ ተባርኮ አገልግሎት መስጠት ተጀመረ ወደ አዲሱ ሕንጻ ቤተ ክርስቲያን ተገባ"
      },
      {
        "en": "In this larger building the ministry kept growing, and there were soon too few to serve. So one who had served with all his strength since the founding was ordained to the priesthood in ______ ______ (______), by the laying on of hands of His Grace Abune Zekarias, then Archbishop of the Diocese of New York and its surroundings.",
        "am": "ወደ ታላቅ ሕንጻ ሲገባ አገልግሎቱም እየሰፋ እንደ መሄዱ የአገልጋይ ዕጥረት እየገጠመ በመምጣቱ ከምሥረታው ጀምሮ በሙሉ አቅሙ ሲያገለግል የነበረው በ ______ ወር ______ ወይም ______ በብፁዕ አቡነ ዘካርያስ በወቅቱ የኒው ዮርክና አካባቢው ሀገረ ስብከት ሊቀ ጳጳስ አንብሮተ ሥልጣን ክህነት እንዲቀበል ተደረገ"
      }
    ],
    "photo": {
      "src": "/images/parish/church/nave.webp",
      "alt": "The nave and sanctuary of the church",
      "caption": {
        "en": "Our church today",
        "am": "ዛሬ ያለው ቤተ ክርስቲያናችን"
      }
    }
  },
  {
    "id": "school",
    "year": "2019",
    "ec": null,
    "title": {
      "en": "Raising our own deacons",
      "am": "ዲያቆናትን እዚሁ ማፍራት"
    },
    "body": [
      {
        "en": "The shortage of deacons in particular could only be solved by teaching and raising them here. Parents willing to support this holy purpose came forward, and since 2019, every Saturday and on other suitable days, Melake Berhan Abebe Lamesgin has taught the traditional Church school (Abinet) and Like Berhanat Kesis Ermiyas Sahilu has taught the doctrine of the faith.",
        "am": "ከዚያም በተለይ በዲያቆናት ዕጥረት በኩል ያለው ችግር እዚሁ አስተምሮ ከማድረስ ውጪ አማራጭ የሌለው ስለሆነ ለዚህ የተቀደሰ ዓላማ ፈቃደኞች የሆኑ ወላጆች በመገኘታቸው ከ2019 ጀምሮ በየሳምንቱ ቅዳሜና በሌሎች አመቺ ቀናት የአብነት ትምህርት በመልአከ ብርሃን አበበ ላመስግን እንዲሁም ትምህርተ ሃይማኖት በሊቀ ብርሃናት ቀሲስ ኤርምያስ ሣህሉ መሰጠት ቀጥሎ"
      }
    ],
    "photo": {
      "src": "/images/parish/clergy/deacons.jpg",
      "alt": "Deacons of the parish in vestments",
      "caption": {
        "en": "Deacons of the parish",
        "am": "የደብሩ ዲያቆናት"
      }
    }
  }
];
export const TODAY = {
  label: {
  "en": "Today",
  "am": "ዛሬ"
} as Text,
  priests: {
  "en": "priests",
  "am": "ቀሳውስት"
} as Text,
  deacons: {
  "en": "deacons",
  "am": "ዲያቆናት"
} as Text,
  body: {
  "en": "Today our church is not short of servants. It is served by 3 priests and 9 deacons, and even has enough to share with other churches.",
  "am": "ዛሬ ቤተ ክርስቲያናችን የአገልጋይ ዕጥረት ሳይገጥማት በ3 ቀሳውስት በ9 ዲያቆናት እየተገለገለች ያለች ከመሆኗም ባሻገር ለሌሎች አብያተ ክርስቲያናትም በመትረፍ ላይ ትገኛለች።"
} as Text,
  photo: {
  "src": "/images/parish/clergy/clergy-together.jpg",
  "alt": "The three priests of the parish",
  "caption": {
    "en": "Our priests",
    "am": "ካህናቶቻችን"
  }
},
};
export const DOXOLOGY: Text = {
  "en": "And glory be to God.",
  "am": "ወስብሐት ለእግዚአብሔር።"
};
