// ฐานข้อมูลสถานที่ท่องเที่ยว ร้านอาหาร และคาเฟ่ในนครนายก
const placesData = [
    {
        id: 1,
        name: "เขื่อนขุนด่านปราการชล",
        category: "travel",
        categoryLabel: "🏞️ ที่เที่ยวธรรมชาติ",
        district: "อ.เมืองนครนายก",
        image: "https://img.wongnai.com/p/1920x0/2022/01/29/04d36fa67e494410b72dc02820046e8f.jpg",
        description: "เขื่อนคอนกรีตบดอัดยาวที่สุดในประเทศไทย ชมวิวภูเขาโอบล้อม 360 องศา และนั่งเรือหางยาวชมน้ำตกด้านใน",
        hours: "06:00 - 18:00 น.",
        highlight: "นั่งเรือชมน้ำตกช่องลม, ชมวิวพระอาทิตย์ตกบนสันเขื่อน",
        mapUrl: "https://maps.google.com/?q=เขื่อนขุนด่านปราการชล"
    },
    {
        id: 2,
        name: "น้ำตกสาริกา",
        category: "travel",
        categoryLabel: "🏞️ ที่เที่ยวธรรมชาติ",
        district: "อ.เมืองนครนายก",
        image: "https://www.drivecarrental.com/th/media/sites/2/2023/12/%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B2-min.jpeg",
        description: "น้ำตกขนาดใหญ่สายน้ำไหลตกจากหน้าผาสูง 9 ชั้น ท่ามกลางผืนป่าเขียวขจีของอุทยานแห่งชาติเขาใหญ่",
        hours: "08:00 - 17:00 น.",
        highlight: "เล่นน้ำคลายร้อน, ถ่ายรูปหน้าผาน้ำตกชั้นล่าง",
        mapUrl: "https://maps.google.com/?q=น้ำตกสาริกา"
    },
    {
        id: 4,
        name: "ครัวครูน้อมโฮมสเตย์",
        category: "food",
        categoryLabel: "🍽️ ร้านอาหาร",
        district: "อ.เมืองนครนายก",
        image: "https://maps.app.goo.gl/F7VJQNaCzFsK3DuU6",
        description: "ร้านอาหารไทย-พื้นบ้านบรรยากาศร่มรื่น อาหารรสชาติจัดจ้านถึงเครื่อง วัตถุดิบสดใหม่",
        hours: "10:00 - 21:00 น.",
        highlight: "ต้มยำปลาคัง, ทอดมันปลากราย, ปลาช่อนลุยสวน",
        mapUrl: "https://maps.google.com/?q=ครัวลมโชย+นครนายก"
    },
    {
        id: 5,
        name: "บะหมี่โหน่ง ชะชะช่า",
        category: "food",
        categoryLabel: "🍽️ ร้านอาหาร",
        district: "อ.เมืองนครนายก",
        image: "https://img.wongnai.com/p/400x0/2020/02/03/d9f4a6a696154b8083901d2732c25044.jpg",
        description: "ร้านบะหมี่เกี๊ยวหมูแดงชื่อดัง เส้นเหนียวนุ่ม น้ำซุปกลมกล่อม พร้อมมุมถ่ายรูปสไตล์ย้อนยุค",
        hours: "09:00 - 18:00 น. (หยุดวันจันทร์)",
        highlight: "บะหมี่เกี๊ยวหมูแดง, เย็นตาโฟต้มยำ, เล้งแซ่บ",
        mapUrl: "https://maps.google.com/?q=บะหมี่โหน่ง+นครนายก"
    },
    {
        id: 6,
        name: "Montreux Cafe' and Farm",
        category: "cafe",
        categoryLabel: "☕ คาเฟ่ & เครื่องดื่ม",
        district: "อ.องครักษ์",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
        description: "คาเฟ่สไตล์ฟาร์มกลางทุ่งนา บรรยากาศอบอุ่น มีโซนริมน้ำ กิจกรรมพายเรือ และมุมถ่ายรูปเพียบ",
        hours: "09:00 - 19:00 น. (หยุดวันจันทร์)",
        highlight: "กาแฟสด, เค้กโฮมเมด, โซนฟาร์มสัตว์และทุ่งนา",
        mapUrl: "https://maps.google.com/?q=Montreux+Cafe+and+Farm"
    },
    {
        id: 7,
        name: "2nd November Cafe & O'ganic farm",
        category: "cafe",
        categoryLabel: "☕ คาเฟ่ & เครื่องดื่ม",
        district: "อ.เมืองนครนายก",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
        description: "คาเฟ่ในสวนสไตล์อังกฤษ ร่มรื่นด้วยต้นไม้ใหญ่ เสิร์ฟเครื่องดื่มและเบเกอรี่โฮมเมดรสละมุน",
        hours: "08:30 - 18:00 น.",
        highlight: "ชีสเค้กหน้าไหม้, มัทฉะลาเต้, สวนสไตล์อังกฤษ",
        mapUrl: "https://maps.google.com/?q=2nd+November+Cafe+นครนายก"
    },
    {
        id: 8,
        name: "สะพานทุ่งนามุ้ย",
        category: "travel",
        categoryLabel: "🏞️ ที่เที่ยวธรรมชาติ",
        district: "อ.เมืองนครนายก",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
        description: "สะพานไม้ไผ่ทอดยาวคดเคี้ยวกลางทุ่งนาสีเขียวขจี มีฉากหลังเป็นทิวเขาสวยงาม",
        hours: "06:00 - 18:30 น.",
        highlight: "เดินชมวิวทุ่งนาบนสะพานไม้ไผ่, จิบเครื่องดื่มเย็นๆ ริมนา",
        mapUrl: "https://maps.google.com/?q=สะพานทุ่งนามุ้ย"
    },
    {
        id: 9,
        name: "น้ำตกกระอาง",
        category: "travel",
        categoryLabel: "🏞️ ที่เที่ยวธรรมชาติ",
        district: "อ.บ้านนา",
        image: "https://s.isanook.com/tr/0/ud/288/1441967/370555155_6419377964806364_22.jpg?ip/resize/w728/q80/jpg",
        description: "น้ำตกขนาดกลางที่ซ่อนตัวอยู่ในป่าลึก มีสายน้ำใสไหลลงสู่แอ่งน้ำด้านล่าง เหมาะสำหรับการเล่นน้ำและปิกนิก",
        hours: "08:00 - 17:00 น.",
        highlight: "เล่นน้ำในแอ่งน้ำใส, เดินป่าศึกษาธรรมชาติ",
        mapUrl: "https://maps.google.com/?q=น้ำตกกระอาง"
    }
];

let savedIds = [];
let currentCategory = 'all';
let searchQuery = '';

// อ้างอิง Element ต่างๆ ในหน้า HTML
const placesGrid = document.getElementById('placesGrid');
const noResults = document.getElementById('noResults');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const filterButtons = document.querySelectorAll('.filter-btn');
const savedCount = document.getElementById('savedCount');

// ฟังก์ชันแสดงการ์ดสถานที่
function renderPlaces() {
    const filtered = placesData.filter(place => {
        const matchCategory = currentCategory === 'all' || place.category === currentCategory;
        const matchSearch = place.name.toLowerCase().includes(searchQuery) || 
                            place.district.toLowerCase().includes(searchQuery) ||
                            place.highlight.toLowerCase().includes(searchQuery);
        return matchCategory && matchSearch;
    });

    placesGrid.innerHTML = '';

    if (filtered.length === 0) {
        noResults.classList.remove('hidden');
        return;
    } else {
        noResults.classList.add('hidden');
    }

    filtered.forEach(place => {
        const isSaved = savedIds.includes(place.id);
        const card = document.createElement('div');
        card.className = 'place-card';
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${place.image}" alt="${place.name}" loading="lazy">
                <button class="card-fav-btn" onclick="toggleSave(${place.id})" title="บันทึกเข้าทริป">
                    ${isSaved ? '❤️' : '🤍'}
                </button>
            </div>
            <div class="card-body">
                <span class="card-tag ${place.category}">${place.categoryLabel}</span>
                <h3 class="card-title">${place.name}</h3>
                <p class="card-district">📍 ${place.district}</p>
                <p class="card-desc">${place.description}</p>
                <div class="card-footer">
                    <span style="font-size: 0.85rem; color: #64748b;">🕒 ${place.hours.split(' ')[0]}</span>
                    <button class="btn-detail" onclick="openModal(${place.id})">ดูรายละเอียด →</button>
                </div>
            </div>
        `;
        placesGrid.appendChild(card);
    });
}

// ฟังก์ชันกรองหมวดหมู่
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderPlaces();
    });
});

// ฟังก์ชันค้นหา
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderPlaces();
});

clearSearch.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    renderPlaces();
});

// ระบบบันทึกทริปโปรด
function toggleSave(id) {
    if (savedIds.includes(id)) {
        savedIds = savedIds.filter(item => item !== id);
    } else {
        savedIds.push(id);
    }
    savedCount.textContent = savedIds.length;
    renderPlaces();
    renderSavedList();
}

function renderSavedList() {
    const savedList = document.getElementById('savedList');
    if (savedIds.length === 0) {
        savedList.innerHTML = '<p style="color:#64748b; text-align:center; margin-top:40px;">ยังไม่มีสถานที่ที่บันทึกไว้<br>กดรูปหัวใจที่การ์ดเพื่อเพิ่มได้เลยครับ</p>';
        return;
    }

    savedList.innerHTML = savedIds.map(id => {
        const place = placesData.find(p => p.id === id);
        return `
            <div class="saved-item">
                <div>
                    <strong>${place.name}</strong>
                    <div style="font-size:0.85rem; color:#64748b;">${place.district}</div>
                </div>
                <button onclick="toggleSave(${place.id})" style="background:none; border:none; color:#ef4444; cursor:pointer;">ลบ</button>
            </div>
        `;
    }).join('');
}

// เปิด-ปิด Modal รายละเอียด
const detailModal = document.getElementById('detailModal');
function openModal(id) {
    const place = placesData.find(p => p.id === id);
    document.getElementById('modalImg').src = place.image;
    document.getElementById('modalCategory').textContent = place.categoryLabel;
    document.getElementById('modalTitle').textContent = place.name;
    document.getElementById('modalDistrict').textContent = '📍 ' + place.district;
    document.getElementById('modalDesc').textContent = place.description;
    document.getElementById('modalHours').textContent = place.hours;
    document.getElementById('modalHighlight').textContent = place.highlight;
    document.getElementById('modalMapLink').href = place.mapUrl;
    
    const modalSaveBtn = document.getElementById('modalSaveBtn');
    modalSaveBtn.textContent = savedIds.includes(id) ? '❤️ บันทึกแล้ว' : '🤍 บันทึกเข้าทริป';
    modalSaveBtn.onclick = () => {
        toggleSave(id);
        modalSaveBtn.textContent = savedIds.includes(id) ? '❤️ บันทึกแล้ว' : '🤍 บันทึกเข้าทริป';
    };

    detailModal.classList.remove('hidden');
}

document.getElementById('closeModal').addEventListener('click', () => detailModal.classList.add('hidden'));
detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) detailModal.classList.add('hidden');
});

// เปิด-ปิด Drawer ทริปโปรด
const savedDrawer = document.getElementById('savedDrawer');
document.getElementById('savedBtn').addEventListener('click', () => {
    renderSavedList();
    savedDrawer.classList.remove('hidden');
});
document.getElementById('closeDrawer').addEventListener('click', () => savedDrawer.classList.add('hidden'));
savedDrawer.addEventListener('click', (e) => {
    if (e.target === savedDrawer) savedDrawer.classList.add('hidden');
});

// เริ่มต้นแสดงผลเมื่อโหลดหน้าเว็บ
renderPlaces();