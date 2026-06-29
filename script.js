const transliterationText = `Abun dbashmayo
Nethqadash shmox
Tithe malkutox
Nehwe sebyonox
Aykano dbashmayo of bar\`o
Hab lan lahmo dsunqonan yawmono
Wasbuq lan hawbayn wahtohayn
Aykano dof hnan sbaqan lhayobayn
Wlo th\`lan lnesyuno
Elo faso lan men bisho
Metul ddiloxiy malkutho
Haylo wteshbuhto l\`olam \`olmin.
Amin.`;

const englishText = `Our Father in heaven,
hallowed be your name,
your kingdom come,
your will be done,
on earth as it is in heaven.
Give us today our daily bread.
And forgive us our debts,
as we also have forgiven our debtors.
And lead us not into temptation,
but deliver us from the evil one.
For yours is the kingdom
and the power and the glory forever.
Amen.`;

let isTranslation = false;
let map = null;

document.addEventListener("DOMContentLoaded", () => {
    const lyricsDisplay = document.getElementById("lyrics-display");
    const toggleBtn = document.getElementById("translation-toggle");
    const panelTitle = document.getElementById("panel-title");

    if (lyricsDisplay) {
        lyricsDisplay.textContent = transliterationText;
    }

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            if (!isTranslation) {
                lyricsDisplay.textContent = englishText;
                toggleBtn.textContent = "Switch to Transliteration";
                panelTitle.textContent = "English Translation";
                isTranslation = true;
            } else {
                lyricsDisplay.textContent = transliterationText;
                toggleBtn.textContent = "Switch to English Translation";
                panelTitle.textContent = "Latin Transliteration";
                isTranslation = false;
            }
        });
    }
});

window.openTab = function(evt, tabId) {
    const tabcontents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabcontents.length; i++) {
        tabcontents[i].classList.remove("active");
    }

    const tablinks = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    const currentTab = document.getElementById(tabId);
    if (currentTab) {
        currentTab.classList.add("active");
    }
    evt.currentTarget.classList.add("active");

    if (tabId === 'map-tab') {
        setTimeout(() => {
            initLeafletMap();
        }, 150);
    }
};

function initLeafletMap() {
    if (map !== null) {
        map.invalidateSize();
        return;
    }

    if (typeof L === 'undefined') {
        console.error("Leaflet library is not loaded yet.");
        return;
    }

    // Harita yine Mardin merkezli ve renkli bir dünya sunumuyla başlar
    map = L.map('map').setView([37.3121, 41.3524], 6);

    // Canlı, renkli, sınırları net ve göz yormayan estetik stil
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    const locations = [
        { coords: [37.3121, 41.3524], title: "Tur Abdin (Mardin/Midyat)", desc: "Historical heartland of the Syriac/Turoyo language. Around 20,000 speakers in local communities." },
        { coords: [41.0082, 28.9784], title: "Istanbul, Turkey", desc: "Significant urban community with around 5,000 active speakers." },
        { coords: [35.1264, 38.9158], title: "Syria (Hasakah & Qamishli)", desc: "Historically vibrant Syriac-speaking communities along the Khabur River." },
        { coords: [36.1628, 43.1593], title: "Iraq (Nineveh Plains & Erbil)", desc: "Ancestral lands of the Syriac heritage, notably in towns like Qaraqosh and Ankawa." },
        { coords: [33.8547, 35.8623], title: "Lebanon (Beirut)", desc: "Prominent community and cultural hub for Syriac and Maronite Christian traditions." },
        { coords: [31.0461, 34.8516], title: "Israel (Jerusalem)", desc: "Historic St. Mark's Monastery serving as a centuries-old center for Syriac spirituality." },
        { coords: [52.1205, 7.6257], title: "Germany (Gronau & Gütersloh)", desc: "One of the densest Syriac diaspora populations in Europe, with vibrant church communities." },
        { coords: [48.7758, 9.1829], title: "Germany (Baden-Württemberg)", desc: "Home to significant Syriac Orthodox communities and parishes in southwestern Germany." },
        { coords: [52.3676, 4.9041], title: "Netherlands", desc: "Vibrant diaspora community, particularly centered around the Twente region and Amsterdam, preserving Syriac heritage." },
        { coords: [59.1955, 17.6253], title: "Sweden (Södertälje)", desc: "Often dubbed the 'Syriac capital of Europe' with football clubs, media centers, and deep cultural roots." },
        { coords: [48.8566, 2.3522], title: "France (Paris & Sarcelles)", desc: "Active community keeping the liturgical and spoken Syriac traditions alive." },
        { coords: [50.8503, 4.3517], title: "Belgium (Brussels & Liège)", desc: "Established diaspora community integrated well while maintaining their linguistic heritage." },
        { coords: [47.3769, 8.5417], title: "Switzerland (Lugano & Zurich)", desc: "Dedicated community networks and cultural associations supporting Syriac language protection." },
        { coords: [40.7128, -74.0060], title: "New Jersey, USA", desc: "A historic center for Syriac immigrants in North America, anchored by the St. Mark's Cathedral." },
        { coords: [-33.8688, 151.2093], title: "Sydney, Australia", desc: "Thriving diaspora community in the southern hemisphere, sustaining active schools and parishes." }
    ];

    locations.forEach(loc => {
        const marker = L.marker(loc.coords).addTo(map);
        marker.bindPopup(`
            <div style="font-family: 'Segoe UI', sans-serif; color: #261917;">
                <strong style="color: #4a2e2b; font-size: 1.1rem;">${loc.title}</strong><br>
                <p style="margin-top: 5px; font-size: 0.95rem; line-height: 1.4;">${loc.desc}</p>
            </div>
        `);
    });

    map.invalidateSize();
}