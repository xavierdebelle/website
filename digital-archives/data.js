/* Digital Archives: chapters, pictures and their sizes.
   `est: true` = approximate year, shown as "c. 2017". */
/* Chapter dates: 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD', oldest first. `era` is what a
   picture in that chapter says when opened. Births show month and year only.
   `minor`: on a phone's full timeline the name waits until you zoom in. */
window.ARCHIVE = {
  chapters: [
    { id: 'birth',      date: '2000-02',    word: 'Born',             title: 'I was born' },
    { id: 'enya',       date: '2001-09',    word: 'Enya',             title: 'My sister Enya is born' },
    { id: 'trizian',    date: '2004-02',    word: 'Trizian',          title: 'My brother Trizian is born' },
    { id: 'elementary', date: '2006', est: true, word: 'Elementary',  title: 'Starting elementary school' },
    { id: 'liam',       date: '2009-08',    word: 'Liam',             title: 'My brother Liam is born' },
    { id: 'sienna',     date: '2011-03',    word: 'Sienna',           title: 'My sister Sienna is born' },
    { id: 'high', minor: true,       date: '2012', est: true, word: 'High school', title: 'Starting high school' },
    { id: 'highgrad',   date: '2017-06',    word: 'Prom',             title: 'High school graduation and prom' },
    { id: 'europe',     date: '2017-07',    word: 'Europe',           title: 'First backpacking trip to Europe', era: 'First backpacking trip to Europe, 2017' },
    { id: 'cegep',      date: '2017-08',    word: 'Dawson',           title: 'Starting Dawson College, and moving out to the Plateau', era: 'Dawson College, 2017 to 2019' },
    { id: 'covid',      date: '2019-12',    word: 'COVID-19',         title: 'COVID-19 starts', era: 'The COVID-19 years' },
    { id: 'collegegrad', minor: true,date: '2020-05',    word: 'College grad',     title: 'Graduating college' },
    { id: 'business',   date: '2021',       word: 'Family business',  title: 'Full time in the family business', era: 'Full time in the family business, 2021 to 2023' },
    { id: 'covidend', minor: true,   date: '2023',       word: 'COVID-19 ends',    title: 'COVID-19 ends' },
    { id: 'met',        date: '2023-05-04', word: 'Met my wife',      title: 'Meeting my future wife, at a Greek wedding I was working' },
    { id: 'duplex',     date: '2023-06',    word: 'The duplex',       title: 'Buying my first property, a duplex, with my buddy Justin', era: '2023 to 2025' },
    { id: 'couple', minor: true,     date: '2023-10-01', word: 'A couple',         title: 'We became a couple' },
    { id: 'engaged',    date: '2025-11-06', word: 'Engaged',          title: 'Getting engaged', era: 'Getting engaged, 2025' },
    { id: 'married',    date: '2026-07-28', word: 'Married',          title: 'Getting married', era: 'Getting married, 2026' }
  ],
  items: [
    [1,'cegep','Three of us'], [2,'europe','Peak in the clouds'], [3,'cegep','Dawson Blues, number 22',1],
    [4,'cegep','Longboard, empty beach'], [5,'cegep','Behind the boat'], [6,'cegep','The family, in black'],
    [7,'covid','Last light on the water'], [8,'covid','Sunset wake'], [9,'covid','Rock face'],
    [10,'covid','On the rocks'], [11,'covid','Down by the shore'], [12,'covid','Hanging on'],
    [13,'covid','Nothing but net'], [14,'covid','Take-off'], [15,'business','Under the falls'],
    [16,'business','Shirts optional'], [17,'business','Pond hockey'], [18,'business','Waterfall'],
    [19,'business','The family, all dressed up'], [20,'business','Side by side'], [21,'business','Eyes closed'],
    [22,'duplex','Half a portrait'], [23,'duplex','Swimming with sharks'], [24,'duplex','Hang loose'],
    [25,'duplex','Deep blue'], [26,'duplex','Catching one'], [27,'duplex','Paddling out'],
    [32,'duplex','Red rock crew'], [31,'engaged','Rooftop'], [33,'engaged','The question',1],
    [28,'married','First look at forever',1], [29,'married','Running off',1], [30,'married','Light and stone',1]
  ].map(function (a) { return { id: a[0], src: 'digital-archives/media/' + String(a[0]).padStart(2, '0') + '.jpg', chapter: a[1], title: a[2] }; })
};
window.ARCHIVE.sizes = {"1": [550, 734], "2": [546, 732], "3": [448, 606], "4": [452, 604], "5": [450, 600], "6": [810, 540], "7": [804, 536], "8": [788, 988], "9": [794, 992], "10": [802, 1002], "11": [794, 1000], "12": [800, 1014], "13": [808, 526], "14": [802, 996], "15": [452, 604], "16": [446, 604], "17": [808, 806], "18": [452, 600], "19": [804, 810], "20": [814, 806], "21": [450, 602], "22": [450, 604], "23": [450, 600], "24": [452, 604], "25": [450, 602], "26": [814, 806], "27": [812, 994], "28": [453, 604], "29": [442, 598], "30": [450, 600], "31": [444, 604], "32": [446, 604], "33": [446, 602]};
