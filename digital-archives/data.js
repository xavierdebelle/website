/* Digital Archives: chapters, pictures and their sizes.
   `est: true` = approximate year, shown as "c. 2017". */
window.ARCHIVE = {
  chapters: [
    { id: 'birth',      year: 2000, word: 'Day one',     title: 'Born' },
    { id: 'elementary', year: 2006, word: 'Elementary',  title: 'Starting elementary school', est: true },
    { id: 'high',       year: 2012, word: 'High school', title: 'High school', est: true },
    { id: 'highgrad',   year: 2017, word: 'Graduated',   title: 'Graduating high school', est: true },
    { id: 'europe',     year: 2017, word: 'Europe',      title: 'Europe, between high school and CEGEP', est: true },
    { id: 'cegep',      year: 2017, word: 'CEGEP',       title: 'CEGEP, and moving out for the first time', est: true },
    { id: 'covid',      year: 2020, word: 'COVID-19',    title: 'COVID-19' },
    { id: 'collegegrad',year: 2020, word: 'Graduated',   title: 'Graduating college', est: true },
    { id: 'business',   year: 2020, word: 'The business',title: 'Full time in the business', est: true },
    { id: 'duplex',     year: 2023, word: 'The duplex',  title: 'Buying and renovating a duplex', est: true },
    { id: 'engaged',    year: 2025, word: 'Engaged',     title: 'Getting engaged' },
    { id: 'married',    year: 2026, word: 'Married',     title: 'Getting married' }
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
