/* Digital Archives: the built-in moments, pictures and their sizes. Edits and new
   pictures live in the database (see live.js). Everything after "=" is plain JSON
   on purpose: the XDB connector reads this file too.
   Dates: YYYY, YYYY-MM or YYYY-MM-DD. est = approximate. era = what a picture in that
   moment says when opened. minor = on a phone the name waits until you zoom in.
   Births show month and year only. */
window.ARCHIVE = {
"chapters": [
{"id": "birth", "date": "2000-02", "word": "Born", "title": "I was born"},
{"id": "enya", "date": "2001-09", "word": "Enya", "title": "My sister Enya is born"},
{"id": "trizian", "date": "2004-02", "word": "Trizian", "title": "My brother Trizian is born"},
{"id": "elementary", "date": "2006", "est": true, "word": "Elementary", "title": "Starting elementary school"},
{"id": "liam", "date": "2009-08", "word": "Liam", "title": "My brother Liam is born"},
{"id": "sienna", "date": "2011-03", "word": "Sienna", "title": "My sister Sienna is born"},
{"id": "high", "minor": true, "date": "2012", "est": true, "word": "High school", "title": "Starting high school"},
{"id": "highgrad", "date": "2017-06", "word": "Prom", "title": "High school graduation and prom"},
{"id": "europe", "date": "2017-07", "word": "Europe", "title": "First backpacking trip to Europe", "era": "First backpacking trip to Europe, 2017"},
{"id": "cegep", "date": "2017-08", "word": "Dawson", "title": "Starting Dawson College, and moving out to the Plateau", "era": "Dawson College, 2017 to 2019"},
{"id": "covid", "date": "2019-12", "word": "COVID-19", "title": "COVID-19 starts", "era": "The COVID-19 years"},
{"id": "collegegrad", "minor": true, "date": "2020-05", "word": "College grad", "title": "Graduating college"},
{"id": "business", "date": "2021", "word": "Family business", "title": "Full time in the family business", "era": "Full time in the family business, 2021 to 2023"},
{"id": "covidend", "minor": true, "date": "2023", "word": "COVID-19 ends", "title": "COVID-19 ends"},
{"id": "met", "date": "2023-05-04", "word": "Met my wife", "title": "Meeting my future wife, at a Greek wedding I was working"},
{"id": "duplex", "date": "2023-06", "word": "The duplex", "title": "Buying my first property, a duplex, with my buddy Justin", "era": "2023 to 2025"},
{"id": "couple", "minor": true, "date": "2023-10-01", "word": "A couple", "title": "We became a couple"},
{"id": "engaged", "date": "2025-11-06", "word": "Engaged", "title": "Getting engaged", "era": "Getting engaged, 2025"},
{"id": "married", "date": "2026-07-28", "word": "Married", "title": "Getting married", "era": "Getting married, 2026"}
],
"items": [
{"id": 1, "src": "digital-archives/media/01.jpg", "chapter": "cegep", "title": "Three of us"},
{"id": 2, "src": "digital-archives/media/02.jpg", "chapter": "europe", "title": "Peak in the clouds"},
{"id": 3, "src": "digital-archives/media/03.jpg", "chapter": "cegep", "title": "Dawson Blues, number 22"},
{"id": 4, "src": "digital-archives/media/04.jpg", "chapter": "cegep", "title": "Longboard, empty beach"},
{"id": 5, "src": "digital-archives/media/05.jpg", "chapter": "cegep", "title": "Behind the boat"},
{"id": 6, "src": "digital-archives/media/06.jpg", "chapter": "cegep", "title": "The family, in black"},
{"id": 7, "src": "digital-archives/media/07.jpg", "chapter": "covid", "title": "Last light on the water"},
{"id": 8, "src": "digital-archives/media/08.jpg", "chapter": "covid", "title": "Sunset wake"},
{"id": 9, "src": "digital-archives/media/09.jpg", "chapter": "covid", "title": "Rock face"},
{"id": 10, "src": "digital-archives/media/10.jpg", "chapter": "covid", "title": "On the rocks"},
{"id": 11, "src": "digital-archives/media/11.jpg", "chapter": "covid", "title": "Down by the shore"},
{"id": 12, "src": "digital-archives/media/12.jpg", "chapter": "covid", "title": "Hanging on"},
{"id": 13, "src": "digital-archives/media/13.jpg", "chapter": "covid", "title": "Nothing but net"},
{"id": 14, "src": "digital-archives/media/14.jpg", "chapter": "covid", "title": "Take-off"},
{"id": 15, "src": "digital-archives/media/15.jpg", "chapter": "business", "title": "Under the falls"},
{"id": 16, "src": "digital-archives/media/16.jpg", "chapter": "business", "title": "Shirts optional"},
{"id": 17, "src": "digital-archives/media/17.jpg", "chapter": "business", "title": "Pond hockey"},
{"id": 18, "src": "digital-archives/media/18.jpg", "chapter": "business", "title": "Waterfall"},
{"id": 19, "src": "digital-archives/media/19.jpg", "chapter": "business", "title": "The family, all dressed up"},
{"id": 20, "src": "digital-archives/media/20.jpg", "chapter": "business", "title": "Side by side"},
{"id": 21, "src": "digital-archives/media/21.jpg", "chapter": "business", "title": "Eyes closed"},
{"id": 22, "src": "digital-archives/media/22.jpg", "chapter": "duplex", "title": "Half a portrait"},
{"id": 23, "src": "digital-archives/media/23.jpg", "chapter": "duplex", "title": "Swimming with sharks"},
{"id": 24, "src": "digital-archives/media/24.jpg", "chapter": "duplex", "title": "Hang loose"},
{"id": 25, "src": "digital-archives/media/25.jpg", "chapter": "duplex", "title": "Deep blue"},
{"id": 26, "src": "digital-archives/media/26.jpg", "chapter": "duplex", "title": "Catching one"},
{"id": 27, "src": "digital-archives/media/27.jpg", "chapter": "duplex", "title": "Paddling out"},
{"id": 32, "src": "digital-archives/media/32.jpg", "chapter": "duplex", "title": "Red rock crew"},
{"id": 31, "src": "digital-archives/media/31.jpg", "chapter": "engaged", "title": "Rooftop"},
{"id": 33, "src": "digital-archives/media/33.jpg", "chapter": "engaged", "title": "The question"},
{"id": 28, "src": "digital-archives/media/28.jpg", "chapter": "married", "title": "First look at forever"},
{"id": 29, "src": "digital-archives/media/29.jpg", "chapter": "married", "title": "Running off"},
{"id": 30, "src": "digital-archives/media/30.jpg", "chapter": "married", "title": "Light and stone"}
],
"sizes": {"1": [550, 734], "2": [546, 732], "3": [448, 606], "4": [452, 604], "5": [450, 600], "6": [810, 540], "7": [804, 536], "8": [788, 988], "9": [794, 992], "10": [802, 1002], "11": [794, 1000], "12": [800, 1014], "13": [808, 526], "14": [802, 996], "15": [452, 604], "16": [446, 604], "17": [808, 806], "18": [452, 600], "19": [804, 810], "20": [814, 806], "21": [450, 602], "22": [450, 604], "23": [450, 600], "24": [452, 604], "25": [450, 602], "26": [814, 806], "27": [812, 994], "28": [453, 604], "29": [442, 598], "30": [450, 600], "31": [444, 604], "32": [446, 604], "33": [446, 602]}
};
