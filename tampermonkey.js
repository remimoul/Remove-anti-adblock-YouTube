// ==UserScript==
// @name         Youtube Anti-Adblock Killer (Optimized)
// @namespace    https://anda.ninja/
// @version      1.1.0
// @description  Remove the anti-adblocker popup on Youtube with MutationObserver for better performance
// @author       Axel Andaroth & Gemini
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    const CONFIG = {
        LOG_PREFIX: '[YT Anti-Adblock Killer]',
        KEYWORDS: [
            "bloqueur de publicité", "autoriser youtube ads",
            "blockers are not allowed", "blockers violate", "allow youtube ads",
            "ad blocker", "adblock", "publicité", "werbeblocker", "adblocker"
        ],
        SELECTORS: {
            PLAYER_ERROR: 'yt-playability-error-supported-renderers',
            DIALOG: 'tp-yt-paper-dialog',
            OVERLAY: 'tp-yt-iron-overlay-backdrop',
            SKIP_BUTTON: '.ytp-ad-skip-button-modern, .ytp-ad-skip-button, .ytp-skip-ad-button',
            ENFORCEMENT_MESSAGE: 'ytd-enforcement-message-view-model'
        }
    };

    console.log(`${CONFIG.LOG_PREFIX} Initializing...`);

    const isAntiAdblockElement = (el) => {
        const text = el.innerText?.toLowerCase() || "";
        const html = el.innerHTML?.toLowerCase() || "";
        return CONFIG.KEYWORDS.some(keyword => text.includes(keyword) || html.includes(keyword));
    };

    const handleVideoPlayback = () => {
        const video = document.querySelector('video');
        if (video && video.paused) {
            video.play().catch(() => {
                // Ignore errors if interaction is needed
            });
        }
    };

    const skipAds = () => {
        const skipBtn = document.querySelector(CONFIG.SELECTORS.SKIP_BUTTON);
        if (skipBtn) {
            console.log(`${CONFIG.LOG_PREFIX} Ad skip detected, clicking...`);
            skipBtn.click();
        }
    };

    const cleanupUI = () => {
        // Handle enforcement messages (new YT format)
        const enforcement = document.querySelector(CONFIG.SELECTORS.ENFORCEMENT_MESSAGE);
        if (enforcement) {
            console.log(`${CONFIG.LOG_PREFIX} Removing enforcement message`);
            enforcement.remove();
            handleVideoPlayback();
        }

        // Handle error renderers (the one that replaces the player)
        const errorRenderers = document.querySelectorAll(CONFIG.SELECTORS.PLAYER_ERROR);
        errorRenderers.forEach(el => {
            if (isAntiAdblockElement(el)) {
                console.log(`${CONFIG.LOG_PREFIX} Removing player error renderer`);
                el.remove();
                
                // Ensure player container is visible
                const playerOuter = document.querySelector('#player-container-outer');
                if (playerOuter) playerOuter.style.visibility = "initial";
                
                handleVideoPlayback();
            }
        });

        // Handle dialog popups
        const dialogs = document.querySelectorAll(CONFIG.SELECTORS.DIALOG);
        dialogs.forEach(dialog => {
            if (isAntiAdblockElement(dialog)) {
                console.log(`${CONFIG.LOG_PREFIX} Hiding anti-adblock dialog`);
                dialog.style.display = "none";
                dialog.remove(); // More aggressive removal

                // Close the overlay backdrop
                const overlay = document.querySelector(CONFIG.SELECTORS.OVERLAY);
                if (overlay) overlay.style.display = "none";
                
                handleVideoPlayback();
            }
        });
    };

    // Main observer logic
    const observer = new MutationObserver((mutations) => {
        let shouldCleanup = false;
        for (const mutation of mutations) {
            if (mutation.addedNodes.length > 0) {
                shouldCleanup = true;
                break;
            }
        }

        if (shouldCleanup) {
            cleanupUI();
            skipAds();
        }
    });

    // Start observing as soon as possible
    const startObserving = () => {
        const target = document.body || document.documentElement;
        if (target) {
            observer.observe(target, { childList: true, subtree: true });
            console.log(`${CONFIG.LOG_PREFIX} Observer started.`);
        } else {
            setTimeout(startObserving, 100);
        }
    };

    // Initial run
    startObserving();
    
    // Safety interval (fallback for specific edge cases where observer might miss a state change)
    setInterval(() => {
        skipAds();
        handleVideoPlayback();
    }, 2000);

})();
