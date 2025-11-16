const btn = document.querySelector('.talk');
const content = document.querySelector('.content');
const output = document.getElementById('output');
const video = document.getElementById('video');
const faceInfo = document.getElementById('face-info');



function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);

    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;

    window.speechSynthesis.speak(text_speak);
    output.textContent = text; // Display the output text
}


function wishMe() {
    var day = new Date();
    var hour = day.getHours();

    if (hour >= 0 && hour < 12) {
        speak("Good Morning Master...");
    } else if (hour >= 12 && hour < 17) {
        speak("Good Afternoon Master...");
    } else {
        speak("Good Evening Master...");
    }
}

window.addEventListener('load', () => {
    speak("Initializing LOKI...");
    wishMe();
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    const currentIndex = event.resultIndex;
    const transcript = event.results[currentIndex][0].transcript;
    content.textContent = transcript;
    takeCommand(transcript.toLowerCase());
};

btn.addEventListener('click', () => {
    content.textContent = "Listening...";
    recognition.start();
});

function takeCommand(message) {
    if (message.includes('hey') || message.includes('hello')) {
        speak("Hello Sir, I'm LOKI, How May I assist You?");
    } else if (message.includes('how are you')) {
        speak("I'm fine, what about you?");
    } else if (message.includes("open google")) {
        window.open("https://google.com", "_blank");
        speak("Opening Google...");
    } else if (message.includes("open youtube")) {
        window.open("https://youtube.com", "_blank");
        speak("Opening Youtube...");
    } else if (message.includes("open facebook")) {
        window.open("https://facebook.com", "_blank");
        speak("Opening Facebook...");
    } else if (message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "This is what I found on the internet regarding " + message;
        speak(finalText);
    } else if (message.includes('wikipedia')) {
        window.open(`https://en.wikipedia.org/wiki/${message.replace("wikipedia", "").trim()}`, "_blank");
        const finalText = "This is what I found on Wikipedia regarding " + message;
        speak(finalText);
    } else if (message.includes('current time')) {
        const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
        const finalText = "The current time is " + time;
        speak(finalText);
    } else if (message.includes('date')) {
        const date = new Date().toLocaleString(undefined, { month: "short", day: "numeric" });
        const finalText = "Today's date is " + date;
        speak(finalText);
    } else if (message.includes('calculator')) {
        window.open('Calculator:///');
        const finalText = "Opening Calculator";
        speak(finalText);
    } else if (message.includes('play music')) {
        const song = message.replace('play music', '').trim();
        window.open(`https://www.youtube.com/results?search_query=${song}`, "_blank");
        speak(`Playing music for ${song}.`);
    } else if (message.includes('show me images of')) {
        const query = message.replace('show me images of', '').trim();
        window.open(`https://www.google.com/search?tbm=isch&q=${query}`, "_blank");
        speak(`Here are some images of ${query}.`);
    } else if (message.includes('news')) {
        fetch('https://newsapi.org/v2/top-headlines?country=us&apiKey=b1dc6e81dc1b43b7a0fe94bf4ec559c5')
            .then(response => response.json())
            .then(data => {
                const articles = data.articles.slice(0, 5); // Get top 5 articles
                articles.forEach(article => {
                    speak(`Title: ${article.title}`);
                });
            })
            .catch(error => {
                speak("Sorry, I couldn't fetch the news.");
            });
    } else if (message.includes('tell me a joke')) {
        fetch('https://v2.jokeapi.dev/joke/Any?type=single')
            .then(response => response.json())
            .then(data => {
                const joke = data.joke;
                speak(joke);
            })
            .catch(error => {
                speak("Sorry, I couldn't fetch a joke right now.");
            });
    }
    else if (message.includes('define')) {
        const word = message.replace('define', '').trim();
        fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
            .then(response => response.json())
            .then(data => {
                const definition = data[0].meanings[0].definitions[0].definition;
                speak(`The definition of ${word} is: ${definition}`);
            })
            .catch(error => {
                speak("Sorry, I couldn't find the definition.");
            });
    } else if (message.includes('weather in')) {
        const location = message.replace('weather in', '').trim();
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=fcf40471e2fc4f10cd9dc329f4bf9210`)
            .then(response => response.json())
            .then(data => {
                const temperature = data.main.temp;
                const description = data.weather[0].description;
                speak(`The current temperature in ${location} is ${temperature} degrees Celsius with ${description}.`);
            })
            .catch(error => {
                speak("Sorry, I couldn't fetch the weather for that location.");
            });
    } else if (message.includes('recipe for')) {
        const ingredient = message.replace('recipe for', '').trim();
        fetch(`https://api.spoonacular.com/recipes/complexSearch?query=${ingredient}&apiKey=3bf0231cb44d47fcaa0a604ab9762c2e`)
            .then(response => response.json())
            .then(data => {
                const recipes = data.results.map(recipe => recipe.title).join(', ');
                speak(`Here are some recipes for ${ingredient}: ${recipes}`);
            })
            .catch(error => {
                speak("Sorry, I couldn't find any recipes.");
            });
    } else if (message.includes('set a timer for')) {
        const time = message.replace('set a timer for', '').trim();
        const minutes = parseInt(time);
        if (!isNaN(minutes)) {
            speak(`Setting a timer for ${minutes} minutes.`);
            setTimeout(() => {
                speak(`Time's up! ${minutes} minutes have passed.`);
            }, minutes * 60000);
        } else {
            speak("Please specify a valid number of minutes.");
        }
    } else if (message.includes('remind me to')) {
        const task = message.replace('remind me to', '').trim();
        speak(`I will remind you to ${task} in 10 seconds.`);
        setTimeout(() => {
            speak(`Reminder: ${task}`);
        }, 10000); // 10 seconds
    }

    else if (message.includes("calculate")) {
        const expression = message.replace("calculate", "").trim();
        try {
            const result = eval(expression); // Be cautious with eval; it's used here for simplicity
            speak(`The result of ${expression} is ${result}`);
        } catch (error) {
            speak("Sorry, I couldn't calculate that.");
        }
    }
    else if (message.includes('change voice to')) {
        const voiceType = message.replace('change voice to', '').trim().toLowerCase();
        const voices = speechSynthesis.getVoices();
        let selectedVoice;

        voices.forEach(voice => {
            if (voice.name.toLowerCase().includes(voiceType)) {
                selectedVoice = voice;
            }
        });

        if (selectedVoice) {
            speechSynthesis.getVoices().forEach(voice => {
                if (voice.name === selectedVoice.name) {
                    speechSynthesis.voice = voice;
                    speak(`I have changed my voice to ${voice.name}`);
                }
            });
        } else {
            speak("Sorry, I couldn't find that voice.");
        }
    }

    else if (message.includes('search video on youtube')) {
        const query = message.replace('search video on youtube', '').trim();
        window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank");
        speak(`Here are some videos I found for ${query}`);
    }
    else if (message.includes('take a note')) {
        const noteText = message.replace('take a note', '').trim();
        localStorage.setItem("note", noteText);  // Save the note in localStorage
        speak(`Your note has been saved: ${noteText}`);
    }
    else if (message.includes('word of the day')) {
        fetch('https://api.dictionaryapi.dev/api/v2/entries/en/random')
            .then(response => response.json())
            .then(data => {
                const word = data[0].word;
                const definition = data[0].meanings[0].definitions[0].definition;
                speak(`Word of the day: ${word}. Definition: ${definition}`);
            })
            .catch(error => {
                speak("Sorry, I couldn't fetch the word of the day.");
            });
    }

    else if (message.includes('give me a motivational quote')) {
        const quotes = [
            "The only way to do great work is to love what you do. – Steve Jobs",
            "Success is not the key to happiness. Happiness is the key to success. – Albert Schweitzer",
            "Believe you can and you're halfway there. – Theodore Roosevelt",
            "Your time is limited, don't waste it living someone else's life. – Steve Jobs",
            "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt"
        ];
        const quote = quotes[Math.floor(Math.random() * quotes.length)];
        speak(quote);
    }



    else {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "I found some information for " + message + " on Google";
        speak(finalText);
    }
}



// JavaScript for hamburger toggle
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');

hamburger.addEventListener('click', () => {
    menu.classList.toggle('show');
});

// Optional: Close menu if clicked outside (for better UX)
document.addEventListener('click', (event) => {
    if (!hamburger.contains(event.target) && !menu.contains(event.target)) {
        menu.classList.remove('show');
    }
});

// Logout function (customize as needed, e.g., redirect or session destroy)
function logout() {
    // Example: Redirect to login page or handle logout
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'login1.php'; // Adjust to your logout URL
    }
}











