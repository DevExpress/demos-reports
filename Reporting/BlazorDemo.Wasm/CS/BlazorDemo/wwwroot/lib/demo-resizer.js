var currentTarget;
var currentPointerId;
var startSize;
var maxSize;
var minSize;
var dimension;
var direction;
const resizeHandlers = new Map();

export function initResizeHandler(targetId) {
    disposeResizeHandlers(targetId);
    const target = document.getElementById(targetId);
    const resizeHandler = target && target.querySelector('.demo-resize-handler');
    if(!resizeHandler)
        return;
    let maxWidth;
    let maxHeight;
    const onResizeStart = e => {
        if(!currentTarget) {
            if(!maxWidth)
                maxWidth = target.offsetWidth;
            if(!maxHeight)
                maxHeight = parseFloat(getComputedStyle(target).maxHeight) || target.offsetHeight;
            startResizing(e, target, maxWidth, maxHeight);
        }
    };
    resizeHandler.addEventListener('pointerdown', onResizeStart);
    const onWindowResize = () => {
        target.style.width = null;
        target.style.height = null;
        maxWidth = null;
        maxHeight = null;
    };
    window.addEventListener('resize', onWindowResize);
    resizeHandlers.set(targetId, { target, resizeHandler, onResizeStart, onWindowResize });
}

export function disposeResizeHandlers(targetId) {
    const handlers = resizeHandlers.get(targetId);
    if(!handlers)
        return;
    handlers.resizeHandler.removeEventListener('pointerdown', handlers.onResizeStart);
    window.removeEventListener('resize', handlers.onWindowResize);
    if(currentTarget === handlers.target)
        stopResizing();
    resizeHandlers.delete(targetId);
}

function startResizing(e, target, maxWidth, maxHeight) {
    currentTarget = target;
    currentPointerId = e.pointerId;
    const vertical = currentTarget.classList.contains('demo-resizable-vertical');
    const currentTargetStyle = getComputedStyle(currentTarget);
    dimension = vertical ? 'height' : 'width';
    direction = !vertical && currentTargetStyle.direction === 'rtl' ? -1 : 1;
    minSize = vertical ? parseFloat(currentTargetStyle.minHeight) || 0 : 0;
    maxSize = vertical ? maxHeight : maxWidth;
    const size = vertical ? currentTarget.offsetHeight : currentTarget.offsetWidth;
    startSize = size - direction * e[vertical ? 'clientY' : 'clientX'];
    window.addEventListener('selectstart', disableSelect);
    window.addEventListener('pointermove', resizing, { passive: false });
    window.addEventListener('pointerup', stopResizing);
    window.addEventListener('pointercancel', stopResizing);
}

function resizing(e) {
    if(e.pointerId === currentPointerId) {
        if(e.cancelable)
            e.preventDefault();
        const vertical = dimension === 'height';
        const size = startSize + direction * e[vertical ? 'clientY' : 'clientX'];
        currentTarget.style[dimension] = Math.max(minSize, Math.min(maxSize, size)) + 'px';
    }
}

function stopResizing(e) {
    if(!e || e.pointerId === currentPointerId) {
        window.removeEventListener('selectstart', disableSelect);
        window.removeEventListener('pointermove', resizing);
        window.removeEventListener('pointerup', stopResizing);
        window.removeEventListener('pointercancel', stopResizing);
        currentTarget = null;
        startSize = null;
        maxSize = null;
        minSize = null;
        dimension = null;
        direction = null;
        currentPointerId = null;
    }
}

function disableSelect(e) {
    e.preventDefault();
}
