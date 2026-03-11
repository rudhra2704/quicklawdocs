document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    if(toggle) {
        toggle.addEventListener('click', () => {
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            if(nav.style.display === 'flex') {
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.width = '100%';
                nav.style.background = '#fff';
                nav.style.padding = '20px';
            }
        });
    }

    // Chatbot
    const chatBtn = document.querySelector('.chatbot-toggler');
    const chatWin = document.querySelector('.chatbot-window');
    const chatInput = document.querySelector('.chat-input input');
    const chatBody = document.querySelector('.chat-body');
    const sendBtn = document.querySelector('.chat-input button');

    if(chatBtn) {
        chatBtn.addEventListener('click', () => chatWin.classList.toggle('show'));
        const sendMsg = () => {
            const txt = chatInput.value.trim();
            if(!txt) return;
            chatBody.innerHTML += `<div class="msg user">${txt}</div>`;
            chatInput.value = '';
            setTimeout(() => {
                let reply = "How can I help?";
                if(txt.toLowerCase().includes('hello')) reply = "Hello! Ready to draft?";
                if(txt.toLowerCase().includes('price')) reply = "Free for students.";
                chatBody.innerHTML += `<div class="msg bot">${reply}</div>`;
            }, 500);
        };
        sendBtn.addEventListener('click', sendMsg);
        chatInput.addEventListener('keypress', e => { if(e.key === 'Enter') sendMsg(); });
    }

    // Load Preview
    if(window.location.pathname.includes('preview.html')) loadPreview();
});

function generatePreview() {
    const p1 = document.getElementById('party1Name').value;
    const p2 = document.getElementById('party2Name').value;
    const type = document.getElementById('agreementType').value;
    const date = document.getElementById('effectiveDate').value;

    if(!p1 || !p2 || !type || !date) {
        alert("Please fill all required fields marked with *.");
        return;
    }

    const data = {
        party1Name: p1,
        party1Address: document.getElementById('party1Address').value,
        party2Name: p2,
        party2Address: document.getElementById('party2Address').value,
        agreementType: type,
        effectiveDate: date,
        duration: document.getElementById('duration').value,
        jurisdiction: document.getElementById('jurisdiction').value,
        noticePeriod: document.getElementById('noticePeriod').value,
        disputeResolution: document.getElementById('disputeResolution').value,
        lateFee: document.getElementById('lateFee').value,
        purpose: document.getElementById('purpose').value
    };

    localStorage.setItem('quickLawData', JSON.stringify(data));
    window.location.href = 'preview.html';
}

function loadPreview() {
    const raw = localStorage.getItem('quickLawData');
    if(!raw) return;
    const data = JSON.parse(raw);

    const set = (id, val) => {
        const el = document.getElementById(id);
        if(el) el.innerText = val || '__________________';
    };

    // Header Info
    document.getElementById('genDate').innerText = new Date().toLocaleDateString();
    document.getElementById('refNum').innerText = Math.floor(Math.random() * 9000) + 1000;
    
    // Map Data
    set('previewTitle', data.agreementType);
    set('previewTitleDisplay', data.agreementType);
    set('previewDate', data.effectiveDate);
    
    set('previewParty1', data.party1Name);
    set('previewAddr1', data.party1Address);
    set('previewParty2', data.party2Name);
    set('previewAddr2', data.party2Address);
    
    set('previewDuration', data.duration);
    set('previewJurisdiction', data.jurisdiction);
    set('previewNotice', data.noticePeriod);
    set('previewDispute', data.disputeResolution);
    set('previewLateFee', data.lateFee);
    set('previewPurpose', data.purpose);
    
    set('sig1', data.party1Name);
    set('sig2', data.party2Name);
}

function downloadDoc() { window.print(); }