var DemoPageSectionHelper = (function() {
    function switchContentPage(id, isCodeVisible) {
        var dNoneSelector = " d-none";
        var sectionSelector = id ? '#section-' + id + ' ' : '';
        var componentAreaEl = document.querySelector(sectionSelector + '.demo-page-section-component-area');
        var codeAreaEl = document.querySelector(sectionSelector + '.demo-page-section-code-area');
        if (!componentAreaEl || !codeAreaEl) return;

        if(isCodeVisible) {
            if(componentAreaEl.offsetHeight > 0) {
                const offset = getCodeAreaOffsetTop();

                codeAreaEl.style.height = "fit-content";
                codeAreaEl.style.maxHeight = `calc(83vh - ${offset}px)`;
            }
            codeAreaEl.className = codeAreaEl.className.replace(dNoneSelector, "");
            if(componentAreaEl.className.indexOf(dNoneSelector) === -1)
                componentAreaEl.className += dNoneSelector;
        }
        else {
            if(codeAreaEl.className.indexOf(dNoneSelector) === -1)
                codeAreaEl.className += dNoneSelector;
            componentAreaEl.className = componentAreaEl.className.replace(dNoneSelector, "");
        }
    }

    function getCodeAreaOffsetTop(element = null) {
        const currentElement = element || document.querySelector('.card-body');
        const parentOffsetTop = currentElement.offsetParent ? getCodeAreaOffsetTop(currentElement.offsetParent) : 0;

        return currentElement.offsetTop + parentOffsetTop;
    }

    function initCopyCodeButtons(id) {
        var sectionSelector = id ? '#section-' + id + ' ' : '';
        var codeAreaEl = document.querySelector(sectionSelector + '.demo-page-section-code-area');
        var copyCodeBtn = codeAreaEl && codeAreaEl.querySelector('.btn.copy-code');
        if(!copyCodeBtn) return;

        new ClipboardJS(copyCodeBtn, {
            text: function () {
                var codeContainerEl = codeAreaEl.querySelector('.code-container');
                var activeCodeIndex = codeContainerEl.dataset["activeIndex"];
                var codeEl = codeAreaEl.querySelector('pre[data-index="' + activeCodeIndex + '"] > code');
                return codeEl && codeEl.textContent;
            }
        });
    }

    function initSwitchTabButtons(id) {
        var sectionSelector = id ? '#section-' + id + ' ' : '';
        var tabButtonsSelector = sectionSelector + '.card .card-header .nav-tabs .nav-item a.nav-link';
        var tabButtons = document.querySelectorAll(tabButtonsSelector);
        var hrefAttr = 'href';

        for(var i = 0; i < tabButtons.length; i++) {
            if (!tabButtons[i].hasAttribute(hrefAttr))
                tabButtons[i].setAttribute(hrefAttr, '#');
        }
    }

    const elementDataMap = new WeakMap();
    function registerCollapsedCodePlugin() {
        if(!window.hljs) return;
        hljs.configure({ ignoreUnescapedHTML: true });
        hljs.addPlugin({
            'before:highlightElement': function(data) {
                var collapsedRegions = Array.prototype.map.call(data.el.querySelectorAll('.more-code'), function (region) {
                    var range = document.createRange();
                    range.setStart(data.el, 0);
                    range.setEndBefore(region);
                    var offset = range.toString().length;
                    region.remove();
                    return { element: region, offset: offset };
                });
                elementDataMap.set(data.el, { collapsedRegions: collapsedRegions });
            },
            'after:highlightElement': function(data) {
                var collapsedRegions = elementDataMap.get(data.el).collapsedRegions;
                for(var i = collapsedRegions.length - 1; i >= 0; i--)
                    insertAtTextOffset(data.el, collapsedRegions[i].element, collapsedRegions[i].offset);
            }
        });
    }
    function insertAtTextOffset(root, element, offset) {
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for(var node = walker.nextNode(); node; node = walker.nextNode()) {
            if(offset <= node.nodeValue.length) {
                node.parentNode.insertBefore(element, node.splitText(offset));
                return;
            }
            offset -= node.nodeValue.length;
        }
        root.appendChild(element);
    }

    function initExpandCodeButtons(element) {
        element.addEventListener("click", function (e) {
            var btn = e.target.closest('.more-code-btn');
            if(!btn) return;
            var region = btn.parentNode;
            region.replaceWith(region.textContent);
            hljs.highlightElement(element);
        });
    }

    registerCollapsedCodePlugin();

    return {
        init: function (id, isCodeVisible) {
            switchContentPage(id, isCodeVisible);
            initCopyCodeButtons(id);
            initSwitchTabButtons(id);
        },
        initExpandCodeButtons: initExpandCodeButtons
    };
})();
