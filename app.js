const generateBtn = document.getElementById('generateBtn');
const resetBtn = document.getElementById('resetBtn');
const downloadBtn = document.getElementById('downloadBtn');
const formSection = document.getElementById('formSection');
const displaySection = document.getElementById('displaySection');

// Split the 6 quotes into 3 pairs (1 & 4, 2 & 5, 3 & 6) across Heads / Tails
const quotePairs = {
    1: {
        heads: {
            text: "Dancing on the edge is the only place to be.",
            author: "Trisha Brown"
        },
        tails: {
            text: "In the space between chaos and shape there was another chance.",
            author: "Jeanette Winterson"
        }
    },
    2: {
        heads: {
            text: "Everything existing in the universe is the fruit of chance and necessity.",
            author: "Democritus"
        },
        tails: {
            text: "Chance rules our lives, and the future is all unknown.",
            author: "Sophocles"
        }
    },
    3: {
        heads: {
            text: "Chance, as I use it, is not something that I must control, nor that must control me.",
            author: "John Cage"
        },
        tails: {
            text: "You cannot create results. You can only create conditions in which something might happen.",
            author: "Anne Bogart"
        }
    }
};

generateBtn.addEventListener('click', () => {
    // 1. Capture inputs
    const letter = document.getElementById('letterInput').value.toUpperCase();
    const coin = document.getElementById('coinInput').value; // 'heads' or 'tails'
    const numberVal = parseInt(document.getElementById('numberInput').value, 10);
    const sequence = document.getElementById('sequenceInput').value;

    // Optional suit dropdown if present; defaults to 'Spades'
    const suitSelect = document.getElementById('suitInput');
    const rawSuit = suitSelect ? suitSelect.value.toLowerCase() : 'spades';
    const suitMap = {
        spades: 'Spades',
        hearts: 'Hearts',
        diamonds: 'Diamonds',
        clubs: 'Clubs'
    };
    const resolvedSuit = suitMap[rawSuit] || 'Spades';

    // 2. Map Number to Rank prefix (1 = Ace, 2-10 = 2-10, 11-13 = Jack/Queen/King, 14 = Joker)
    const rankPrefixes = {
        1: 'Ace',
        2: '2',
        3: '3',
        4: '4',
        5: '5',
        6: '6',
        7: '7',
        8: '8',
        9: '9',
        10: '10',
        11: 'Jack',
        12: 'Queen',
        13: 'King',
        14: 'Joker'
    };
    const rankPrefix = rankPrefixes[numberVal] || 'Ace';

    // Build filename at repo root: e.g. 7SpadesHeads.jpg or KingSpadesHeads.jpg
    const imageFileName = rankPrefix === 'Joker'
        ? 'JokerHeads.jpg'
        : `${rankPrefix}${resolvedSuit}Heads.jpg`;

    // 3. Resolve quote slot (1/4 -> 1, 2/5 -> 2, 3/6 -> 3) and coin side ('heads' or 'tails')
    const coinSide = coin === 'tails' ? 'tails' : 'heads';
    const slotKey = numberVal >= 1 && numberVal <= 6 ? ((numberVal - 1) % 3) + 1 : null;
    const selectedQuote = slotKey
        ? quotePairs[slotKey][coinSide]
        : { text: "According to Chance", author: "" };

    // 4. Apply Heads / Tails mode class to the display stage
    displaySection.classList.remove('mode-heads', 'mode-tails');
    displaySection.classList.add(`mode-${coinSide}`);

    // 5. Update display using root-level NumberSuitHeads.jpg images
    const cardFace = document.getElementById('cardFace');
    cardFace.innerHTML = `
        <div class="card-rank">${rankPrefix.toUpperCase()}</div>
        <div class="card-center-art">
            <img src="${imageFileName}" alt="${rankPrefix} of ${resolvedSuit}" onerror="this.style.display='none'; document.getElementById('fallback-letter').style.display='block';" style="width:100%; height:100%; object-fit:contain;">
            <span id="fallback-letter" style="display:none;">${letter || '★'}</span>
        </div>
        <div class="custom-letter-overlay" style="position: absolute; bottom: 10px; right: 10px; font-size: 0.9rem; font-weight: bold;">${letter}</div>
    `;

    // 6. Update Quote footer with author attribution and optional sequence tag
    const displayQuote = document.getElementById('displayQuote');
    const attribution = selectedQuote.author ? ` — ${selectedQuote.author}` : '';
    const seqTag = sequence ? ` [${sequence}]` : '';
    displayQuote.textContent = `"${selectedQuote.text}"${attribution}${seqTag}`;

    // 7. Show display view
    formSection.classList.add('hidden');
    displaySection.classList.remove('hidden');
});

// Download image file using html2canvas
downloadBtn.addEventListener('click', () => {
    const captureArea = document.getElementById('captureArea');
    html2canvas(captureArea, { scale: 2, backgroundColor: '#EADDC3' }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'according-to-chance.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
});

// Reset back to form
resetBtn.addEventListener('click', () => {
    displaySection.classList.add('hidden');
    formSection.classList.remove('hidden');
});