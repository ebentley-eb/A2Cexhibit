const generateBtn = document.getElementById('generateBtn');
const resetBtn = document.getElementById('resetBtn');
const downloadBtn = document.getElementById('downloadBtn');
const formSection = document.getElementById('formSection');
const displaySection = document.getElementById('displaySection');

// Two lists of 3 quotes: one for Heads, one for Tails
const quoteLists = {
    heads: [
        {
            text: "Dancing on the edge is the only place to be.",
            author: "Trisha Brown"
        },
        {
            text: "Everything existing in the universe is the fruit of chance and necessity.",
            author: "Democritus"
        },
        {
            text: "Chance, as I use it, is not something that I must control, nor that must control me.",
            author: "John Cage"
        }
    ],
    tails: [
        {
            text: "In the space between chaos and shape there was another chance.",
            author: "Jeanette Winterson"
        },
        {
            text: "Chance rules our lives, and the future is all unknown.",
            author: "Sophocles"
        },
        {
            text: "You cannot create results. You can only create conditions in which something might happen.",
            author: "Anne Bogart"
        }
    ]
};

const suits = ['Spades', 'Hearts', 'Diamonds', 'Clubs'];

function getSuitFromLetter(letter, sequence) {
    const ch = (letter || sequence.trim().charAt(0) || '').toUpperCase();
    if (ch >= 'A' && ch <= 'Z') {
        return suits[(ch.charCodeAt(0) - 65) % suits.length];
    }
    return 'Spades';
}

function getQuoteIndexFromSequence(sequence, listLength) {
    const cleaned = sequence.trim();
    if (!cleaned) return 0;
    let total = 0;
    for (let i = 0; i < cleaned.length; i++) {
        total += cleaned.charCodeAt(i);
    }
    return total % listLength;
}

generateBtn.addEventListener('click', () => {
    // 1. Capture the 4 inputs
    const letter = document.getElementById('letterInput').value.toUpperCase();
    const coin = document.getElementById('coinInput').value; // 'heads' or 'tails' -> quote list
    const numberVal = parseInt(document.getElementById('numberInput').value, 10); // -> card rank
    const sequence = document.getElementById('sequenceInput').value; // -> quote index within list

    // 2. Map Number to Rank prefix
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

    // 3. Derive Suit from Letter (with fallback if empty)
    const resolvedSuit = getSuitFromLetter(letter, sequence);

    // Root-level filename: single Joker file is JokerDiamondsHeads.jpg, standard cards use RankSuitHeads.jpg
    const imageFileName = rankPrefix === 'Joker'
        ? 'JokerDiamondsHeads.jpg'
        : `${rankPrefix}${resolvedSuit}Heads.jpg`;

    // 4. Heads / Tails picks the list of 3; Letter Sequence picks which quote from that list
    const coinSide = coin === 'tails' ? 'tails' : 'heads';
    const activeList = quoteLists[coinSide];
    const quoteIndex = getQuoteIndexFromSequence(sequence, activeList.length);
    const selectedQuote = activeList[quoteIndex] || { text: "According to Chance", author: "" };

    // 5. Apply Heads / Tails mode class to the display stage
    displaySection.classList.remove('mode-heads', 'mode-tails');
    displaySection.classList.add(`mode-${coinSide}`);

    // 6. Update card face using root-level *Heads.jpg image
    const cardFace = document.getElementById('cardFace');
    cardFace.innerHTML = `
        <div class="card-rank">${rankPrefix.toUpperCase()}</div>
        <div class="card-center-art">
            <img
                src="${imageFileName}"
                alt="${rankPrefix === 'Joker' ? 'Joker' : `${rankPrefix} of ${resolvedSuit}`}"
                data-fallback-tried="0"
                onerror="
                    if (this.dataset.fallbackTried === '0') {
                        this.dataset.fallbackTried = '1';
                        this.src = 'AceSpadesHeads.jpg';
                    } else {
                        this.style.display = 'none';
                        document.getElementById('fallback-letter').style.display = 'block';
                    }
                "
                style="width:100%; height:100%; object-fit:contain;"
            >
            <span id="fallback-letter" style="display:none;">${letter || '★'}</span>
        </div>
        <div class="custom-letter-overlay" style="position: absolute; bottom: 10px; right: 10px; font-size: 0.9rem; font-weight: bold;">${letter}</div>
    `;

    // 7. Update Quote footer with author attribution and sequence tag
    const displayQuote = document.getElementById('displayQuote');
    const attribution = selectedQuote.author ? ` — ${selectedQuote.author}` : '';
    const seqTag = sequence ? ` [${sequence}]` : '';
    displayQuote.textContent = `"${selectedQuote.text}"${attribution}${seqTag}`;

    // 8. Show display view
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