document.addEventListener('DOMContentLoaded', () => {

    // --- LOGIC FOR LANDING PAGE (index.html) ---
    if (document.querySelector('.landing-page-wrapper')) {
        const languageSelector = document.getElementById('languageSelector');
        const startQueryBtn = document.getElementById('startQueryBtn');
        const headerLangText = document.getElementById('headerLangText');
        const translations = { 'en': { headerLang: 'English', mainHeading: 'Haritha Sahayak', subHeading: 'Green Assistant', description: 'Your AI-powered farming companion providing expert guidance in your native language. Get personalized advice for crops, weather, pests, and government schemes.', feature1: '<i class="fa-solid fa-microphone-lines"></i> Voice & Text Support', feature2: '<i class="fa-solid fa-leaf"></i> Crop Analysis', feature3: '<i class="fa-solid fa-user-doctor"></i> Expert Guidance', selectPrompt: 'Select your preferred language:', ctaButton: 'Start Your Query', finalTagline: 'Get instant agricultural guidance in your language' }, 'ml': { headerLang: 'മലയാളം', mainHeading: 'ഹരിത സഹായി', subHeading: 'ഗ്രീൻ അസിസ്റ്റന്റ്', description: 'നിങ്ങളുടെ മാതൃഭാഷയിൽ വിദഗ്ദ്ധ മാർഗ്ഗനിർദ്ദേശം നൽകുന്ന AI-പവർ ചെയ്യുന്ന കാർഷിക സഹായി. വിളകൾ, കാലാവസ്ഥ, കീടങ്ങൾ, സർക്കാർ പദ്ധതികൾ എന്നിവയ്ക്കായി വ്യക്തിഗത ഉപദേശം നേടുക.', feature1: '<i class="fa-solid fa-microphone-lines"></i> വോയ്‌സ് & ടെക്സ്റ്റ്', feature2: '<i class="fa-solid fa-leaf"></i> വിള വിശകലനം', feature3: '<i class="fa-solid fa-user-doctor"></i> വിദഗ്ദ്ധ മാർഗ്ഗനിർദ്ദേശം', selectPrompt: 'നിങ്ങളുടെ ഇഷ്ട ഭാഷ തിരഞ്ഞെടുക്കുക:', ctaButton: 'ചോദ്യം ആരംഭിക്കുക', finalTagline: 'നിങ്ങളുടെ ഭാഷയിൽ തൽക്ഷണ കാർഷിക മാർഗ്ഗനിർദ്ദേശം നേടുക' }, 'hi': { headerLang: 'हिन्दी', mainHeading: 'हरيت सहायक', subHeading: 'ग्रीन असिस्टेंट', description: 'आपकी एआई-संचालित खेती का साथी जो आपकी मूल भाषा में विशेषज्ञ मार्गदर्शन प्रदान करता है। फसलों, मौसम, कीटों और सरकारी योजनाओं के लिए व्यक्तिगत सलाह प्राप्त करें।', feature1: '<i class="fa-solid fa-microphone-lines"></i> वॉयस और टेक्स्ट सपोर्ट', feature2: '<i class="fa-solid fa-leaf"></i> फसल विश्लेषण', feature3: '<i class="fa-solid fa-user-doctor"></i> विशेषज्ञ मार्गदर्शन', selectPrompt: 'अपनी पसंदीदा भाषा चुनें:', ctaButton: 'अपनी क्वेरी शुरू करें', finalTagline: 'अपनी भाषा में तुरंत कृषि मार्गदर्शन प्राप्त करें' }, 'ta': { headerLang: 'தமிழ்', mainHeading: 'ஹரித சஹாயக்', subHeading: 'பசுமை உதவியாளர்', description: 'உங்கள் தாய்மொழியில் நிபுணர் வழிகாட்டுதலை வழங்கும் AI-இயங்கும் விவசாய துணை. பயிர்கள், வானிலை, பூச்சிகள் மற்றும் அரசாங்க திட்டங்களுக்கு தனிப்பயனாக்கப்பட்ட ஆலோசனைகளைப் பெறுங்கள்.', feature1: '<i class="fa-solid fa-microphone-lines"></i> குரல் மற்றும் உரை ஆதரவு', feature2: '<i class="fa-solid fa-leaf"></i> பயிர் பகுப்பாய்வு', feature3: '<i class="fa-solid fa-user-doctor"></i> நிபுணர் வழிகாட்டுதல்', selectPrompt: 'உங்களுக்கு விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்:', ctaButton: 'உங்கள் வினவலைத் தொடங்குங்கள்', finalTagline: 'உங்கள் மொழியில் உடனடி விவசாய வழிகாட்டுதலைப் பெறுங்கள்' }, 'te': { headerLang: 'తెలుగు', mainHeading: 'హరిత సహాయక్', subHeading: 'గ్రీన్ అసిస్టెంట్', description: 'మీ మాతృభాషలో నిపుణుల మార్గదర్శకత్వం అందించే మీ AI-ఆధారిత వ్యవసాయ సహచరుడు. పంటలు, వాతావరణం, తెగుళ్లు మరియు ప్రభుత్వ పథకాలకు వ్యక్తిగతీకరించిన సలహాలను పొందండి.', feature1: '<i class="fa-solid fa-microphone-lines"></i> వాయిస్ & టెక్స్ట్ మద్దతు', feature2: '<i class="fa-solid fa-leaf"></i> పంట విశ్లేషణ', feature3: '<i class="fa-solid fa-user-doctor"></i> నిపుణుల మార్గదర్శకత్వం', selectPrompt: 'మీకు ఇష్టమైన భాషను ఎంచుకోండి:', ctaButton: 'మీ ప్రశ్నను ప్రారంభించండి', finalTagline: 'మీ భాషలో తక్షణ వ్యవసాయ మార్గదర్శకత్వం పొందండి' }, 'kn': { headerLang: 'ಕನ್ನಡ', mainHeading: 'ಹರಿತ ಸಹಾಯಕ', subHeading: 'ಗ್ರೀನ್ ಅಸಿಸ್ಟೆಂಟ್', description: 'ನಿಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ ನೀಡುವ ನಿಮ್ಮ AI-ಚಾಲಿತ ಕೃಷಿ ಸಂಗಾತಿ. ಬೆಳೆಗಳು, ಹವಾಮಾನ, ಕೀಟಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ವೈಯಕ್ತಿಕ ಸಲಹೆ ಪಡೆಯಿರಿ.', feature1: '<i class="fa-solid fa-microphone-lines"></i> ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯ ಬೆಂಬಲ', feature2: '<i class="fa-solid fa-leaf"></i> ಬೆಳೆ ವಿಶ್ಲೇಷಣೆ', feature3: '<i class="fa-solid fa-user-doctor"></i> ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ', selectPrompt: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:', ctaButton: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ', finalTagline: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ತಕ್ಷಣದ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನವನ್ನು ಪಡೆಯಿರಿ' }, 'bn': { headerLang: 'বাংলা', mainHeading: 'হরিৎ সহায়ক', subHeading: 'গ্রীন অ্যাসিস্ট্যান্ট', description: 'আপনার মাতৃভাষায় বিশেষজ্ঞ নির্দেশনা প্রদানকারী আপনার AI-চালিত কৃষি সঙ্গী। ফসল, আবহাওয়া, কীটপতঙ্গ এবং সরকারি প্রকল্পের জন্য ব্যক্তিগত পরামর্শ পান।', feature1: '<i class="fa-solid fa-microphone-lines"></i> ভয়েস এবং টেক্সট সাপোর্ট', feature2: '<i class="fa-solid fa-leaf"></i> ফসল বিশ্লেষণ', feature3: '<i class="fa-solid fa-user-doctor"></i> বিশেষজ্ঞ নির্দেশিকা', selectPrompt: 'আপনার পছন্দের ভাষা নির্বাচন করুন:', ctaButton: 'আপনার প্রশ্ন শুরু করুন', finalTagline: 'আপনার ভাষায় তাত্ক্ষণিক কৃষি নির্দেশিকা পান' }, 'mr': { headerLang: 'मराठी', mainHeading: 'हरित सहायक', subHeading: 'ग्रीन असिस्टंट', description: 'तुमचा एआय-चालित शेती सोबती जो तुमच्या मातृभाषेत तज्ञ मार्गदर्शन प्रदान करतो. पिके, हवामान, कीटक आणि सरकारी योजनांसाठी वैयक्तिकृत सल्ला मिळवा.', feature1: '<i class="fa-solid fa-microphone-lines"></i> व्हॉइस आणि टेक्स्ट सपोर्ट', feature2: '<i class="fa-solid fa-leaf"></i> पीक विश्लेषण', feature3: '<i class="fa-solid fa-user-doctor"></i> तज्ञ मार्गदर्शन', selectPrompt: 'तुमची आवडती भाषा निवडा:', ctaButton: 'तुमची क्वेरी सुरू करा', finalTagline: 'तुमच्या भाषेत त्वरित कृषी मार्गदर्शन मिळवा' }, 'gu': { headerLang: 'ગુજરાતી', mainHeading: 'હરિત સહાયક', subHeading: 'ગ્રીન આસિસ્ટન્ટ', description: 'તમારી માતૃભાષામાં નિષ્ણાત માર્ગદર્શન આપતો તમારો AI-સંચાલિત ખેતીનો સાથી. પાક, હવામાન, જીવાતો અને સરકારી યોજનાઓ માટે વ્યક્તિગત સલાહ મેળવો.', feature1: '<i class="fa-solid fa-microphone-lines"></i> વૉઇસ અને ટેક્સ્ટ સપોર્ટ', feature2: '<i class="fa-solid fa-leaf"></i> પાક વિશ્લેષણ', feature3: '<i class="fa-solid fa-user-doctor"></i> નિષ્ણાત માર્ગદર્શન', selectPrompt: 'તમારી પસંદગીની ભાષા પસંદ કરો:', ctaButton: 'તમારી ક્વેરી શરૂ કરો', finalTagline: 'તમારી ભાષામાં ત્વરિત કૃષિ માર્ગદર્શન મેળવો' }, 'pa': { headerLang: 'ਪੰਜਾਬੀ', mainHeading: 'ਹਰਿਤਾ ਸਹਾਇਕ', subHeading: 'ਗ੍ਰੀਨ ਅਸਿਸਟੈਂਟ', description: 'ਤੁਹਾਡਾ AI-ਸੰਚਾਲਿਤ ਖੇਤੀਬਾੜੀ ਸਾਥੀ ਜੋ ਤੁਹਾਡੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਮਾਹਰ ਮਾਰਗਦਰਸ਼ਨ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ। ਫਸਲਾਂ, ਮੌਸਮ, ਕੀੜਿਆਂ ਅਤੇ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਲਈ ਵਿਅਕਤੀਗਤ ਸਲਾਹ ਪ੍ਰਾਪਤ ਕਰੋ।', feature1: '<i class="fa-solid fa-microphone-lines"></i> ਆਵਾਜ਼ ਅਤੇ ਟੈਕਸਟ ਸਹਾਇਤਾ', feature2: '<i class="fa-solid fa-leaf"></i> ਫਸਲ ਵਿਸ਼ਲੇਸ਼ਣ', feature3: '<i class="fa-solid fa-user-doctor"></i> ਮਾਹਰ ਮਾਰਗਦਰਸ਼ਨ', selectPrompt: 'ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ:', ctaButton: 'ਆਪਣੀ ਪੁੱਛਗਿੱਛ ਸ਼ੁਰੂ ਕਰੋ', finalTagline: 'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਤੁਰੰਤ ਖੇਤੀਬਾੜੀ ਮਾਰਗਦਰਸ਼ਨ ਪ੍ਰਾਪਤ ਕਰੋ' }, 'or': { headerLang: 'ଓଡ଼ିଆ', mainHeading: 'ହରିତ ସହାୟକ', subHeading: 'ଗ୍ରୀନ୍ ଆସିଷ୍ଟାଣ୍ଟ', description: 'ଆପଣଙ୍କ ମାତୃଭାଷାରେ ବିଶେଷଜ୍ଞ ମାର୍ଗଦର୍ଶନ ପ୍ରଦାନ କରୁଥିବା ଆପଣଙ୍କର AI-ଚାଳିତ କୃଷି ସାଥୀ | ଫସଲ, ପାଣିପାଗ, କୀଟ ଏବଂ ସରକାରୀ ଯୋଜନା ପାଇଁ ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ପାଆନ୍ତୁ |', feature1: '<i class="fa-solid fa-microphone-lines"></i> ଭଏସ୍ ଏବଂ ଟେକ୍ସଟ୍ ସମର୍ଥନ', feature2: '<i class="fa-solid fa-leaf"></i> ଫସଲ ବିଶ୍ଳେଷଣ', feature3: '<i class="fa-solid fa-user-doctor"></i> ବିଶେଷଜ୍ଞ ମାର୍ଗଦର୍ଶନ', selectPrompt: 'ଆପଣଙ୍କର ପସନ୍ଦର ଭାଷା ଚୟନ କରନ୍ତୁ:', ctaButton: 'ଆପଣଙ୍କର ପ୍ରଶ୍ନ ଆରମ୍ଭ କରନ୍ତୁ', finalTagline: 'ଆପଣଙ୍କ ଭାଷାରେ ତୁରନ୍ତ କୃଷି ମାର୍ଗଦର୍ଶନ ପାଆନ୍ତୁ' } };
        const setLanguage = (lang) => { if (!translations[lang]) lang = 'en'; document.querySelectorAll('[data-translate-key]').forEach(el => { const key = el.getAttribute('data-translate-key'); el.innerHTML = translations[lang][key]; }); headerLangText.textContent = translations[lang].headerLang; localStorage.setItem('userLanguage', lang); startQueryBtn.classList.remove('disabled'); };
        languageSelector.addEventListener('change', (e) => { setLanguage(e.target.value); });
        const savedLang = localStorage.getItem('userLanguage') || 'en'; languageSelector.value = savedLang; setLanguage(savedLang);
    }


    // --- LOGIC FOR CHAT PAGE (chat.html) ---
    if (document.querySelector('.chat-container')) {
        
        const weatherSection = document.getElementById('weatherSection');
        const weatherHeader = document.getElementById('weatherHeader');
        const weatherContent = document.getElementById('weatherContent');
        const apiKey = '22b7d8d0565ecd686781e9b7db05f94a';
        weatherHeader.addEventListener('click', () => weatherSection.classList.toggle('active'));
        function fetchWeather(lat, lon) { const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,alerts&appid=${apiKey}`; fetch(url).then(response => { if (!response.ok) throw new Error(`API request failed: ${response.status}`); return response.json(); }).then(data => updateWeatherUI(data)).catch(error => { console.error("Weather Fetch Error:", error); weatherContent.innerHTML = `<p class="error-text">Could not fetch weather. Check API key or allow location access.</p>`; }); }
        function updateWeatherUI(data) { const current = data.current; const locationName = data.timezone.split('/')[1].replace('_', ' '); const currentHtml = `<div class="current-weather"><img src="https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png" alt="Weather Icon" class="current-weather-icon"><div class="current-temp">${Math.round(current.temp)}°C</div><div class="current-details"><div class="location">${locationName}</div><div class="description">${current.weather[0].description}</div></div></div>`; let rainInfo = "No rain expected in the next hour."; if (data.hourly && data.hourly[0].pop > 0.3) { rainInfo = `Rain likely in the next hour (${Math.round(data.hourly[0].pop * 100)}% chance).`; } const rainHtml = `<p class="rain-prediction"><i class="fa-solid fa-umbrella"></i> ${rainInfo}</p>`; const detailsHtml = `<div class="weather-details"><div class="detail-box"><div class="label">Wind</div><div class="value">${current.wind_speed} m/s</div></div><div class="detail-box"><div class="label">Humidity</div><div class="value">${current.humidity}%</div></div></div>`; let dailyHtml = '<h3 class="daily-forecast-title">5-Day Forecast</h3><div class="daily-forecast">'; data.daily.slice(1, 6).forEach(day => { const dayName = new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }); dailyHtml += `<div class="forecast-day"><div class="day">${dayName}</div><img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" alt="Icon" class="icon"><div class="temp">${Math.round(day.temp.max)}° / ${Math.round(day.temp.min)}°</div></div>`; }); dailyHtml += '</div>'; weatherContent.innerHTML = currentHtml + rainHtml + detailsHtml + dailyHtml; }
        function getLocation() { if (navigator.geolocation) { navigator.geolocation.getCurrentPosition((position) => fetchWeather(position.coords.latitude, position.coords.longitude), (error) => { console.error("Geolocation Error:", error); weatherContent.innerHTML = `<p class="error-text">Please allow location access to see the weather.</p>`; }); } else { weatherContent.innerHTML = `<p class="error-text">Geolocation is not supported.</p>`; } }

        const chatWindow = document.getElementById('chat-window');
        const userInput = document.getElementById('userInput');
        const sendBtn = document.getElementById('sendBtn');
        const chatTitle = document.getElementById('chat-title');
        const suggestedPromptsContainer = document.getElementById('suggested-prompts');
        const typingIndicator = document.getElementById('typingIndicator');
        const uploadBtn = document.getElementById('uploadBtn');
        const imageUpload = document.getElementById('imageUpload');
        const micBtn = document.getElementById('micBtn');
        
        const userLang = localStorage.getItem('userLanguage') || 'en';
        const chatTranslations = { 'en': { title: "Haritha Sahayak", welcome: "Greetings! I am Haritha Sahayak. How can I help you?", placeholder: "Type your message here...", prompts: ["Today's Weather", "Crop Diseases", "Market Price"], imageAck: "Thanks for the image. Analyzing the crop..." }, 'ml': { title: "ഹരിത സഹായി", welcome: "നമസ്കാരം! ഞാൻ ഹരിത സഹായി. നിങ്ങൾക്ക് എന്തറിയണം?", placeholder: "ഇവിടെ സന്ദേശം ടൈപ്പ് ചെയ്യുക...", prompts: ["ഇന്നത്തെ കാലാവസ്ഥ", "വിള രോഗങ്ങൾ", "വിപണി വില"], imageAck: "ചിത്രത്തിന് നന്ദി. വിള വിശകലനം ചെയ്യുന്നു..." }, 'hi': { title: "हरित सहायक", welcome: "नमस्ते! मैं हरित सहायक हूं। मैं आपकी कैसे मदद कर सकता हूं?", placeholder: "अपना संदेश यहां टाइप करें...", prompts: ["आज का मौसम", "फसल रोग", "बाजार मूल्य"], imageAck: "छवि के लिए धन्यवाद। फसल का विश्लेषण किया जा रहा है..." }, 'ta': { title: "ஹரித சஹாயக்", welcome: "வணக்கம்! நான் ஹரித சஹாயக். நான் உங்களுக்கு எப்படி உதவ முடியும்?", placeholder: "உங்கள் செய்தியை இங்கே தட்டச்சு செய்க...", prompts: ["இன்றைய வானிலை", "பயிர் நோய்கள்", "சந்தை விலை"], imageAck: "படத்திற்கு நன்றி. பயிரை பகுப்பாய்வு செய்கிறது..." } };
        
        const currentLang = chatTranslations[userLang] || chatTranslations.en;
        chatTitle.textContent = currentLang.title;
        userInput.placeholder = currentLang.placeholder;
        addMessage(currentLang.welcome, 'ai-message');
        currentLang.prompts.forEach(promptText => { const promptBtn = document.createElement('button'); promptBtn.className = 'prompt-btn'; promptBtn.textContent = promptText; promptBtn.onclick = () => { userInput.value = promptText; sendMessage(); }; suggestedPromptsContainer.appendChild(promptBtn); });

        sendBtn.addEventListener('click', sendMessage);
        userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

        function addMessage(htmlContent, className) { const messageDiv = document.createElement('div'); messageDiv.className = `chat-message ${className}`; const contentSpan = document.createElement('span'); contentSpan.className = 'message-content'; contentSpan.innerHTML = htmlContent; const timestampSpan = document.createElement('span'); timestampSpan.className = 'timestamp'; timestampSpan.textContent = getTimeStamp(); messageDiv.appendChild(contentSpan); messageDiv.appendChild(timestampSpan); chatWindow.appendChild(messageDiv); chatWindow.scrollTop = chatWindow.scrollHeight; }
        function getTimeStamp() { const now = new Date(); let hours = now.getHours(); let minutes = now.getMinutes(); const ampm = hours >= 12 ? 'PM' : 'AM'; hours = hours % 12; hours = hours ? hours : 12; minutes = minutes < 10 ? '0' + minutes : minutes; return `${hours}:${minutes} ${ampm}`; }
        function sendMessage() { const messageText = userInput.value.trim(); if (messageText === '') return; addMessage(messageText, 'user-message'); userInput.value = ''; suggestedPromptsContainer.style.display = 'none'; typingIndicator.style.display = 'flex'; chatWindow.scrollTop = chatWindow.scrollHeight; setTimeout(() => { typingIndicator.style.display = 'none'; const aiResponse = getAIResponse(messageText, userLang); addMessage(aiResponse, 'ai-message'); }, 1500 + Math.random() * 500); }
        function getAIResponse(userMessage, lang) { return "This is a dummy response. The AI backend is not connected yet."; }

        uploadBtn.addEventListener('click', () => { imageUpload.click(); });
        imageUpload.addEventListener('change', (e) => { const file = e.target.files[0]; if (file) { const reader = new FileReader(); reader.onload = (event) => { const imgHtml = `<img src="${event.target.result}" alt="Uploaded Crop Image" class="chat-image-preview">`; addMessage(imgHtml, 'user-message'); typingIndicator.style.display = 'flex'; chatWindow.scrollTop = chatWindow.scrollHeight; setTimeout(() => { typingIndicator.style.display = 'none'; const ackMessage = currentLang.imageAck || "Thanks for the image. Analyzing..."; addMessage(ackMessage, 'ai-message'); }, 1200); }; reader.readAsDataURL(file); } });

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        let recognition;
        let isListening = false;

        if (SpeechRecognition) {
            recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            const speechLangMap = { 'en': 'en-US', 'ml': 'ml-IN', 'hi': 'hi-IN', 'ta': 'ta-IN', 'te': 'te-IN', 'kn': 'kn-IN', 'bn': 'bn-IN', 'mr': 'mr-IN', 'gu': 'gu-IN' };
            
            micBtn.addEventListener('click', () => {
                if (isListening) return;
                recognition.lang = speechLangMap[userLang] || 'en-US';
                try {
                    recognition.start();
                } catch(error) {
                    console.error("Speech recognition could not start:", error);
                    isListening = false;
                }
            });

            recognition.onstart = () => {
                isListening = true;
                micBtn.classList.add('listening');
            };
            recognition.onresult = (event) => {
                userInput.value = event.results[0][0].transcript;
                sendMessage();
            };
            recognition.onerror = (event) => {
                console.error("Speech recognition error:", event.error);
            };
            recognition.onend = () => {
                isListening = false;
                micBtn.classList.remove('listening');
            };

        } else {
            console.log("Speech recognition not supported in this browser.");
            micBtn.style.display = 'none';
        }

        getLocation();
    }
});