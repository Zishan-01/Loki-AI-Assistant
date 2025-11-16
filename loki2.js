document.addEventListener('DOMContentLoaded', () => {
  // ---- DOM refs ----
  const btn = document.querySelector('.talk');
  const content = document.querySelector('.content');
  const output = document.getElementById('output');
  const video = document.getElementById('video');
  const inputBox = document.querySelector('.input');
  
  // CRITICAL ELEMENTS
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  const langDot = document.getElementById('langDot');
  // ------------------

  // Check if critical elements were found
  if (!langToggle) {
      console.error("LOKI Initialization Error: Cannot find HTML element with ID 'langToggle'. Language toggling will not work.");
  }
  if (!btn || !content || !output || !inputBox) {
       console.error("LOKI Initialization Error: One or more core elements (e.g., talk button, content area) were not found.");
  }


  // ---- state ----
  let cameraStream = null;
  let currentLang = localStorage.getItem('loki_lang') || 'en'; // persisted
  let selectedVoice = null;

  // ---- translations (full set) ----
  const translations = {
    // (Translations array remains the same as provided in the last response)
    en: {
        init: "Initializing LOKI...",
        goodMorning: "Good Morning Master...",
        goodAfternoon: "Good Afternoon Master...",
        goodEvening: "Good Evening Master...",
        listening: "Listening...",
        clickToSpeak: "Click here to speak",
        hello: "Hello Sir, I'm LOKI, How May I assist You?",
        fine: "I'm fine, what about you?",
        opening: "Opening",
        foundWeb: "This is what I found on the internet regarding",
        wikiFound: "This is what I found on Wikipedia regarding",
        currentTime: "The current time is",
        todaysDate: "Today's date is",
        openingCalculator: "Opening Calculator",
        playingMusic: "Playing music for",
        imagesOf: "Here are some images of",
        couldntFetchNews: "Sorry, I couldn't fetch the news.",
        titlePrefix: "Title:",
        couldntFetchJoke: "Sorry, I couldn't fetch a joke right now.",
        couldntFindDefinition: "Sorry, I couldn't find the definition.",
        weatherIn: "The current temperature in",
        degreesC: "degrees Celsius with",
        couldntFetchWeather: "Sorry, I couldn't fetch the weather for that location.",
        recipesFor: "Here are some recipes for",
        couldntFindRecipes: "Sorry, I couldn't find any recipes.",
        setTimerFor: "Setting a timer for",
        timesUp: "Time's up!",
        remindInSeconds: "I will remind you to",
        reminder: "Reminder:",
        calculateResult: "The result of",
        couldntCalculate: "Sorry, I couldn't calculate that.",
        voiceChangedTo: "I have changed my voice to",
        couldntFindVoice: "Sorry, I couldn't find that voice.",
        searchVideo: "Here are some videos I found for",
        noteSaved: "Your note has been saved:",
        wordOfTheDay: "Word of the day:",
        couldntFetchWord: "Sorry, I couldn't fetch the word of the day.",
        couldntAccessCamera: "Unable to access the camera. Please check permissions.",
        cameraNotSupported: "Camera access is not supported on this device.",
        cameraOpen: "Camera is now open.",
        cameraClosed: "Camera is now closed.",
        cameraNotOpen: "Camera is not currently open.",
        fallbackSearch: "I found some information for",
        lokiHindiOn: "Hindi mode activated.",
        lokiEnglishOn: "English mode activated.",
        invalidMinutes: "Please specify a valid number of minutes.",
    },
    hi: {
        init: "LOKI आरंभ हो रहा है...",
        goodMorning: "सुप्रभात मालिक...",
        goodAfternoon: "शुभ दोपहर मालिक...",
        goodEvening: "शुभ संध्या मालिक...",
        listening: "सुन रहा हूँ...",
        clickToSpeak: "बोलने के लिए क्लिक करें",
        hello: "नमस्ते सर, मैं LOKI हूँ, मैं आपकी कैसे मदद कर सकता हूँ?",
        fine: "मैं ठीक हूँ, आप कैसे हैं?",
        opening: "खोल रहा हूँ",
        foundWeb: "इंटरनेट पर मैंने यह पाया है:",
        wikiFound: "विकिपीडिया पर मैंने यह पाया है:",
        currentTime: "वर्तमान समय है",
        todaysDate: "आज की तारीख है",
        openingCalculator: "कैलकुलेटर खोल रहा हूँ",
        playingMusic: "संगीत चला रहा हूँ:",
        imagesOf: "यहाँ कुछ तस्वीरें हैं:",
        couldntFetchNews: "माफ़ कीजिए, मैं समाचार प्राप्त नहीं कर पाया।",
        titlePrefix: "शीर्षक:",
        couldntFetchJoke: "क्षमा करें, अभी मैं चुटकुला नहीं ला पाया।",
        couldntFindDefinition: "क्षमा करें, परिभाषा नहीं मिली।",
        weatherIn: "वर्तमान तापमान",
        degreesC: "डिग्री सेल्सियस और मौसम है",
        couldntFetchWeather: "क्षमा करें, उस स्थान का मौसम प्राप्त नहीं कर सका।",
        recipesFor: "यहाँ कुछ रेसिपीज़ हैं:",
        couldntFindRecipes: "क्षमा करें, कोई रेसिपी नहीं मिली।",
        setTimerFor: "टाइमर सेट कर रहा हूँ",
        timesUp: "समय पूरा हुआ!",
        remindInSeconds: "मैं आपको याद दिलाऊँगा:",
        reminder: "याद दिलाना:",
        calculateResult: "परिणाम है",
        couldntCalculate: "क्षमा करें, मैं यह गणना नहीं कर पाया।",
        voiceChangedTo: "मैंने आवाज बदल दी है:",
        couldntFindVoice: "क्षमा करें, वह आवाज नहीं मिली।",
        searchVideo: "यहाँ कुछ वीडियो हैं:",
        noteSaved: "आपका नोट सेव कर दिया गया:",
        wordOfTheDay: "आज का शब्द:",
        couldntFetchWord: "क्षमा करें, शब्द नहीं मिल पाया।",
        couldntAccessCamera: "कैनरा एक्सेस करने में असमर्थ। कृपया अनुमतियाँ जांचें।",
        cameraNotSupported: "इस डिवाइस पर कैमरा समर्थित नहीं है।",
        cameraOpen: "कैमरा अब खुल गया है।",
        cameraClosed: "कैमरा अब बंद कर दिया गया है।",
        cameraNotOpen: "कैमरा फिलहाल खुला नहीं है।",
        fallbackSearch: "मैंने Google पर यह पाया है:",
        lokiHindiOn: "हिंदी मोड सक्रिय हो गया है।",
        lokiEnglishOn: "अंग्रेज़ी मोड सक्रिय हो गया है।",
        invalidMinutes: "कृपया मिनटों की मान्य संख्या बताएं।",
    }
  };

  function t(key, ...params) {
    const str = (translations[currentLang] && translations[currentLang][key]) || translations['en'][key] || key;
    return params.reduce((s, p, i) => s.replace(`{${i}}`, p), str);
  }

  // ---- speech synthesis helpers ----
  function setVoiceByLang() {
    const voices = speechSynthesis.getVoices() || [];
    if (!voices.length) return;

    const langTag = currentLang === 'hi' ? 'hi' : 'en';

    let voice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(langTag));
    
    if (!voice) {
      voice = voices.find(v => v.name && v.name.toLowerCase().includes(langTag));
    }

    if (!voice) {
      voice = voices[0];
    }
    
    selectedVoice = voice;
    console.log(`[LOKI] Voice set to: ${selectedVoice ? selectedVoice.name : 'Default/None'} for language: ${currentLang}`);
  }
  
  speechSynthesis.onvoiceschanged = setVoiceByLang;
  setVoiceByLang();

  function speak(text) {
    try {
      if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
      
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1; utter.volume = 1; utter.pitch = 1;
      
      if (selectedVoice) utter.voice = selectedVoice;
      utter.lang = currentLang === 'hi' ? 'hi-IN' : 'en-US';
      
      console.log(`[LOKI SPEAK] Text: "${text}", Lang: ${utter.lang}`);

      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.warn('speak error', e);
    }
    if (output) output.textContent = text;
  }

  // ---- recognition setup ----
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let recognition = null;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.lang = currentLang === 'hi' ? 'hi-IN' : 'en-US';
    
    recognition.onresult = (event) => {
      const transcript = event.results[event.resultIndex][0].transcript;
      if (content) content.textContent = transcript;
      takeCommand((transcript || '').toLowerCase());
    };
    recognition.onend = () => {
      if (inputBox) inputBox.classList.remove('listening');
      if (content) content.textContent = t('clickToSpeak');
    };
    recognition.onerror = (err) => console.warn('recognition error', err);
  }

  // ---- UI toggle functions ----
  function updateToggleUI() {
    // Safety check to prevent errors if UI elements are missing
    if (!langLabel || !langToggle || !langDot) return; 
    langLabel.textContent = currentLang === 'hi' ? 'HI' : 'EN';
    langToggle.setAttribute('aria-pressed', currentLang === 'hi' ? 'true' : 'false');
    langDot.style.background = currentLang === 'hi' ? '#ef4444' : '#6366f1';
  }

  function switchLanguage(lang, persist = true) {
    if (lang !== 'en' && lang !== 'hi') return;
    
    const prevLang = currentLang;
    currentLang = lang;
    if (persist) localStorage.setItem('loki_lang', currentLang);

    console.log(`[LOKI] Switching language from ${prevLang} to ${currentLang}`);

    if (recognition) {
      try { recognition.abort(); } catch (e) {}
      try { recognition.lang = currentLang === 'hi' ? 'hi-IN' : 'en-US'; } catch (e) {}
    }

    setVoiceByLang();
    
    // Safety check before calling UI update
    if (langToggle) { 
        updateToggleUI();
    }
    
    const announcementKey = currentLang === 'hi' ? 'lokiHindiOn' : 'lokiEnglishOn';
    speak(t(announcementKey)); 
  }

  // **START OF CLICK LISTENER SECTION (Line 277 in the original script)**
  if (langToggle) {
    // This check ensures langToggle is not null before adding the listener.
    // If the error persists, it means the check is failing, which points to 
    // an issue in the console's line reporting, or the element is truly missing.
    langToggle.addEventListener('click', () => {
      switchLanguage(currentLang === 'hi' ? 'en' : 'hi');
      langToggle.focus();
    });
    langToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchLanguage(currentLang === 'hi' ? 'en' : 'hi');
      }
    });
  } else {
      // Log this in the console to confirm the element is missing.
      console.warn("Language toggle button not found. The button will be non-functional.");
  }
  // **END OF CLICK LISTENER SECTION**

  updateToggleUI();

  // ---- greeting and lifecycle ----
  function wishMe() {
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 12) speak(t('goodMorning'));
    else if (hour >= 12 && hour < 17) speak(t('goodAfternoon'));
    else speak(t('goodEvening'));
  }

  setTimeout(() => { 
    setVoiceByLang(); 
    speak(t('init')); 
    wishMe(); 
  }, 300);

  // ---- main button -> recognition ----
  if (btn) {
    btn.addEventListener('click', () => {
      if (inputBox) inputBox.classList.add('listening');
      if (content) content.textContent = t('listening');
      if (!recognition) {
        speak(currentLang === 'hi' ? 'ब्राउज़र में स्पीच रिकग्निशन समर्थित नहीं है।' : 'Speech recognition not supported in this browser.');
        return;
      }
      try { recognition.lang = currentLang === 'hi' ? 'hi-IN' : 'en-US'; } catch (e) {}
      try { recognition.start(); } catch (e) { console.warn('recognition start failed', e); }
    });
  }

  // ---- core takeCommand (full logic) ----
  function takeCommand(message) {
    if (!message) return;
    const msg = message.trim();

    // Language switch triggers (Manual command)
    if (msg.includes('loki hindi') || msg.includes('loki hind') || msg.includes('लोकी हिन्दी') || msg.includes('लोकी हिंदी') || msg.includes('लोकी हिन्द')) {
      switchLanguage('hi', true); return;
    } else if (msg.includes('loki english') || msg.includes('loki angrezi') || msg.includes('लोकी इंग्लिश') || msg.includes('लोकी इंग्लिश मोड')) {
      switchLanguage('en', true); return;
    }

    // ... (rest of the takeCommand function remains the same for brevity)

    // Greetings
    if (msg.includes('hey') || msg.includes('hello') || msg.includes('नमस्ते') || msg.includes('हैलो')) { speak(t('hello')); return; }
    if (msg.includes('how are you') || msg.includes('कैसे हो') || msg.includes('कैसे हैं')) { speak(t('fine')); return; }

    // Open sites
    if (msg.includes("open google") || msg.includes('गूगल खोलो')) { window.open("https://google.com", "_blank"); speak(t('opening') + " Google..."); return; }
    if (msg.includes("open youtube") || msg.includes('यूट्यूब खोलो')) { window.open("https://youtube.com", "_blank"); speak(t('opening') + " Youtube..."); return; }
    if (msg.includes("open facebook") || msg.includes('फेसबुक खोलो')) { window.open("https://facebook.com", "_blank"); speak(t('opening') + " Facebook..."); return; }

    // Search / Wikipedia
    if (msg.includes('what is') || msg.includes('who is') || msg.includes('what are') || msg.includes('क्या है') || msg.includes('कौन है')) {
      window.open(`https://www.google.com/search?q=${encodeURIComponent(message)}`, "_blank");
      speak(`${t('foundWeb')} ${message}`);
      return;
    }
    if (msg.includes('wikipedia') || msg.includes('विकिपीडिया')) {
      const query = message.replace(/wikipedia|विकिपीडिया/gi, '').trim();
      window.open(`https://en.wikipedia.org/wiki/${encodeURIComponent(query)}`, "_blank");
      speak(t('wikiFound') + " " + query);
      return;
    }

    // Time / Date
    if (msg.includes('current time') || msg.includes('समय क्या') || msg.includes('वर्तमान समय')) {
      const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
      speak(`${t('currentTime')} ${time}`); return;
    }
    if (msg.includes('date') || msg.includes('तारीख')) {
      const date = new Date().toLocaleString(undefined, { month: "short", day: "numeric" });
      speak(`${t('todaysDate')} ${date}`); return;
    }

    // Calculator
    if (msg.includes('calculator') || msg.includes('कैलकुलेटर')) {
      speak(t('openingCalculator'));
      window.open('https://www.google.com/search?q=calculator', '_blank');
      return;
    }

    // Play music
    if (msg.includes('play music') || msg.includes('संगीत चलाओ') || msg.includes('गाना चलाओ')) {
      const song = message.replace(/play music|संगीत चलाओ|गाना चलाओ/gi, '').trim();
      const query = song || 'music';
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, "_blank");
      speak(`${t('playingMusic')} ${query}`);
      return;
    }

    // Images
    if (msg.includes('show me images of') || msg.includes('की तस्वीरें दिखाओ') || msg.includes('की इमेज दिखाओ')) {
      const query = message.replace(/show me images of|की तस्वीरें दिखाओ|की इमेज दिखाओ/gi, '').trim();
      window.open(`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`, "_blank");
      speak(`${t('imagesOf')} ${query}`);
      return;
    }

    // News
    if (msg.includes('news') || msg.includes('समाचार')) {
      fetch('https://newsapi.org/v2/top-headlines?country=us&apiKey=b1dc6e81dc1b43b7a0fe94bf4ec559c5')
        .then(response => response.json())
        .then(data => {
          if (!data || !data.articles) { speak(t('couldntFetchNews')); return; }
          const articles = data.articles.slice(0,5);
          articles.forEach(article => speak(`${t('titlePrefix')} ${article.title}`));
        })
        .catch(error => { console.error(error); speak(t('couldntFetchNews')); });
      return;
    }

    // Joke
    if (msg.includes('tell me a joke') || msg.includes('चुटकुला बताओ')) {
      fetch('https://v2.jokeapi.dev/joke/Any?type=single')
        .then(response => response.json())
        .then(data => {
          const joke = data && data.joke ? data.joke : null;
          if (joke) speak(joke); else speak(t('couldntFetchJoke'));
        })
        .catch(error => { console.error(error); speak(t('couldntFetchJoke')); });
      return;
    }

    // Define
    if (msg.includes('define') || msg.includes('परिभाषा') || msg.includes('का मतलब')) {
      const word = message.replace(/define|परिभाषा|का मतलब/gi, '').trim();
      if (!word) { speak(t('couldntFindDefinition')); return; }
      fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`)
        .then(response => response.json())
        .then(data => {
          try {
            const definition = data[0].meanings[0].definitions[0].definition;
            const prefix = currentLang === 'hi' ? `${word} की परिभाषा:` : `The definition of ${word} is:`;
            speak(`${prefix} ${definition}`);
          } catch (e) { console.error(e); speak(t('couldntFindDefinition')); }
        })
        .catch(error => { console.error(error); speak(t('couldntFindDefinition')); });
      return;
    }

    // Weather
    if (msg.includes('weather in') || msg.includes('मौसम') || msg.includes('में मौसम')) {
      const location = message.replace(/weather in|मौसम|में मौसम/gi, '').trim();
      if (!location) { speak(t('couldntFetchWeather')); return; }
      const apiKey = 'fcf40471e2fc4f10cd9dc329f4bf9210';
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
          try {
            const tempK = data.main.temp;
            const tempC = (tempK - 273.15).toFixed(1);
            const description = data.weather[0].description;
            const msgText = `${t('weatherIn')} ${location} ${t('degreesC')} ${description}. (${tempC} °C)`;
            speak(msgText);
          } catch (e) { console.error(e); speak(t('couldntFetchWeather')); }
        })
        .catch(error => { console.error(error); speak(t('couldntFetchWeather')); });
      return;
    }

    // Recipes
    if (msg.includes('recipe for') || msg.includes('रेसिपी')) {
      const ingredient = message.replace(/recipe for|रेसिपी|रेसिपी के लिए/gi, '').trim();
      if (!ingredient) { speak(t('couldntFindRecipes')); return; }
      const apiKey = '3bf0231cb44d47fcaa0a604ab9762c2e';
      fetch(`https://api.spoonacular.com/recipes/complexSearch?query=${encodeURIComponent(ingredient)}&apiKey=${apiKey}`)
        .then(response => response.json())
        .then(data => {
          try {
            if (!data || !data.results || data.results.length === 0) { speak(t('couldntFindRecipes')); return; }
            const recipes = data.results.map(r => r.title).slice(0,5).join(', ');
            speak(`${t('recipesFor')} ${ingredient}: ${recipes}`);
          } catch (e) { console.error(e); speak(t('couldntFindRecipes')); }
        })
        .catch(error => { console.error(error); speak(t('couldntFindRecipes')); });
      return;
    }

    // Timer
    if (msg.includes('set a timer for') || msg.includes('टाइमर सेट करो')) {
      const time = message.replace(/set a timer for|टाइमर सेट करो/gi, '').trim();
      const minutes = parseInt(time);
      if (!isNaN(minutes)) {
        speak(`${t('setTimerFor')} ${minutes} minutes.`);
        setTimeout(() => { speak(`${t('timesUp')} ${minutes} minutes have passed.`); }, minutes * 60000);
      } else speak(t('invalidMinutes'));
      return;
    }

    // Reminder
    if (msg.includes('remind me to') || msg.includes('मुझे याद दिलाना')) {
      const task = message.replace(/remind me to|मुझे याद दिलाना/gi, '').trim();
      speak(`${t('remindInSeconds')} ${task} ${currentLang === 'hi' ? '10 सेकंड में' : 'in 10 seconds'}.`);
      setTimeout(() => { speak(`${t('reminder')} ${task}`); }, 10000);
      return;
    }

    // Calculate (eval warning)
    if (msg.includes("calculate") || msg.includes('गणना')) {
      const expression = message.replace(/calculate|कैलकुलेट|गणना/gi, '').trim();
      if (!expression) { speak(t('couldntCalculate')); return; }
      try {
        const result = eval(expression);
        speak(`${t('calculateResult')} ${expression} is ${result}`);
      } catch (error) { console.error(error); speak(t('couldntCalculate')); }
      return;
    }

    // Change voice
    if (msg.includes('change voice to') || msg.includes('आवाज़ बदलो')) {
      const voiceType = message.replace(/change voice to|आवाज़ बदलो|आवाज़/gi, '').trim().toLowerCase();
      const voices = speechSynthesis.getVoices() || [];
      let match = null;
      voices.forEach(v => {
        if ((v.name || '').toLowerCase().includes(voiceType) || (v.lang || '').toLowerCase().includes(voiceType)) match = v;
      });
      if (match) { 
        selectedVoice = match; 
        currentLang = match.lang.toLowerCase().startsWith('hi') ? 'hi' : 'en';
        updateToggleUI();
        speak(`${t('voiceChangedTo')} ${match.name}`); 
      }
      else speak(t('couldntFindVoice'));
      return;
    }

    // YouTube search
    if (msg.includes('search video on youtube') || msg.includes('यूट्यूब पर वीडियो खोजो')) {
      const query = message.replace(/search video on youtube|यूट्यूब पर वीडियो खोजो/gi, '').trim();
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, "_blank");
      speak(`${t('searchVideo')} ${query}`);
      return;
    }

    // Take a note
    if (msg.includes('take a note') || msg.includes('नोट लो')) {
      const noteText = message.replace(/take a note|नोट लो/gi, '').trim();
      localStorage.setItem("note", noteText);
      speak(`${t('noteSaved')} ${noteText}`);
      return;
    }

    // Word of the day (best effort)
    if (msg.includes('word of the day') || msg.includes('शब्द')) {
      fetch('https://api.dictionaryapi.dev/api/v2/entries/en/random')
        .then(response => response.json())
        .then(data => {
          try {
            const word = data[0].word;
            const definition = data[0].meanings[0].definitions[0].definition;
            speak(`${t('wordOfTheDay')} ${word}. ${definition}`);
          } catch (e) { console.error(e); speak(t('couldntFetchWord')); }
        })
        .catch(error => { console.error(error); speak(t('couldntFetchWord')); });
      return;
    }

    // Motivational quote
    if (msg.includes('give me a motivational quote') || msg.includes('प्रेरक उद्धरण')) {
      const quotes = [
        "The only way to do great work is to love what you do. – Steve Jobs",
        "Success is not the key to happiness. Happiness is the key to success. – Albert Schweitzer",
        "Believe you can and you're halfway there. – Theodore Roosevelt",
        "Your time is limited, don't waste it living someone else's life. – Steve Jobs",
        "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt"
      ];
      const quote = quotes[Math.floor(Math.random() * quotes.length)];
      speak(quote);
      return;
    }

    // Camera open/close
    if (msg.includes('open camera') || msg.includes('कैमरा खोलो')) {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true })
          .then(stream => { cameraStream = stream; video.srcObject = stream; video.style.display = 'block'; speak(t('cameraOpen')); })
          .catch(err => { console.error("Error accessing camera: ", err); speak(t('couldntAccessCamera')); });
      } else speak(t('cameraNotSupported'));
      return;
    }
    if (msg.includes('close camera') || msg.includes('कैमरा बंद करो')) {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null; video.srcObject = null; video.style.display = 'none';
        speak(t('cameraClosed'));
      } else speak(t('cameraNotOpen'));
      return;
    }

    // Fallback search
    window.open(`https://www.google.com/search?q=${encodeURIComponent(message)}`, "_blank");
    speak(`${t('fallbackSearch')} ${message}`);
  } // end takeCommand

  // ---- logout (preserved) ----
  window.logout = function logout() {
    if (confirm(currentLang === 'hi' ? 'क्या आप वाकई लॉगआउट करना चाहते हैं?' : 'Are you sure you want to logout?')) {
      window.location.href = 'login1.php';
    }
  };

  // Ensure UI matches persisted language on load
  if (langToggle) {
    updateToggleUI();
  }
});