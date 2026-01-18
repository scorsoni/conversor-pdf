// Global variables
let uploadedFiles = [];
let sortableInstance = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    setupFileInput();
    setupDragAndDrop();
    loadThemeFromStorage();
}

// Theme Management
function changeTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('pdfConverterTheme', theme);
}

function loadThemeFromStorage() {
    const savedTheme = localStorage.getItem('pdfConverterTheme') || 'dark';
    changeTheme(savedTheme);
}

// File Input Setup
function setupFileInput() {
    const fileInput = document.getElementById('fileInput');
    fileInput.addEventListener('change', handleFileSelect);
}

function handleFileSelect(event) {
    const files = Array.from(event.target.files);
    processFiles(files);
}

// Drag and Drop Setup
function setupDragAndDrop() {
    const dropZone = document.querySelector('.border-dashed');

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.add('border-blue-500');
        });
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.remove('border-blue-500');
        });
    });

    dropZone.addEventListener('drop', (e) => {
        const files = Array.from(e.dataTransfer.files);
        processFiles(files);
    });
}

// Process uploaded files
function processFiles(files) {
    files.forEach(file => {
        if (isValidFile(file)) {
            const fileObj = {
                id: Date.now() + Math.random(),
                file: file,
                name: file.name,
                type: file.type,
                size: file.size,
                preview: null
            };

            uploadedFiles.push(fileObj);
            generatePreview(fileObj);
        } else {
            alert(`Arquivo não suportado: ${file.name}`);
        }
    });

    updateUI();
}

function isValidFile(file) {
    const validTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
        'application/pdf',
        'text/plain'
    ];
    return validTypes.includes(file.type);
}

// Generate preview for files
async function generatePreview(fileObj) {
    if (fileObj.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            fileObj.preview = e.target.result;
            renderPreviews();
        };
        reader.readAsDataURL(fileObj.file);
    } else if (fileObj.type === 'application/pdf') {
        fileObj.preview = 'pdf-icon';
        renderPreviews();
    } else if (fileObj.type === 'text/plain') {
        fileObj.preview = 'txt-icon';
        renderPreviews();
    }
}

// Render preview cards
function renderPreviews() {
    const container = document.getElementById('previewContainer');
    container.innerHTML = '';

    uploadedFiles.forEach((fileObj, index) => {
        const card = createPreviewCard(fileObj, index);
        container.appendChild(card);
    });

    // Initialize Sortable for drag and drop reordering
    if (sortableInstance) {
        sortableInstance.destroy();
    }

    sortableInstance = new Sortable(container, {
        animation: 150,
        ghostClass: 'sortable-ghost',
        handle: '.drag-handle',
        onEnd: (evt) => {
            // Reorder array based on new positions
            const movedItem = uploadedFiles.splice(evt.oldIndex, 1)[0];
            uploadedFiles.splice(evt.newIndex, 0, movedItem);
        }
    });
}

function createPreviewCard(fileObj, index) {
    const card = document.createElement('div');
    card.className = 'card-preview rounded-lg overflow-hidden shadow-lg relative group';
    card.style.backgroundColor = 'var(--bg-secondary)';

    let previewContent = '';

    if (fileObj.type.startsWith('image/')) {
        previewContent = `
            <img src="${fileObj.preview}" alt="${fileObj.name}" class="w-full h-48 object-cover">
        `;
    } else if (fileObj.type === 'application/pdf') {
        previewContent = `
            <div class="w-full h-48 flex items-center justify-center bg-red-900 bg-opacity-30">
                <svg class="w-20 h-20 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
            </div>
        `;
    } else if (fileObj.type === 'text/plain') {
        previewContent = `
            <div class="w-full h-48 flex items-center justify-center bg-blue-900 bg-opacity-30">
                <svg class="w-20 h-20 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
            </div>
        `;
    }

    card.innerHTML = `
        ${previewContent}
        <div class="p-3">
            <p class="text-sm font-medium truncate">${fileObj.name}</p>
            <p class="text-xs text-gray-400">${formatFileSize(fileObj.size)}</p>
        </div>
        <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
            <button onclick="removeFile(${index})" class="bg-red-600 hover:bg-red-700 p-2 rounded-full">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
        <div class="absolute top-2 left-2 drag-handle bg-gray-700 bg-opacity-80 p-2 rounded-full cursor-move">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 16h16"></path>
            </svg>
        </div>
    `;

    return card;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

function removeFile(index) {
    uploadedFiles.splice(index, 1);
    updateUI();
}

function clearAll() {
    if (confirm('Deseja remover todos os arquivos?')) {
        uploadedFiles = [];
        updateUI();
    }
}

// Update UI visibility
function updateUI() {
    const hasFiles = uploadedFiles.length > 0;

    document.getElementById('controlsSection').classList.toggle('hidden', !hasFiles);
    document.getElementById('previewSection').classList.toggle('hidden', !hasFiles);
    document.getElementById('actionsSection').classList.toggle('hidden', !hasFiles);
    document.getElementById('fileCount').textContent = `${uploadedFiles.length} arquivo(s)`;

    if (hasFiles) {
        renderPreviews();
    }
}

// Convert to PDF
async function convertToPDF() {
    if (uploadedFiles.length === 0) {
        alert('Por favor, selecione pelo menos um arquivo');
        return;
    }

    const quality = parseFloat(document.getElementById('quality').value);
    const orientation = document.getElementById('orientation').value;
    const margins = parseInt(document.getElementById('margins').value);

    try {
        showLoading(true);

        const pdfFiles = uploadedFiles.filter(f => f.type === 'application/pdf');
        const imageFiles = uploadedFiles.filter(f => f.type.startsWith('image/'));
        const txtFiles = uploadedFiles.filter(f => f.type === 'text/plain');

        let finalPdfDoc = null;

        // If we have PDFs to merge or need to create a combined document
        if (pdfFiles.length > 0 || imageFiles.length > 0 || txtFiles.length > 0) {
            finalPdfDoc = await PDFLib.PDFDocument.create();

            // Process files in order
            for (const fileObj of uploadedFiles) {
                if (fileObj.type === 'application/pdf') {
                    await mergePdfFile(finalPdfDoc, fileObj.file);
                } else if (fileObj.type.startsWith('image/')) {
                    await addImageToPdf(finalPdfDoc, fileObj, quality, orientation, margins);
                } else if (fileObj.type === 'text/plain') {
                    await addTextToPdf(finalPdfDoc, fileObj, orientation, margins);
                }
            }

            // Save the final PDF
            const pdfBytes = await finalPdfDoc.save();
            downloadPdf(pdfBytes, 'documento-convertido.pdf');
        }

        showLoading(false);
        alert('Conversão concluída com sucesso!');

    } catch (error) {
        console.error('Erro na conversão:', error);
        alert('Erro ao converter arquivos: ' + error.message);
        showLoading(false);
    }
}

// Merge PDF file into main document
async function mergePdfFile(targetDoc, pdfFile) {
    const arrayBuffer = await pdfFile.arrayBuffer();
    const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
    const copiedPages = await targetDoc.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => targetDoc.addPage(page));
}

// Add image to PDF
async function addImageToPdf(pdfDoc, fileObj, quality, orientation, margins) {
    const arrayBuffer = await fileObj.file.arrayBuffer();

    let image;
    if (fileObj.type === 'image/jpeg' || fileObj.type === 'image/jpg') {
        image = await pdfDoc.embedJpg(arrayBuffer);
    } else if (fileObj.type === 'image/png') {
        image = await pdfDoc.embedPng(arrayBuffer);
    } else {
        // For WEBP and other formats, we need to convert via canvas
        const imgElement = await loadImage(fileObj.preview);
        const canvas = document.createElement('canvas');
        canvas.width = imgElement.width;
        canvas.height = imgElement.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(imgElement, 0, 0);
        const jpegDataUrl = canvas.toDataURL('image/jpeg', quality);
        const jpegData = await fetch(jpegDataUrl).then(r => r.arrayBuffer());
        image = await pdfDoc.embedJpg(jpegData);
    }

    const imgWidth = image.width;
    const imgHeight = image.height;

    // Calculate page size based on orientation
    let pageWidth, pageHeight;
    if (orientation === 'portrait') {
        pageWidth = 595; // A4 width in points
        pageHeight = 842; // A4 height in points
    } else {
        pageWidth = 842;
        pageHeight = 595;
    }

    const marginPoints = margins * 2.83465; // Convert mm to points
    const availableWidth = pageWidth - (marginPoints * 2);
    const availableHeight = pageHeight - (marginPoints * 2);

    // Scale image to fit page
    let scaledWidth = imgWidth;
    let scaledHeight = imgHeight;
    const aspectRatio = imgWidth / imgHeight;

    if (scaledWidth > availableWidth) {
        scaledWidth = availableWidth;
        scaledHeight = scaledWidth / aspectRatio;
    }

    if (scaledHeight > availableHeight) {
        scaledHeight = availableHeight;
        scaledWidth = scaledHeight * aspectRatio;
    }

    const page = pdfDoc.addPage([pageWidth, pageHeight]);

    // Center the image
    const x = (pageWidth - scaledWidth) / 2;
    const y = (pageHeight - scaledHeight) / 2;

    page.drawImage(image, {
        x: x,
        y: y,
        width: scaledWidth,
        height: scaledHeight,
    });
}

// Add text file to PDF
async function addTextToPdf(pdfDoc, fileObj, orientation, margins) {
    const text = await fileObj.file.text();

    let pageWidth, pageHeight;
    if (orientation === 'portrait') {
        pageWidth = 595;
        pageHeight = 842;
    } else {
        pageWidth = 842;
        pageHeight = 595;
    }

    const marginPoints = margins * 2.83465;
    const page = pdfDoc.addPage([pageWidth, pageHeight]);

    const fontSize = 12;
    const lineHeight = fontSize * 1.5;
    const maxWidth = pageWidth - (marginPoints * 2);

    const lines = text.split('\n');
    let yPosition = pageHeight - marginPoints - fontSize;

    for (const line of lines) {
        if (yPosition < marginPoints + fontSize) {
            // Create new page if needed
            const newPage = pdfDoc.addPage([pageWidth, pageHeight]);
            yPosition = pageHeight - marginPoints - fontSize;

            newPage.drawText(line, {
                x: marginPoints,
                y: yPosition,
                size: fontSize,
                maxWidth: maxWidth,
            });
        } else {
            page.drawText(line, {
                x: marginPoints,
                y: yPosition,
                size: fontSize,
                maxWidth: maxWidth,
            });
        }

        yPosition -= lineHeight;
    }
}

// Helper function to load image
function loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

// Download PDF
function downloadPdf(pdfBytes, filename) {
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

// Loading indicator
function showLoading(show) {
    let loader = document.getElementById('loadingIndicator');

    if (show && !loader) {
        loader = document.createElement('div');
        loader.id = 'loadingIndicator';
        loader.className = 'fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50';
        loader.innerHTML = `
            <div class="bg-white dark:bg-gray-800 rounded-lg p-8 flex flex-col items-center space-y-4">
                <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>
                <p class="text-lg font-semibold">Processando arquivos...</p>
            </div>
        `;
        document.body.appendChild(loader);
    } else if (!show && loader) {
        loader.remove();
    }
}
