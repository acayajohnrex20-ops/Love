JIAN'S BIRTHDAY DESKTOP — FROM JOHNREX
=====================================

An original retro-computer birthday surprise inspired by the pastel digital
gift idea. It is a local static website, not the paid Canva template.

OPEN THE WEBSITE (NO LIVE SERVER NEEDED)
----------------------------------------
1. Extract the ZIP file completely.
2. Open the Jian_Birthday_Desktop folder.
3. Double-click index.html to open it in Chrome or Edge.
4. Click Open my surprise four times. The window grows with each click,
   then bursts and confetti falls. Open each folder or click Next.
   In reduced-motion mode the surprise opens without the growth animation.

The entire folder must stay together. No npm, Live Server or internet
connection is required for the main interactions.

CHANGE YOUR PERSONAL MESSAGE
----------------------------
In VS Code open js/config.js.
Replace the recipient and sender names if needed.
Edit the message between the backticks:
   message: `Happy birthday, my love!
   Type your own message here.`,
The love-letter folder will reveal this message with a typing animation.
Click Show all text to skip the animation.

REPLACE YOUR PHOTOS
-------------------
The images folder has placeholder pictures. Copy your own actual JPG photos
into the folder and replace the existing files with the SAME names:
  images/memory1.jpg   First photo
  images/memory2.jpg   Second photo
  images/memory3.jpg   Third photo
Keep placeholder.jpg as a fallback.
For other filenames or types, change the relevant src line in js/config.js.
Example:
  { src: "images/jian.png", caption: "Our favorite day together." },
To add more photos, add another object inside the photos array in config.js.

OPTIONAL VINYL PLAYER
---------------------
The website includes a record player that plays a song you supply, not a
copyrighted track taken from the reference video. To add your own authorized
audio, put the file in audio/ and set the path in js/config.js:
  song: { title: "Our song", src: "audio/our-song.mp3" },
Or use Choose song inside Our song to select a local audio file. The record
spins when audio plays. It does not autoplay. No music file is bundled.

LEAVE A MESSAGE
----------------
Open the Leave a note folder. Jian can type her own message and use Copy my
message, Share, or Save note to send it to you. The form does not submit to a
database or automatically deliver anything. Copying depends on browser support
and can fall back to manual copy or saving the text file.

SHARE THE WEBSITE
------------------
To send offline, zip the personalized folder and send it to Jian, who must
extract it before opening index.html.
To send a normal link that she can open on her phone, publish the whole
folder to a static hosting provider, then send the hosted URL.
A local file:/// or localhost link on your device will not work remotely.
This ZIP does not publish a site or create an online message database.
Consider the privacy of your photos, letter and audio before public hosting.

FILES
-----
index.html      All windows, intro, folders and sections
css/style.css   Retro visual design, layout and animations
js/config.js    Recipient, sender, birthday letter, pictures and optional song
js/script.js    Window navigation, cake, typing, gallery, player and reply form
images/         Replaceable JPG photo slots
audio/          Optional music file you provide
README.txt      Instructions
