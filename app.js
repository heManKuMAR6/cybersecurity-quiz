// ========== STATE ==========
const state = {
  currentLesson: 0,
  currentQuestion: 0,
  quizScore: 0,
  totalScore: 0,
  scores: {},
  completed: {},
  answers: [],
  streak: 0,
  userName: '',
};

// ========== LESSONS DATA ==========
const lessons = [
  {
    id: 0, icon: "🔑", title: "Password Security",
    desc: "Learn what makes a password strong or weak",
    content: `
      <h3>WHY PASSWORDS MATTER</h3>
      <p>Your password is the first line of defense. Weak passwords are the #1 cause of account breaches worldwide.</p>
      <h3>WHAT MAKES A STRONG PASSWORD?</h3>
      <ul>
        <li>At least <strong>12 characters</strong> long</li>
        <li>Mix of uppercase, lowercase, numbers, symbols</li>
        <li>No dictionary words or personal info</li>
        <li>Unique for every account — never reuse!</li>
      </ul>
      <div class="tip-box">💡 <strong>Pro Tip:</strong> Use a passphrase like <em>Coffee!Rocket$Moon42</em> — easy to remember, hard to crack.</div>
      <h3>WHAT TO AVOID</h3>
      <ul>
        <li>password123, qwerty, 111111</li>
        <li>Your pet's name or birthday</li>
        <li>The same password on multiple sites</li>
      </ul>
      <h3>PASSWORD MANAGERS</h3>
      <p>Tools like Bitwarden, 1Password, or Apple Keychain generate and store strong passwords for you. Use one!</p>
    `,
    quiz: [
      { q: "Which of these is the strongest password?", options: ["password123", "John1990!", "T#9mK!vQ2$xL", "MyDog"], answer: 2, explanation: "T#9mK!vQ2$xL is 12 characters with symbols, numbers, and mixed case — hardest to crack." },
      { q: "How long should a strong password be at minimum?", options: ["6 characters", "8 characters", "12 characters", "4 characters"], answer: 2, explanation: "Security experts recommend at least 12 characters. Longer is always better." },
      { q: "What is the biggest risk of reusing the same password?", options: ["It gets forgotten", "One breach exposes ALL your accounts", "It is too short", "It slows your computer"], answer: 1, explanation: "If one site is hacked, attackers try that password everywhere — called credential stuffing." },
      { q: "Which tool helps you manage many strong passwords safely?", options: ["A sticky note", "Your browser history", "A password manager", "A spreadsheet"], answer: 2, explanation: "Password managers like Bitwarden encrypt and store all your passwords securely." },
      { q: "Which is an example of a good passphrase?", options: ["qwerty", "Blue!Monkey$Rain77", "abc123", "login2024"], answer: 1, explanation: "Blue!Monkey$Rain77 combines random words with symbols and numbers — memorable yet secure." }
    ]
  },
  {
    id: 1, icon: "🎣", title: "Phishing Emails",
    desc: "Spot fake emails before they trap you",
    content: `
      <h3>WHAT IS PHISHING?</h3>
      <p>Phishing is when attackers send fake emails pretending to be trusted companies to steal your credentials or money.</p>
      <h3>RED FLAGS TO SPOT</h3>
      <ul>
        <li>Sender email doesn't match the real domain</li>
        <li>Urgent language: "Act NOW or your account closes!"</li>
        <li>Suspicious links — hover before clicking</li>
        <li>Poor grammar and spelling errors</li>
        <li>Asking for passwords or card info via email</li>
      </ul>
      <div class="tip-box">💡 <strong>Rule:</strong> Legitimate companies NEVER ask for your password via email. Ever.</div>
      <h3>TYPES OF PHISHING</h3>
      <ul>
        <li><strong>Spear phishing</strong> — targeted using your personal info</li>
        <li><strong>Smishing</strong> — phishing via SMS</li>
        <li><strong>Whaling</strong> — targeted at executives</li>
      </ul>
    `,
    quiz: [
      { q: "You get an email from 'support@paypa1.com' saying your account is locked. What do you do?", options: ["Click the link and login", "Call the number in the email", "Delete it — paypa1.com is a fake domain", "Reply with your password"], answer: 2, explanation: "Paypa1.com uses '1' instead of 'l' — classic domain spoofing. Always verify the sender.", phishing: true },
      { q: "An email says 'URGENT: Account suspended in 2 hours!' This is a sign of:", options: ["A real security alert", "Phishing using urgency tactics", "A routine notification", "A software update"], answer: 1, explanation: "Creating false urgency is a classic phishing tactic to make you act before thinking." },
      { q: "What should you do BEFORE clicking any link in an email?", options: ["Forward it to friends", "Hover to check the real URL", "Click and see what loads", "Print the email"], answer: 1, explanation: "Hovering reveals the actual URL destination. If suspicious — don't click." },
      { q: "Which is a sign of a phishing email?", options: ["Personalized greeting with full name", "Sent from noreply@amazon.com", "Generic 'Dear Customer' + grammar errors", "Has an unsubscribe link"], answer: 2, explanation: "Generic greetings and grammar errors are strong phishing indicators." },
      { q: "A 'Google' email asks you to verify your password via a link. You should:", options: ["Click and verify immediately", "Ignore it — Google never asks for passwords via email", "Reply with your password", "Forward to colleagues"], answer: 1, explanation: "Legitimate services will NEVER ask for your password through an email link." }
    ]
  },
  {
    id: 2, icon: "📶", title: "Public WiFi Dangers",
    desc: "Stay safe on coffee shop and airport networks",
    content: `
      <h3>THE RISK OF PUBLIC WiFi</h3>
      <p>Public WiFi is often unencrypted. Anyone on the same network can potentially intercept your data.</p>
      <h3>COMMON ATTACKS</h3>
      <ul>
        <li><strong>Man-in-the-Middle:</strong> Attacker intercepts your communication</li>
        <li><strong>Evil Twin:</strong> Fake hotspot named "Starbucks_Free_WiFi"</li>
        <li><strong>Packet Sniffing:</strong> Capturing unencrypted data packets</li>
      </ul>
      <div class="tip-box">💡 <strong>Solution:</strong> Always use a VPN on public WiFi. It encrypts all your traffic.</div>
      <h3>SAFE PRACTICES</h3>
      <ul>
        <li>Use a trusted VPN (ProtonVPN, Mullvad)</li>
        <li>Only visit HTTPS sites</li>
        <li>Avoid banking or shopping on public WiFi</li>
        <li>Use your phone hotspot instead when possible</li>
      </ul>
    `,
    quiz: [
      { q: "What is a 'Man-in-the-Middle' attack?", options: ["A virus that deletes files", "Attacker intercepts your communication", "A fake antivirus popup", "Spam email"], answer: 1, explanation: "In a MitM attack, the attacker secretly intercepts communication between you and a server." },
      { q: "You see 'Airport_WiFi' and 'Airport_WiFi_Free'. What's the risk?", options: ["Both are safe", "The _Free one could be an Evil Twin fake hotspot", "The official one is dangerous", "All airport WiFi is secure"], answer: 1, explanation: "Evil Twin attacks use convincing names. Always verify the official network with staff." },
      { q: "Best protection on public WiFi:", options: ["Incognito mode", "A strong password", "A VPN", "Turning off Bluetooth"], answer: 2, explanation: "A VPN encrypts all traffic, making it unreadable even if intercepted." },
      { q: "Which are safer to visit on public WiFi?", options: ["HTTP websites", "HTTPS websites with a padlock", "Any site equally safe", "Only .gov sites"], answer: 1, explanation: "HTTPS encrypts data between your browser and the server." },
      { q: "What to avoid without a VPN on public WiFi:", options: ["Reading news", "Online banking or shopping", "Watching YouTube", "Searching Google"], answer: 1, explanation: "Banking involves sensitive credentials — never do this on unsecured networks without a VPN." }
    ]
  },
  {
    id: 3, icon: "🔐", title: "Two-Factor Authentication",
    desc: "Add a second lock to all your accounts",
    content: `
      <h3>WHAT IS 2FA?</h3>
      <p>Two-Factor Authentication adds a second verification step beyond your password. Even if someone steals your password, they still can't get in.</p>
      <h3>THE THREE FACTORS</h3>
      <ul>
        <li><strong>Something you know</strong> — password, PIN</li>
        <li><strong>Something you have</strong> — phone, YubiKey</li>
        <li><strong>Something you are</strong> — fingerprint, Face ID</li>
      </ul>
      <div class="tip-box">💡 <strong>Best 2FA:</strong> Authenticator apps are more secure than SMS codes which can be SIM-swapped.</div>
      <h3>HOW TO ENABLE</h3>
      <ul>
        <li>Go to account Security Settings</li>
        <li>Choose authenticator app over SMS</li>
        <li>Save your backup codes somewhere safe</li>
      </ul>
    `,
    quiz: [
      { q: "What does 2FA add to your login?", options: ["A longer password", "A second verification step beyond your password", "A CAPTCHA", "An email confirmation"], answer: 1, explanation: "2FA requires your password PLUS a second factor — making account theft much harder." },
      { q: "Which 2FA method is most secure?", options: ["SMS text code", "Email verification", "Authenticator app", "Security question"], answer: 2, explanation: "Authenticator apps generate time-based codes locally. SMS can be intercepted via SIM swapping." },
      { q: "What is a SIM swap attack?", options: ["Replacing your battery", "Attacker tricks carrier into transferring your number to their SIM", "Hacking phone hardware", "A type of malware"], answer: 1, explanation: "The attacker calls your carrier pretending to be you, then receives all your SMS codes." },
      { q: "You lose your phone with your 2FA app. What saves you?", options: ["Calling the company", "Your backup recovery codes", "Resetting your password", "Nothing — locked out forever"], answer: 1, explanation: "Backup codes are generated when you set up 2FA. Store them safely for exactly this situation." },
      { q: "Which accounts need 2FA first?", options: ["Gaming accounts", "Email and banking", "Social media only", "None — too inconvenient"], answer: 1, explanation: "Email is the master key to all accounts. Banking holds your money. Protect these first." }
    ]
  },
  {
    id: 4, icon: "🎭", title: "Social Engineering",
    desc: "Recognize manipulation tactics used by hackers",
    content: `
      <h3>WHAT IS SOCIAL ENGINEERING?</h3>
      <p>Social engineering manipulates people into giving up confidential information. It exploits human psychology — not technical vulnerabilities.</p>
      <h3>COMMON TACTICS</h3>
      <ul>
        <li><strong>Pretexting:</strong> Fake scenario — "I'm from IT, need your password"</li>
        <li><strong>Baiting:</strong> Infected USB drives left in parking lots</li>
        <li><strong>Quid Pro Quo:</strong> "Free gift card for your login"</li>
        <li><strong>Tailgating:</strong> Following someone into a secure area</li>
      </ul>
      <div class="tip-box">💡 <strong>Golden Rule:</strong> Legitimate IT staff will NEVER ask for your password. Always verify through official channels.</div>
    `,
    quiz: [
      { q: "IT support calls asking for your password to 'fix your account'. You:", options: ["Give it quickly", "Hang up and call IT on the official number", "Email the password instead", "Give a fake one"], answer: 1, explanation: "Legitimate IT will never need your password. Always verify through official channels." },
      { q: "You find a USB labeled 'Salary Data 2024' in the parking lot. You:", options: ["Plug it in to check", "Hand it to IT security without plugging in", "Take it home", "Give it to a coworker"], answer: 1, explanation: "Classic baiting. USB drives can auto-run malware the moment they're inserted." },
      { q: "What is 'pretexting'?", options: ["Sending spam emails", "Creating a fake scenario to extract information", "Cracking passwords", "Installing spyware"], answer: 1, explanation: "Pretexting involves crafting a believable fake situation to manipulate victims." },
      { q: "A stranger follows you through a key-card door. This is called:", options: ["Phishing", "Tailgating", "Brute forcing", "Spoofing"], answer: 1, explanation: "Tailgating is a physical attack where an unauthorized person follows an authorized one." },
      { q: "Best defense against social engineering:", options: ["Strong antivirus", "Security awareness and healthy skepticism", "Firewall", "Encryption"], answer: 1, explanation: "Social engineering exploits people, not systems. Education and skepticism are the primary defenses." }
    ]
  },
  {
    id: 5, icon: "🦠", title: "Malware Types",
    desc: "Know your viruses, trojans, and spyware",
    content: `
      <h3>WHAT IS MALWARE?</h3>
      <p>Malware is any program designed to damage, disrupt, or gain unauthorized access to your system.</p>
      <h3>TYPES</h3>
      <ul>
        <li><strong>Virus:</strong> Attaches to files and spreads</li>
        <li><strong>Worm:</strong> Self-replicates across networks automatically</li>
        <li><strong>Trojan:</strong> Disguised as legitimate software</li>
        <li><strong>Ransomware:</strong> Encrypts your files, demands payment</li>
        <li><strong>Spyware:</strong> Secretly monitors your activity</li>
        <li><strong>Rootkit:</strong> Hides deep in OS, very hard to detect</li>
      </ul>
      <div class="tip-box">💡 <strong>Protection:</strong> Keep your OS updated. Most malware exploits known vulnerabilities that patches already fixed.</div>
    `,
    quiz: [
      { q: "Which malware disguises itself as legitimate software?", options: ["Worm", "Trojan", "Adware", "Rootkit"], answer: 1, explanation: "Trojans appear as useful programs but contain hidden malicious code." },
      { q: "What makes a worm different from a virus?", options: ["Worms only affect Macs", "Worms self-replicate across networks without user action", "Worms are less dangerous", "Worms need email to spread"], answer: 1, explanation: "Worms spread automatically across networks — no user click required." },
      { q: "Which malware secretly monitors your keystrokes?", options: ["Ransomware", "Adware", "Spyware", "Worm"], answer: 2, explanation: "Spyware silently collects passwords and keystrokes, sending them to the attacker." },
      { q: "Most effective protection against malware:", options: ["Avoid the internet", "Updated OS + reputable antivirus", "Only paid software", "Never open emails"], answer: 1, explanation: "Updates patch known vulnerabilities. Antivirus catches what slips through." },
      { q: "You download 'free' premium software from an unknown site. Main risk:", options: ["Software won't work", "Likely contains a trojan or malware", "Internet slows down", "Warranty voided"], answer: 1, explanation: "Pirated software is a top malware delivery method — attackers bundle trojans into cracked programs." }
    ]
  },
  {
    id: 6, icon: "🌐", title: "Safe Browsing",
    desc: "Navigate the web without falling into traps",
    content: `
      <h3>BROWSER SECURITY BASICS</h3>
      <p>Your browser is your biggest attack surface if misconfigured.</p>
      <h3>SAFE HABITS</h3>
      <ul>
        <li>Always check for <strong>HTTPS</strong> and the padlock</li>
        <li>Keep browser and extensions updated</li>
        <li>Only install extensions from official stores</li>
        <li>Use private/incognito on shared computers</li>
      </ul>
      <div class="tip-box">💡 <strong>Add these extensions:</strong> uBlock Origin, Privacy Badger — block trackers and malicious ads.</div>
      <h3>WARNING SIGNS</h3>
      <ul>
        <li>URL looks like amaz0n.com or g00gle.com</li>
        <li>Browser warns "This site is not secure"</li>
        <li>Excessive pop-ups or redirects</li>
      </ul>
    `,
    quiz: [
      { q: "What does HTTPS indicate?", options: ["Government-owned site", "Encrypted connection between your browser and server", "Faster loading", "You are logged in"], answer: 1, explanation: "HTTPS uses TLS encryption. HTTP sends everything in plain text — avoid it." },
      { q: "Which URL is most likely a scam?", options: ["https://amazon.com", "https://amaz0n-deals.net", "https://aws.amazon.com", "https://amazon.com/deals"], answer: 1, explanation: "amaz0n-deals.net uses '0' instead of 'o' — classic typosquatting to trick users." },
      { q: "What is a drive-by download?", options: ["Downloading from a moving vehicle", "Malware installed just by visiting a malicious site", "A fast download", "A browser extension"], answer: 1, explanation: "Drive-by downloads exploit browser vulnerabilities with zero user interaction required." },
      { q: "A random site asks for camera and location access. You should:", options: ["Always allow", "Only allow if there's a clear legitimate reason", "Never allow anything", "Allow camera, deny location"], answer: 1, explanation: "Grant permissions only when there's a clear need. Random sites don't need your camera." },
      { q: "Best browser extension to block malicious ads:", options: ["Grammarly", "uBlock Origin", "Google Translate", "Honey"], answer: 1, explanation: "uBlock Origin is open-source and highly effective at removing ads, trackers, and malicious scripts." }
    ]
  },
  {
    id: 7, icon: "🔏", title: "Data Privacy",
    desc: "Control who knows what about you online",
    content: `
      <h3>YOUR DIGITAL FOOTPRINT</h3>
      <p>Every site you visit, search you make, and app you use collects data about you.</p>
      <h3>WHAT'S COLLECTED?</h3>
      <ul>
        <li>Browsing history and search queries</li>
        <li>Location data (apps track constantly)</li>
        <li>Purchase history and financial behavior</li>
        <li>Device info, IP address, biometrics</li>
      </ul>
      <div class="tip-box">💡 <strong>Remember:</strong> If a product is free, you are the product. Your data is being sold.</div>
      <h3>PROTECT YOUR PRIVACY</h3>
      <ul>
        <li>Use DuckDuckGo or Brave Search</li>
        <li>Review and deny unnecessary app permissions</li>
        <li>Use a VPN to mask your IP</li>
        <li>Regularly delete unused accounts</li>
      </ul>
    `,
    quiz: [
      { q: "What is a 'digital footprint'?", options: ["Your IP address", "All data traces left by your online activity", "Your browser cache", "Your social media profile"], answer: 1, explanation: "Your digital footprint includes browsing history, purchases, location data, and social activity." },
      { q: "'If it's free, you are the product' means:", options: ["Free apps have viruses", "Free services monetize your data", "You get poor quality", "You must pay eventually"], answer: 1, explanation: "Free services earn revenue by collecting and selling your behavioral data to advertisers." },
      { q: "Which is a more privacy-respecting search engine?", options: ["Google", "Bing", "DuckDuckGo", "Yahoo"], answer: 2, explanation: "DuckDuckGo doesn't track searches or build user profiles. Google tracks everything." },
      { q: "A flashlight app asks for microphone access. You should:", options: ["Allow it", "Deny it — a flashlight has no need for your mic", "Uninstall it", "Allow temporarily"], answer: 1, explanation: "Excessive permissions are a red flag. A flashlight only needs camera/flash access." },
      { q: "Under GDPR, EU citizens have the right to:", options: ["No special rights", "Access, correct, and delete their personal data", "Unlimited free services", "Anonymous internet"], answer: 1, explanation: "GDPR grants rights including data access, correction, deletion, and portability." }
    ]
  },
  {
    id: 8, icon: "💰", title: "Ransomware",
    desc: "Understand and survive the biggest cyber threat",
    content: `
      <h3>WHAT IS RANSOMWARE?</h3>
      <p>Ransomware encrypts all your files and demands payment for the decryption key. It's the most damaging cyber threat today.</p>
      <h3>HOW IT SPREADS</h3>
      <ul>
        <li>Phishing email attachments (most common)</li>
        <li>Unpatched software vulnerabilities</li>
        <li>Infected remote desktop connections</li>
      </ul>
      <div class="tip-box">💡 <strong>Best Defense:</strong> The 3-2-1 backup rule — 3 copies, 2 different media, 1 offsite/cloud.</div>
      <h3>FAMOUS ATTACKS</h3>
      <ul>
        <li><strong>WannaCry (2017):</strong> 200,000+ computers in 150 countries</li>
        <li><strong>Colonial Pipeline (2021):</strong> US fuel supply shut down for 5 days</li>
      </ul>
    `,
    quiz: [
      { q: "What does ransomware do?", options: ["Slows your computer with ads", "Encrypts your files and demands payment", "Steals passwords quietly", "Deletes browser history"], answer: 1, explanation: "Ransomware uses strong encryption to lock your files. Without backups, they may be unrecoverable." },
      { q: "What is the 3-2-1 backup rule?", options: ["Backup every 3 days to 2 drives", "3 copies, 2 different media, 1 offsite", "3 GB, 2 folders, 1 cloud", "3 backups per year"], answer: 1, explanation: "The 3-2-1 rule ensures a clean copy of your data exists even after a ransomware hit." },
      { q: "FBI recommendation when hit by ransomware:", options: ["Pay immediately", "Do NOT pay — funds criminals, doesn't guarantee recovery", "Call your ISP", "Format immediately"], answer: 1, explanation: "Paying funds criminal operations. Many victims pay and still don't get files back. Backups are the real answer." },
      { q: "WannaCry (2017) affected:", options: ["Only home users", "200,000+ computers in 150 countries including hospitals", "Only Windows XP", "Only US companies"], answer: 1, explanation: "WannaCry disrupted the UK NHS causing cancelled surgeries and diverted ambulances." },
      { q: "BEST protection against ransomware:", options: ["Pay when infected", "Regular backups + keep software updated", "Expensive antivirus only", "Disconnect from internet"], answer: 1, explanation: "Backups mean you restore without paying. Updates patch vulnerabilities ransomware exploits." }
    ]
  },
  {
    id: 9, icon: "🛒", title: "Secure Online Shopping",
    desc: "Shop safely and protect your payment details",
    content: `
      <h3>ONLINE SHOPPING RISKS</h3>
      <p>Fraudulent sites, fake deals, and data breaches are real threats when shopping online.</p>
      <h3>BEFORE YOU BUY</h3>
      <ul>
        <li>Check URL starts with <strong>https://</strong></li>
        <li>Search "[store name] + scam" for unknown stores</li>
        <li>Check reviews on Trustpilot</li>
      </ul>
      <div class="tip-box">💡 <strong>Best Practice:</strong> Use a virtual/prepaid card — limits damage if the store is breached.</div>
      <h3>PAYMENT SAFETY</h3>
      <ul>
        <li>Use PayPal or Apple Pay — don't share real card details</li>
        <li>Never save card details on sites you rarely use</li>
        <li>Credit card > debit card for fraud protection</li>
      </ul>
    `,
    quiz: [
      { q: "First thing to check before entering payment info:", options: ["Number of products", "URL starts with https:// and has a padlock", "They have a phone number", "Prices are low"], answer: 1, explanation: "HTTPS ensures your payment info is encrypted. Never enter card details on HTTP sites." },
      { q: "Why is a virtual card safer for online shopping?", options: ["Earns more rewards", "Only the virtual number is at risk, not your real account", "Always free", "Faster to use"], answer: 1, explanation: "Virtual cards are disposable — if a site is breached, only that number is compromised." },
      { q: "Safest payment method for online purchases:", options: ["Debit card directly", "Bank wire transfer", "Credit card or PayPal", "Cash on delivery"], answer: 2, explanation: "Credit cards have stronger fraud protection. PayPal doesn't share your actual card number." },
      { q: "You find an unfamiliar $12 charge on your statement. You:", options: ["Ignore it", "Contact your bank immediately", "Wait for more charges", "Cancel card without calling"], answer: 1, explanation: "Small charges are often tests by fraudsters before larger ones. Report immediately." },
      { q: "An online store offers a designer bag for 95% off. This is most likely:", options: ["A genuine clearance", "A counterfeit or scam site", "A loyalty reward", "A seasonal discount"], answer: 1, explanation: "Extreme discounts are a classic sign of counterfeit or fraudulent stores." }
    ]
  }
];

// ========== PAGE NAVIGATION ==========
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  window.scrollTo(0, 0);
  if (pageId === 'page-map') renderLessonGrid();
  if (pageId === 'page-landing') updateLandingProgress();
}

function updateLandingProgress() {
  const count = Object.keys(state.completed).length;
  document.getElementById('completed-count').textContent = count;
  document.getElementById('mini-fill').style.width = (count / 10 * 100) + '%';
}

// ========== NAME & JOURNEY ==========
function beginJourney() {
  const input = document.getElementById('name-input').value.trim();
  state.userName = input || 'Learner';
  showPage('page-map');
}

// Allow Enter key on name input
document.getElementById('name-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') beginJourney();
});

// ========== XP POP ==========
function showXPPop(correct) {
  const el = document.createElement('div');
  el.className = 'xp-pop';
  el.textContent = correct ? '+10 XP ⚡' : 'Try again! 💪';
  el.style.background = correct ? 'var(--accent)' : 'var(--fail)';
  el.style.color = correct ? '#0a0a14' : '#fff';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1700);
}

// ========== STREAK BANNER ==========
function showStreakBanner(streak) {
  if (streak < 2) return;
  const msgs = { 2:'🔥 2 in a row!', 3:'🔥🔥 3 Streak!', 4:'⚡ 4 Streak!', 5:'🏆 Perfect Run!' };
  const el = document.createElement('div');
  el.className = 'streak-banner';
  el.textContent = msgs[streak] || `🔥 ${streak} Streak!`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

// ========== CONFETTI ==========
function launchConfetti() {
  const canvas = document.createElement('canvas');
  canvas.id = 'confetti-canvas';
  document.body.appendChild(canvas);
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const pieces = Array.from({length: 120}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    r: Math.random() * 8 + 4,
    d: Math.random() * 80 + 20,
    color: ['#00f5d4','#7b61ff','#ffd166','#ff6b6b','#ffffff'][Math.floor(Math.random()*5)],
    tilt: Math.random() * 10 - 10,
    tiltAngle: 0,
    tiltAngleIncrement: Math.random() * 0.07 + 0.05,
  }));
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.tiltAngle += p.tiltAngleIncrement;
      p.y += (Math.cos(frame / 50 + p.d) + 2);
      p.x += Math.sin(frame / 50);
      p.tilt = Math.sin(p.tiltAngle) * 15;
      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 4, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4);
      ctx.stroke();
    });
    frame++;
    if (frame < 180) requestAnimationFrame(draw);
    else canvas.remove();
  }
  draw();
}

// ========== LESSON MAP ==========
function renderLessonGrid() {
  const grid = document.getElementById('lesson-grid');
  document.getElementById('map-score-val').textContent = state.totalScore;

  // Personalized greeting
  const greeting = document.getElementById('map-greeting');
  greeting.textContent = state.userName && state.userName !== 'Learner'
    ? `Welcome, ${state.userName}! 👋`
    : 'Choose Your Lesson';

  grid.innerHTML = lessons.map((l, i) => {
    const isCompleted = !!state.completed[i];
    const isUnlocked = i === 0 || !!state.completed[i - 1];
    const isLocked = !isUnlocked;
    return `
      <div class="lesson-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}"
        onclick="${isLocked ? `showLockedMsg(${i})` : `openLesson(${i})`}">
        ${isLocked ? '<span class="lock-icon">🔒</span>' : ''}
        <div class="card-icon">${l.icon}</div>
        <div class="card-num">LESSON ${String(i+1).padStart(2,'0')}</div>
        <div class="card-title">${l.title}</div>
        <div class="card-desc">${l.desc}</div>
        <div class="card-score">${isCompleted
          ? `✅ Score: ${state.scores[i]}/5`
          : isLocked ? '🔒 Complete previous first'
          : '▶ Not started'}</div>
      </div>
    `;
  }).join('');
}

function showLockedMsg(i) {
  const el = document.createElement('div');
  el.className = 'streak-banner';
  el.style.background = 'var(--card2)';
  el.style.border = '1px solid var(--border)';
  el.style.color = 'var(--text)';
  el.textContent = `🔒 Complete Lesson ${i} first!`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

// ========== OPEN LESSON ==========
function openLesson(index) {
  state.currentLesson = index;
  const lesson = lessons[index];
  document.getElementById('lesson-indicator').textContent = `Lesson ${index+1}/10`;
  document.getElementById('lesson-icon').textContent = lesson.icon;
  document.getElementById('lesson-num').textContent = `LESSON ${String(index+1).padStart(2,'0')}`;
  document.getElementById('lesson-title').textContent = lesson.title;
  document.getElementById('lesson-body').innerHTML = lesson.content;
  showPage('page-lesson');
}

// ========== START QUIZ ==========
function startQuiz() {
  state.currentQuestion = 0;
  state.quizScore = 0;
  state.streak = 0;
  state.answers = [];
  renderQuestion();
  showPage('page-quiz');
}

function retryQuiz() { startQuiz(); }

// ========== RENDER QUESTION ==========
function renderQuestion() {
  const lesson = lessons[state.currentLesson];
  const q = lesson.quiz[state.currentQuestion];
  const total = lesson.quiz.length;

  document.getElementById('q-counter').textContent = `Q ${state.currentQuestion + 1} / ${total}`;
  const fill = document.getElementById('quiz-progress-fill');
  fill.style.width = ((state.currentQuestion / total) * 100) + '%';
  fill.classList.remove('done');

  document.getElementById('question-text').textContent = q.q;
  document.getElementById('feedback-box').style.display = 'none';
  document.getElementById('feedback-box').className = 'feedback-box';
  document.getElementById('btn-next').style.display = 'none';

  // Phishing preview for lesson 2 Q1
  const phishingPreview = document.getElementById('phishing-preview');
  if (state.currentLesson === 1 && state.currentQuestion === 0) {
    phishingPreview.style.display = 'block';
    phishingPreview.innerHTML = `
      <div class="email-header">
        <div class="email-from">From: <span class="red-flag">support@paypa1.com</span></div>
        <div class="email-subject">Subject: <span class="red-flag">⚠️ URGENT: Your Account is LOCKED</span></div>
      </div>
      <div class="email-body">
        Dear <span class="red-flag">Valued Customer</span>,<br/><br/>
        Your PayPal account has been <strong>SUSPENDED</strong>. Verify your information
        <span class="red-flag">within 24 hours</span> or it will be permanently deleted.<br/><br/>
        Click here: <span class="red-flag">http://paypa1-secure-login.xyz/verify</span><br/><br/>
        — PayPal Security Team
      </div>`;
  } else {
    phishingPreview.style.display = 'none';
  }

  const letters = ['A','B','C','D'];
  document.getElementById('options-grid').innerHTML = q.options.map((opt, i) => `
    <button class="option-btn" onclick="selectAnswer(${i})">
      <span class="opt-letter">${letters[i]}</span>${opt}
    </button>
  `).join('');
}

// ========== SELECT ANSWER ==========
function selectAnswer(index) {
  const lesson = lessons[state.currentLesson];
  const q = lesson.quiz[state.currentQuestion];
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach(b => b.disabled = true);

  const isCorrect = index === q.answer;
  if (isCorrect) { state.quizScore++; state.streak++; }
  else           { state.streak = 0; }

  state.answers.push({ selected: index, correct: q.answer, isCorrect });
  buttons[q.answer].classList.add('correct');
  if (!isCorrect) buttons[index].classList.add('wrong');

  showXPPop(isCorrect);
  if (isCorrect) showStreakBanner(state.streak);

  const fb = document.getElementById('feedback-box');
  fb.style.display = 'flex';
  fb.className = 'feedback-box ' + (isCorrect ? 'success' : 'fail');
  document.getElementById('feedback-icon').textContent = isCorrect ? '✅' : '❌';
  document.getElementById('feedback-title').textContent = isCorrect ? 'Correct!' : 'Not quite!';
  document.getElementById('feedback-text').textContent = q.explanation;
  document.getElementById('btn-next').style.display = 'block';
}

// ========== NEXT QUESTION ==========
function nextQuestion() {
  state.currentQuestion++;
  const total = lessons[state.currentLesson].quiz.length;
  if (state.currentQuestion < total) {
    renderQuestion();
  } else {
    const fill = document.getElementById('quiz-progress-fill');
    fill.style.width = '100%';
    fill.classList.add('done');
    setTimeout(showResult, 400);
  }
}

// ========== SHOW RESULT ==========
function showResult() {
  const score = state.quizScore;
  const total = lessons[state.currentLesson].quiz.length;
  const pct = score / total;

  state.scores[state.currentLesson] = score;
  state.completed[state.currentLesson] = true;
  state.totalScore = Object.values(state.scores).reduce((a,b) => a+b, 0);

  let trophy, title, message, ringClass;
  if (pct === 1)       { trophy='🏆'; title='Perfect Score!';  message=`Flawless${state.userName ? ', ' + state.userName : ''}! You nailed every question.`; ringClass='great'; }
  else if (pct >= 0.8) { trophy='🥇'; title='Excellent!';      message=`Great job${state.userName ? ', ' + state.userName : ''}! Almost perfect.`; ringClass='great'; }
  else if (pct >= 0.6) { trophy='🥈'; title='Good Work!';      message='Solid effort. Review what you missed.'; ringClass='ok'; }
  else                 { trophy='📚'; title='Keep Studying!';   message="Re-read the lesson and try again — you've got this!"; ringClass='low'; }

  document.getElementById('result-trophy').textContent = trophy;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-score-num').textContent = score;
  document.getElementById('result-score-num').className = ringClass === 'great' ? 'score-great' : ringClass === 'ok' ? 'score-ok' : 'score-low';
  document.getElementById('result-message').textContent = message;
  document.getElementById('result-lesson-tag').textContent = `LESSON ${String(state.currentLesson+1).padStart(2,'0')} COMPLETE`;

  const circumference = 314;
  const ring = document.getElementById('score-ring');
  ring.className = ringClass;
  ring.style.strokeDashoffset = circumference;
  setTimeout(() => { ring.style.strokeDashoffset = circumference - (pct * circumference); }, 100);

  if (pct === 1) launchConfetti();
  showPage('page-result');

  if (Object.keys(state.completed).length === 10) {
    setTimeout(showCompletionPage, 2200);
  }
}

// ========== NEXT LESSON ==========
function nextLesson() {
  const next = state.currentLesson + 1;
  if (next < lessons.length) openLesson(next);
  else showCompletionPage();
}

// ========== COMPLETION PAGE ==========
function showCompletionPage() {
  const total = state.totalScore;
  const pct = total / 50;
  const badge = pct >= 0.9 ? '🥇 Gold Detective' : pct >= 0.7 ? '🥈 Silver Detective' : '🥉 Bronze Detective';

  document.getElementById('final-total').textContent = total;
  document.getElementById('final-accuracy').textContent = Math.round(pct * 100) + '%';
  document.getElementById('final-badge').textContent = badge;
  document.getElementById('complete-heading').innerHTML = state.userName
    ? `${state.userName} is a<br/><span class="accent">Cyber Detective!</span>`
    : `You're a<br/><span class="accent">Cyber Detective!</span>`;

  showPage('page-complete');
  launchConfetti();
}

// ========== RESET ==========
function resetAll() {
  state.currentLesson = 0;
  state.currentQuestion = 0;
  state.quizScore = 0;
  state.totalScore = 0;
  state.scores = {};
  state.completed = {};
  state.answers = [];
  state.streak = 0;
  state.userName = '';
  document.getElementById('name-input').value = '';
  showPage('page-landing');
  updateLandingProgress();
}

// ========== INIT ==========
updateLandingProgress();