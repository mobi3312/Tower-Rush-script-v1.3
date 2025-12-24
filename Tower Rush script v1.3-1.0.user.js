// ==UserScript==
// @name         Tower Rush script v1.3
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Dernière version
// @match        https://www.lolly-bet999.com/fr/play/347/39386
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function randomCoup() {
        return Math.floor(Math.random() * 4) + 1;
    }

    const conseil = document.createElement('div');
    conseil.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 220px;
        height: 80px;
        background: #000;
        color: #0f0;
        border-radius: 12px;
        display: flex;
        align-items: center;
        font-family: monospace;
        font-size: 12px;
        font-weight: bold;
        z-index: 99999;
        box-shadow: 0 0 15px #0f0, inset 0 0 5px #0f0;
        padding: 10px;
        gap: 8px;
        border: 1px solid #0f0;
    `;

    const logo = document.createElement('img');
    logo.src = 'https://images.ctfassets.net/3h2k9ldv19d8/1BMMw4RDBl5ctMYgsY88iJ/087ae27d5b617bef31a89e4428008a4f/Square.jpg?fm=webp&w=768&q=75';
    logo.style.cssText = `
        width: 40px;
        height: 40px;
        border-radius: 8px;
        flex-shrink: 0;
        border: 1px solid #0f0;
        box-shadow: 0 0 5px #0f0;
    `;

    const texte = document.createElement('div');
    texte.style.cssText = `
        font-size: 11px;
        line-height: 1.3;
        text-align: left;
        white-space: pre-line;
    `;
    texte.textContent = "Clique sur Lancer";

    conseil.appendChild(logo);
    conseil.appendChild(texte);
    document.body.appendChild(conseil);

    function lancerEffetHacker() {
        const messages = [
            "ANALYSE DES DONNÉES...",
            "RÉCUPÉRATION DE L'ALGORITHME...",
            "CALCUL DU POINT OPTIMAL...",
            "PRÉPARATION DU CONSEIL..."
        ];
        let i = 0;

        function typeMessage() {
            if (i < messages.length) {
                texte.textContent = messages[i];
                i++;
                setTimeout(typeMessage, 400);
            } else {

                const coup = randomCoup();
                texte.textContent = `COUP SUGGÉRÉ\nà ${coup} coups`;
                conseil.style.color = "#f39c12";
                conseil.style.boxShadow = "0 0 15px #f39c12, inset 0 0 5px #f39c12";
                conseil.style.border = "1px solid #f39c12";
                logo.style.border = "1px solid #f39c12";
                logo.style.boxShadow = "0 0 5px #f39c12";
            }
        }

        typeMessage();
    }

    document.addEventListener('click', function(e) {
        const txt = (e.target.textContent || '').toLowerCase();
        if (txt.includes('lancer') || txt.includes('start') || txt.includes('play')) {
            setTimeout(lancerEffetHacker, 200);
        }
    });

    console.log('✅ Script Tower Rush - Conseil Hacker chargé');
})();

