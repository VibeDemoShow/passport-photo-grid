/**
 * PassportGrid — Static Passport Photo Grid Generator
 * All processing happens client-side using HTML5 Canvas.
 * No images are uploaded to any server.
 */

(function () {
    'use strict';

    // === Constants ===
    // 4×6 inch print in landscape orientation (6 wide × 4 tall) at 300 DPI
    // 3 photos across (6" / 2" = 3) and 2 photos down (4" / 2" = 2) = 6 total
    const DPI = 300;
    const PRINT_WIDTH  = 6 * DPI;  // 1800px (6 inches wide)
    const PRINT_HEIGHT = 4 * DPI;  // 1200px (4 inches tall)
    const PHOTO_WIDTH  = 2 * DPI;  // 600px  (each 2×2 photo)
    const PHOTO_HEIGHT = 2 * DPI;  // 600px
    const COLS = 3;  // 3 photos across
    const ROWS = 2;  // 2 photos down

    // === DOM References ===
    const uploadArea      = document.getElementById('upload-area');
    const fileInput       = document.getElementById('file-input');
    const canvasContainer = document.getElementById('canvas-container');
    const canvas          = document.getElementById('photo-canvas');
    const ctx             = canvas.getContext('2d');
    const gridToggle      = document.getElementById('grid-toggle');
    const controls        = document.getElementById('controls');
    const btnDownload     = document.getElementById('btn-download');
    const btnChangePhoto  = document.getElementById('btn-change-photo');
    const canvasDimensions = document.getElementById('canvas-dimensions');
    const step1           = document.getElementById('step-1-indicator');
    const step2           = document.getElementById('step-2-indicator');
    const step3           = document.getElementById('step-3-indicator');

    let uploadedImage = null;

    // === Init ===
    init();

    function init() {
        // Click-to-upload
        uploadArea.addEventListener('click', () => fileInput.click());

        // File selection
        fileInput.addEventListener('change', handleFileSelect);

        // Drag & Drop
        uploadArea.addEventListener('dragover', handleDragOver);
        uploadArea.addEventListener('dragleave', handleDragLeave);
        uploadArea.addEventListener('drop', handleDrop);

        // Toggle cutting guide
        gridToggle.addEventListener('change', () => {
            if (uploadedImage) renderGrid();
        });

        // Download
        btnDownload.addEventListener('click', downloadImage);

        // Change photo
        btnChangePhoto.addEventListener('click', () => fileInput.click());
    }

    // === File Handlers ===
    function handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) loadImage(file);
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.add('drag-over');
    }

    function handleDragLeave(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.remove('drag-over');
    }

    function handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            loadImage(file);
        }
    }

    function loadImage(file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const img = new Image();
            img.onload = function () {
                uploadedImage = img;
                showCanvas();
                renderGrid();
                updateSteps(2);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    // === UI State ===
    function showCanvas() {
        uploadArea.style.display = 'none';
        canvasContainer.style.display = 'block';
        controls.style.display = 'flex';
    }

    function updateSteps(active) {
        step1.className = 'step' + (active > 1 ? ' completed' : ' active');
        step2.className = 'step' + (active === 2 ? ' active' : active > 2 ? ' completed' : '');
        step3.className = 'step' + (active === 3 ? ' active' : '');
    }

    // === Canvas Rendering ===
    function renderGrid() {
        canvas.width  = PRINT_WIDTH;
        canvas.height = PRINT_HEIGHT;

        // White background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, PRINT_WIDTH, PRINT_HEIGHT);

        // Draw the 3×3 grid of passport photos
        for (let row = 0; row < ROWS; row++) {
            for (let col = 0; col < COLS; col++) {
                const x = col * PHOTO_WIDTH;
                const y = row * PHOTO_HEIGHT;
                ctx.drawImage(uploadedImage, x, y, PHOTO_WIDTH, PHOTO_HEIGHT);
            }
        }

        // Draw cutting guide
        if (gridToggle.checked) {
            drawCuttingGuide();
        }

        // Update dimensions badge
        canvasDimensions.textContent = `${PRINT_WIDTH} × ${PRINT_HEIGHT}px  ·  6×4" @ ${DPI} DPI  ·  3×2 grid`;
    }

    function drawCuttingGuide() {
        ctx.strokeStyle = 'rgba(200, 50, 50, 0.6)';
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 8]);

        // Vertical lines
        for (let col = 1; col < COLS; col++) {
            const x = col * PHOTO_WIDTH;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, PRINT_HEIGHT);
            ctx.stroke();
        }

        // Horizontal lines
        for (let row = 1; row < ROWS; row++) {
            const y = row * PHOTO_HEIGHT;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(PRINT_WIDTH, y);
            ctx.stroke();
        }

        // Border
        ctx.strokeStyle = 'rgba(200, 50, 50, 0.4)';
        ctx.lineWidth = 3;
        ctx.setLineDash([]);
        ctx.strokeRect(1, 1, PRINT_WIDTH - 2, PRINT_HEIGHT - 2);
    }

    // === Download ===
    function downloadImage() {
        updateSteps(3);
        const link = document.createElement('a');
        link.download = 'passport-photos-4x6.jpg';
        link.href = canvas.toDataURL('image/jpeg', 0.95);
        link.click();
    }

})();
