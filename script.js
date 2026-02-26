const facts = [
  "Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.",
  "There are more stars in the observable universe than grains of sand on all of Earth's beaches.",
  "A day on Venus (243 Earth days) is longer than a year on Venus (225 Earth days).",
  "The footprints left by Apollo astronauts on the Moon will last for millions of years — the Moon has no wind or rain.",
  "Neutron stars are so dense that a teaspoon of their material would weigh about a billion tons.",
  "The Great Red Spot on Jupiter is a storm that has been raging for over 350 years.",
  "Sound cannot travel in space because there is no medium for the sound waves to propagate through.",
  "One million Earths could fit inside the Sun.",
  "Saturn's density is so low that it would float on water.",
  "The Milky Way galaxy is estimated to contain 100–400 billion stars.",
  "Mars has the largest volcano in the solar system — Olympus Mons, about three times the height of Mount Everest.",
  "The International Space Station travels at approximately 28,000 km/h (17,500 mph).",
  "Pluto is smaller than Earth's Moon.",
  "The Andromeda Galaxy is on a collision course with the Milky Way — but it won't happen for about 4.5 billion years.",
  "Space is completely silent — there is no air to carry sound vibrations."
];

const planetDetails = {
  Mercury: "Mercury completes an orbit around the Sun in just 88 Earth days. Despite being the closest planet to the Sun, it is not the hottest — that distinction belongs to Venus. Temperatures on Mercury can swing from -180°C at night to 430°C during the day.",
  Venus:   "Venus is the brightest natural object in the night sky after the Moon. Its thick atmosphere creates a runaway greenhouse effect, making it the hottest planet at around 465°C. A day on Venus lasts longer than its year.",
  Earth:   "Earth is the only planet known to support life. It has one large natural satellite — the Moon — which stabilises Earth's axial tilt and drives tidal activity. About 71% of Earth's surface is covered by water.",
  Mars:    "Mars has seasons similar to Earth's because of its axial tilt. It hosts Olympus Mons, the tallest volcano in the solar system (25 km high), and Valles Marineris, a canyon system that stretches 4,000 km. NASA's Perseverance rover is currently exploring its surface.",
  Jupiter: "Jupiter is more than twice as massive as all other planets in the solar system combined. It has 95 known moons, including Europa — which may harbour a subsurface ocean — and Io, the most volcanically active body in the solar system.",
  Saturn:  "Saturn's ring system extends up to 282,000 km from the planet but is remarkably thin — only about 10–100 metres thick. Saturn has 146 known moons; Titan, the largest, has rivers and lakes of liquid methane.",
  Uranus:  "Uranus rotates on its side with an axial tilt of 97.77°, likely the result of a massive collision long ago. It has 13 known rings and 28 moons. Uranus emits very little internal heat compared to the other giant planets.",
  Neptune: "Neptune was the first planet predicted by mathematics before it was directly observed in 1846. It has the strongest winds in the solar system, with gusts exceeding 2,100 km/h. Its largest moon, Triton, orbits in the opposite direction to Neptune's rotation."
};

/* ===== Random Fact ===== */
const factText = document.getElementById('fact-text');
const factBtn  = document.getElementById('fact-btn');
let lastFactIndex = -1;

factBtn.addEventListener('click', () => {
  let index;
  do {
    index = Math.floor(Math.random() * facts.length);
  } while (index === lastFactIndex);
  lastFactIndex = index;

  factText.style.opacity = '0';
  setTimeout(() => {
    factText.textContent = facts[index];
    factText.style.opacity = '1';
  }, 250);
});

/* ===== Planet Modal ===== */
const modal      = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody  = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.planet-card').forEach(card => {
  card.addEventListener('click', () => {
    const planet = card.dataset.planet;
    modalTitle.textContent = planet;
    modalBody.textContent  = planetDetails[planet] || '';
    modal.classList.remove('hidden');
  });
});

modalClose.addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', e => {
  if (e.target === modal) modal.classList.add('hidden');
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') modal.classList.add('hidden');
});
