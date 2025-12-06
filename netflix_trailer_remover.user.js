// ==UserScript==
// @name         Netflix Trailer Remover
// @namespace    http://tampermonkey.net/
// @version      2025-12-05
// @description  try to take over the world!
// @author       You
// @match        https://www.netflix.com/browse
// @icon         https://www.google.com/s2/favicons?sz=64&domain=netflix.com
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    window.addEventListener("load", (event) => {
    // Wait untill the page load
        const interval = setInterval(() => {
        // Set interval
            const trailerClass = document.getElementsByClassName("volatile-billboard-animations-container");
            // Get trailer class
            if (trailerClass) {
                // Check if the tailer class was loaded, so that the tailerClass successfully declared
                const trailer = trailerClass[0];
                // Assign trailer
                trailer.remove();
                // Remove trailer from DOM
                clearInterval(interval);
                // Delete interval
            }
        }, 100);
        // Interval waiting time 100ms
    });

})();
