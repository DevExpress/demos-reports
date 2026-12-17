"use strict";
(() => {
    function goToViewer() {
        const redirectUrl = document.getElementById("redirectValue").value;
        if (redirectUrl.length > 0)
            window.location.replace(redirectUrl);
    }
    window.goToViewer = goToViewer;
})();
