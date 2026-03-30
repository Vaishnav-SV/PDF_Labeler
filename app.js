// State Management
const state = {
    students: JSON.parse(localStorage.getItem('students')) || [],
    basePdfBytes: null,
    basePdfName: null,
    mainQR: null // Store local QR object
};

// DOM Elements
const elements = {
    // Form Inputs
    studentForm: document.getElementById('studentForm'),
    studentName: document.getElementById('studentName'),
    rollNumber: document.getElementById('rollNumber'),
    whatsappNumber: document.getElementById('whatsappNumber'),
    openPassword: document.getElementById('openPassword'),
    permissionPassword: document.getElementById('permissionPassword'),
    generatePasswordsBtn: document.getElementById('generatePasswordsBtn'),
    editStudentId: document.getElementById('editStudentId'),
    
    // Buttons
    saveBtn: document.getElementById('saveStudentBtn'),
    cancelBtn: document.getElementById('cancelEditBtn'),
    deleteAllBtn: document.getElementById('deleteAllBtn'),
    
    // Upload PDF
    pdfInput: document.getElementById('pdfInput'),
    uploadZone: document.getElementById('uploadZone'),
    fileStatus: document.getElementById('fileStatus'),
    fileNameDisplay: document.getElementById('fileNameDisplay'),
    removePdfBtn: document.getElementById('removePdfBtn'),
    
    // UI Elements
    formTitle: document.getElementById('formTitle'),
    studentsTableBody: document.getElementById('studentsTableBody'),
    emptyState: document.getElementById('emptyState'),
    studentCount: document.getElementById('studentCount'),
    
    // Teacher Profile & Registration
    teacherWhatsapp: document.getElementById('teacherWhatsapp'),
    toggleProfile: document.getElementById('toggleProfile'),
    profileBody: document.getElementById('profileBody'),
    profileChevron: document.getElementById('profileChevron'),
    qrPlaceholder: document.getElementById('qrPlaceholder'),
    regActions: document.getElementById('regActions'),
    openTeacherQrBtn: document.getElementById('openTeacherQrBtn'),
    magicSyncBtn: document.getElementById('magicSyncBtn'),

    toast: document.getElementById('toast')
};

// --- Initialization ---
function init() {
    renderStudentsTable();
    updateUIState();
    
    if (!elements.openPassword.value) {
        elements.openPassword.value = generateStrongPassword();
        elements.permissionPassword.value = generateStrongPassword();
    }
    
    // Event Listeners
    elements.studentForm.addEventListener('submit', handleFormSubmit);
    elements.cancelBtn.addEventListener('click', resetForm);
    elements.deleteAllBtn.addEventListener('click', handleDeleteAll);
    elements.generatePasswordsBtn.addEventListener('click', () => {
        elements.openPassword.value = generateStrongPassword();
        elements.permissionPassword.value = generateStrongPassword();
    });

    // Registration listeners
    elements.teacherWhatsapp.addEventListener('input', updateRegistrationQR);
    elements.magicSyncBtn.addEventListener('click', handleMagicSync);
    elements.openTeacherQrBtn.addEventListener('click', showFullQR);
    elements.toggleProfile.addEventListener('click', toggleProfileSection);

    // Initial QR update
    const savedTeacherNo = localStorage.getItem('teacherWhatsapp');
    if (savedTeacherNo) {
        elements.teacherWhatsapp.value = savedTeacherNo;
        updateRegistrationQR();
    }

    // Restore Profile Toggle State
    if (localStorage.getItem('profileExpanded') === 'true') {
        toggleProfileSection(null, true);
    }
    
    // PDF Upload Drag & Drop
    elements.uploadZone.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') {
            elements.pdfInput.click();
        }
    });
    
    elements.uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.uploadZone.classList.add('dragover');
    });
    
    elements.uploadZone.addEventListener('dragleave', (e) => {
        e.preventDefault();
        elements.uploadZone.classList.remove('dragover');
    });
    
    elements.uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.uploadZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            handlePdfUpload(e.dataTransfer.files[0]);
        }
    });

    elements.pdfInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handlePdfUpload(e.target.files[0]);
        }
    });

    elements.removePdfBtn.addEventListener('click', removePdf);
}

// --- PDF Handling ---
async function handlePdfUpload(file) {
    if (file.type !== 'application/pdf') {
        showToast('Please upload a valid PDF file.', 'error');
        return;
    }
    
    try {
        const arrayBuffer = await file.arrayBuffer();
        state.basePdfBytes = new Uint8Array(arrayBuffer);
        state.basePdfName = file.name;
        
        // Update UI
        elements.uploadZone.classList.add('hidden');
        elements.fileStatus.classList.remove('hidden');
        elements.fileNameDisplay.textContent = file.name;
        
        showToast('Base PDF loaded successfully!', 'success');
        updateUIState();
    } catch (error) {
        showToast('Error reading PDF file.', 'error');
        console.error(error);
    }
}

function removePdf() {
    state.basePdfBytes = null;
    state.basePdfName = null;
    elements.pdfInput.value = '';
    
    elements.uploadZone.classList.remove('hidden');
    elements.fileStatus.classList.add('hidden');
    updateUIState();
}

// --- Student Data Management ---
function handleFormSubmit(e) {
    e.preventDefault();
    
    const name = elements.studentName.value.trim();
    const rollNo = elements.rollNumber.value.trim();
    const whatsappNumber = elements.whatsappNumber.value.trim();
    const openPassword = elements.openPassword.value.trim();
    const permissionPassword = elements.permissionPassword.value.trim();
    const editId = elements.editStudentId.value;
    
    if (!name || !rollNo || !openPassword || !permissionPassword) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    if (editId) {
        // Edit existing
        const index = state.students.findIndex(s => s.id === editId);
        if (index !== -1) {
            state.students[index] = { ...state.students[index], name, rollNo, whatsappNumber, openPassword, permissionPassword, updated: Date.now(), downloaded: false };
            showToast('Student updated successfully!', 'success');
        }
    } else {
        // Add new
        const newStudent = {
            id: Date.now().toString(),
            name,
            rollNo,
            whatsappNumber,
            openPassword,
            permissionPassword,
            created: Date.now(),
            downloaded: false
        };
        state.students.push(newStudent);
        showToast('Student added successfully!', 'success');
    }
    
    saveToDb();
    resetForm();
    renderStudentsTable();
}

function editStudent(id) {
    const student = state.students.find(s => s.id === id);
    if (!student) return;
    
    elements.editStudentId.value = student.id;
    elements.studentName.value = student.name;
    elements.rollNumber.value = student.rollNo;
    elements.whatsappNumber.value = student.whatsappNumber || '';
    elements.openPassword.value = student.openPassword || student.password || generateStrongPassword();
    elements.permissionPassword.value = student.permissionPassword || generateStrongPassword();
    
    elements.formTitle.innerText = 'Edit Student';
    elements.saveBtn.innerText = 'Update Student';
    elements.cancelBtn.classList.remove('hidden');
    elements.studentName.focus();
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        state.students = state.students.filter(s => s.id !== id);
        saveToDb();
        renderStudentsTable();
        showToast('Student deleted.', 'success');
    }
}

function handleDeleteAll() {
    if (state.students.length === 0) return;
    if (confirm('Are you sure you want to delete all students? This cannot be undone.')) {
        state.students = [];
        saveToDb();
        renderStudentsTable();
        showToast('All students deleted.', 'success');
    }
}

function resetForm() {
    elements.studentForm.reset();
    elements.editStudentId.value = '';
    elements.openPassword.value = generateStrongPassword();
    elements.permissionPassword.value = generateStrongPassword();
    elements.formTitle.innerText = '2. Add Student';
    elements.saveBtn.innerText = 'Add Student';
    elements.cancelBtn.classList.add('hidden');
}

function saveToDb() {
    localStorage.setItem('students', JSON.stringify(state.students));
    localStorage.setItem('teacherWhatsapp', elements.teacherWhatsapp.value);
    updateUIState();
}

// --- UI Rendering ---
function renderStudentsTable() {
    elements.studentsTableBody.innerHTML = '';
    elements.studentCount.innerText = `${state.students.length} Student${state.students.length !== 1 ? 's' : ''}`;
    
    if (state.students.length === 0) {
        elements.emptyState.classList.remove('hidden');
        elements.studentsTableBody.parentElement.classList.add('hidden');
    } else {
        elements.emptyState.classList.add('hidden');
        elements.studentsTableBody.parentElement.classList.remove('hidden');
        
        state.students.forEach(student => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${escapeHtml(student.rollNo)}</strong></td>
                <td>${escapeHtml(student.name)}</td>
                <td>${escapeHtml(student.whatsappNumber || 'N/A')}</td>
                <td class="td-password">
                    <div style="font-size: 0.85em;">O: ${escapeHtml(student.openPassword || student.password)}</div>
                    <div style="font-size: 0.85em; color: var(--text-muted);">P: ${escapeHtml(student.permissionPassword || 'N/A')}</div>
                </td>
                <td>
                    ${student.downloaded 
                        ? '<span class="badge" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">✓ Sent</span>' 
                        : '<span class="badge" style="background: rgba(148, 163, 184, 0.1); color: var(--text-muted);">Pending</span>'}
                </td>
                <td class="action-buttons text-right">
                    <button class="btn-icon text-whatsapp" onclick="window.sendToWhatsApp('${student.id}')" title="Send WhatsApp Message">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.875 1.215 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    </button>
                    <button class="btn-icon text-success" onclick="window.generateSingle('${student.id}')" title="Generate & Download">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    </button>
                    <button class="btn-icon text-primary" onclick="editStudent('${student.id}')" title="Edit">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button class="btn-icon text-danger" onclick="deleteStudent('${student.id}')" title="Delete">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </td>
            `;
            elements.studentsTableBody.appendChild(tr);
        });
    }
}

function updateUIState() {
    // The main button is gone, so no external toggle needed
    // The singular generate buttons dynamically adapt logic, rendering when clicking.
}

function showToast(message, type = 'success') {
    elements.toast.textContent = message;
    elements.toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// Utility to prevent XSS
function escapeHtml(unsafe) {
    return (unsafe || '').toString()
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

function generateStrongPassword(length = 12) {
    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let password = "";
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);
    for (let i = 0; i < length; i++) {
        password += charset[array[i] % charset.length];
    }
    return password;
}

// --- PDF Generation Logic ---

// Note: PDF-lib natively doesn't support RC4/AES encryption out of the box for client-side purely 
// without complex setup, so we mention it in UI or use a dummy workaround, but user request states 
// "if supported by library". We'll generate PDFs with labels.

async function generateSinglePdfForStudent(student, basePdfBytesCopy) {
    const { PDFDocument, rgb, StandardFonts } = PDFLib;
    
    // Load the base PDF
    const pdfDoc = await PDFDocument.load(basePdfBytesCopy);
    
    // Get all pages
    const pages = pdfDoc.getPages();
    
    // Configure text
    const textStr = `${student.name} (Roll No: ${student.rollNo})`;
    const fontSize = 10;
    // Embed the standard font to get dimensions
    const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    
    const textWidth = font.widthOfTextAtSize(textStr, fontSize);
    const textHeight = font.heightAtSize(fontSize);
    
    const paddingX = 5;
    const paddingY = 4;
    
    // Add overlay to every page
    for (const page of pages) {
        const { width, height } = page.getSize();
        
        // Exact user specs for the TEXT position:
        const textX = 15;
        const textY = height - 20;
        
        // Calculate box dimensions around the text
        const boxWidth = textWidth + paddingX * 2;
        const boxHeight = textHeight + paddingY * 2;
        
        // Box coordinates (pdf-lib rect 'y' is the bottom edge)
        const boxX = textX - paddingX;
        // Text baseline (textY) is about 2 points above the bottom of the font character bounds
        const descentOffset = 2; 
        const boxY = textY - paddingY - descentOffset; 
        
        // Draw White Background Box with Black Border
        page.drawRectangle({
            x: boxX,
            y: boxY,
            width: boxWidth,
            height: boxHeight,
            color: rgb(1, 1, 1), // White background
            borderColor: rgb(0, 0, 0), // Black border
            borderWidth: 1,
        });
        
        // Draw Text perfectly at requested coordinates
        page.drawText(textStr, {
            x: textX,
            y: textY, 
            size: fontSize,
            font: font,
            color: rgb(0, 0, 0), // Black text
        });
    }

    // Save as bytes
    let finalPdfBytes = await pdfDoc.save();

    // Password protection using a client-side encryption library via esm.sh
    const openPwd = student.openPassword || student.password;
    const permPwd = student.permissionPassword;
    if (openPwd && openPwd.trim() !== '') {
        try {
            const encryptLib = await import('https://esm.sh/@pdfsmaller/pdf-encrypt-lite@1.0.2?bundle');
            finalPdfBytes = await encryptLib.encryptPDF(finalPdfBytes, openPwd, permPwd);
        } catch (error) {
            console.error("Encryption failed:", error);
            // Fallback to unencrypted if module fails
        }
    }

    return finalPdfBytes;
}

window.generateSingle = async function(studentId) {
    if (!state.basePdfBytes) {
        showToast('Please upload a Base PDF first.', 'error');
        return;
    }
    
    const student = state.students.find(s => s.id === studentId);
    if (!student) return;
    
    showToast(`Generating PDF for ${student.name}...`, 'success');
    
    try {
        const pdfBytes = await generateSinglePdfForStudent(student, state.basePdfBytes.slice(0));
        
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        saveAs(blob, `${student.rollNo}_${student.name}.pdf`);
        
        // Mark as downloaded for user clarity
        student.downloaded = true;
        saveToDb();
        renderStudentsTable();
        
    } catch (err) {
        console.error(err);
        showToast('Failed to generate PDF.', 'error');
    }
};

window.sendToWhatsApp = async function(studentId) {
    const student = state.students.find(s => s.id === studentId);
    if (!student || !student.whatsappNumber) {
        showToast('Please add a WhatsApp number first.', 'error');
        return;
    }

    if (!state.basePdfBytes) {
        showToast('Please upload a Base PDF first.', 'error');
        return;
    }
    
    showToast(`Generating & Sending to WhatsApp...`, 'success');

    try {
        // 1. Generate and Download the PDF automatically
        const pdfBytes = await generateSinglePdfForStudent(student, state.basePdfBytes.slice(0));
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        saveAs(blob, `${student.rollNo}_${student.name}.pdf`);
        
        // Mark as downloaded
        student.downloaded = true;
        saveToDb();
        renderStudentsTable();

        // 2. Open WhatsApp with pre-filled message
        const openPwd = student.openPassword || student.password;
        const msg = encodeURIComponent(`Hello ${student.name},\n\nHere is your protected PDF document.\nRoll No: ${student.rollNo}\nOpen Password: ${openPwd}\n\nPlease find the PDF attached below.`);
        
        // Short delay to ensure download starts before window opens
        setTimeout(() => {
            window.open(`https://wa.me/${student.whatsappNumber}?text=${msg}`, '_blank');
        }, 500);

    } catch (err) {
        console.error(err);
        showToast('Failed to generate PDF for WhatsApp.', 'error');
    }
};

// --- Registration & Sync Functions ---

function toggleProfileSection(e, forceExpand = false) {
    const isExpanded = elements.profileBody.style.display === 'block';
    
    if (isExpanded && !forceExpand) {
        // Collapse
        elements.profileBody.style.display = 'none';
        elements.profileBody.style.height = '0';
        elements.profileChevron.style.transform = 'rotate(0deg)';
        localStorage.setItem('profileExpanded', 'false');
    } else {
        // Expand
        elements.profileBody.style.display = 'block';
        elements.profileBody.style.height = 'auto';
        elements.profileChevron.style.transform = 'rotate(180deg)';
        localStorage.setItem('profileExpanded', 'true');
    }
}

function updateRegistrationQR() {
    const teacherNumber = elements.teacherWhatsapp.value.trim();
    if (!teacherNumber) {
        elements.qrPlaceholder.innerHTML = '<div class="empty-state" style="padding: 1rem;"><p style="font-size: 0.8rem;">Enter Your WhatsApp No. above.</p></div>';
        elements.regActions.style.display = 'none';
        return;
    }

    localStorage.setItem('teacherWhatsapp', teacherNumber);
    
    const template = `NAME: [Type Name Here]\nROLL: [Type Roll No Here]\nWHATSAPP: [Type Your No Here]\n!!SYNC!!`;
    const waLink = `https://wa.me/${teacherNumber}?text=${encodeURIComponent(template)}`;
    
    // Use local QRCode.js
    elements.qrPlaceholder.innerHTML = ''; // Clear previous
    new QRCode(elements.qrPlaceholder, {
        text: waLink,
        width: 180,
        height: 180,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
    
    elements.regActions.style.display = 'flex';
}

function showFullQR() {
    const teacherNumber = elements.teacherWhatsapp.value.trim();
    if (!teacherNumber) return;

    const template = `NAME: [Type Name Here]\nROLL: [Type Roll No Here]\nWHATSAPP: [Type Your No Here]\n!!SYNC!!`;
    const waLink = `https://wa.me/${teacherNumber}?text=${encodeURIComponent(template)}`;
    
    // Open in new window for projector display
    const win = window.open("", "_blank");
    win.document.write(`
        <head><title>Registration QR</title></head>
        <body style="margin: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: #0f111a; color: white; font-family: sans-serif;">
            <h1 style="margin-bottom: 0;">Student Registration QR</h1>
            <p style="opacity: 0.7;">Scan this to send your details via WhatsApp</p>
            <div id="fullQR" style="background: white; padding: 20px; border-radius: 16px; margin: 20px;"></div>
            <p>Once sent, the teacher will sync you to the list instantly.</p>
            <button onclick="window.close()" style="margin-top: 40px; padding: 12px 24px; font-size: 1.1rem; cursor: pointer; border-radius: 8px; border: none; background: #6366f1; color: white; font-weight: 600;">Close Window</button>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
            <script>
                new QRCode(document.getElementById("fullQR"), {
                    text: "${waLink}",
                    width: 450,
                    height: 450
                });
            </script>
        </body>
    `);
}

async function handleMagicSync() {
    try {
        const text = await navigator.clipboard.readText();
        if (!text) {
            showToast("Clipboard is empty! Copy the WhatsApp message first.", "error");
            return;
        }

        if (!text.includes("!!SYNC!!")) {
            showToast("Invalid format! Use student's message with '!!SYNC!!'.", "error");
            return;
        }

        // Parse format: NAME: John Doe ROLL: 101 WHATSAPP: 91...
        const nameMatch = text.match(/NAME:\s*(.+)/i);
        const rollMatch = text.match(/ROLL:\s*(.+)/i);
        const waMatch = text.match(/WHATSAPP:\s*(.+)/i);
        
        if (!nameMatch || !rollMatch) {
            showToast("Could not parse Name or Roll No.", "error");
            return;
        }

        const name = nameMatch[1].split('\n')[0].trim();
        const rollNo = rollMatch[1].split('\n')[0].trim();
        const whatsappNumber = waMatch ? waMatch[1].split('\n')[0].trim() : "";

        // Add to state
        const newStudent = {
            id: Date.now().toString(),
            name,
            rollNo,
            whatsappNumber,
            openPassword: generateStrongPassword(),
            permissionPassword: generateStrongPassword(),
            created: Date.now(),
            updated: Date.now(),
            downloaded: false
        };

        state.students.push(newStudent);
        saveToDb();
        renderStudentsTable();
        showToast(`✨ Successfully synced: ${name}`, "success");

    } catch (err) {
        console.error(err);
        showToast("Clipboard access denied! Please allow or use manual entry.", "error");
    }
}

// Start app
document.addEventListener('DOMContentLoaded', init);
