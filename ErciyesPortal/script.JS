// Kayıt Ol
function register() {
    let mail = document.getElementById("regMail").value;
    let user = document.getElementById("regUser").value;
    let sinif = document.getElementById("regClass").value;
    let sube = document.getElementById("regSection").value;
    let pass = document.getElementById("regPass").value;

    if (!mail || !user || !pass || !sinif || !sube) {
        alert("Lütfen tüm alanları doldurun!");
        return;
    }

    let account = {
        mail: mail,
        user: user,
        sinif: sinif,
        sube: sube,
        pass: pass
    };

    localStorage.setItem("account", JSON.stringify(account));
    alert("Kayıt başarılı!");

    window.location.href = "index.html";
}

// Mesaj Zaman Formatlayıcı
function timeAgo(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;

    const seconds = diff / 1000;
    const hours = seconds / 3600;
    const days = hours / 24;

    if (days >= 1) {
        let d = new Date(timestamp);
        return d.toLocaleDateString() + " " + d.toLocaleTimeString();
    }

    if (hours >= 1) {
        return Math.floor(hours) + " saat önce";
    }

    return "Bugün";
}

// Profil Fotoğrafı Yükleme
function getProfilePic(account) {
    return account.profilePic ? account.profilePic : "default_profile.png";
}

// Forum Mesaj Gönderme
function sendForumMessage() {
    const text = document.getElementById("forumText").value;
    if (!text) return;

    const account = JSON.parse(localStorage.getItem("account"));
    let list = JSON.parse(localStorage.getItem("forumMessages"));

    list.push({
        user: account.user,
        sinif: account.sinif,
        sube: account.sube,
        photo: getProfilePic(account),
        text: text,
        time: Date.now()
    });

    localStorage.setItem("forumMessages", JSON.stringify(list));
    location.reload();
}

// Forum Mesajlarını Yükleme
function loadForumMessages() {
    let list = JSON.parse(localStorage.getItem("forumMessages"));
    let msgArea = document.getElementById("messages");

    list.forEach(m => {
        msgArea.innerHTML += `
        <div class="messageBox">
            <img src="${m.photo}">
            <div class="messageContent">
                <b>${m.user}</b>
                <span class="messageMeta">${timeAgo(m.time)}</span>
                <p>${m.text}</p>
            </div>
        </div>
        `;
    });
}

// Sınıf Forum Mesaj Gönderme
function sendClassForumMessage() {
    const text = document.getElementById("classForumText").value;
    if (!text) return;

    const account = JSON.parse(localStorage.getItem("account"));
    let list = JSON.parse(localStorage.getItem("classForumMessages"));

    list.push({
        user: account.user,
        sinif: account.sinif,
        sube: account.sube,
        photo: getProfilePic(account),
        text: text,
        time: Date.now()
    });

    localStorage.setItem("classForumMessages", JSON.stringify(list));
    location.reload();
}

// Sınıf Forum Mesajlarını Yükleme
function loadClassForumMessages() {
    let list = JSON.parse(localStorage.getItem("classForumMessages"));
    const account = JSON.parse(localStorage.getItem("account"));
    let msgArea = document.getElementById("messages");

    list
    .filter(m => m.sinif === account.sinif && m.sube === account.sube)
    .forEach(m => {
        msgArea.innerHTML += `
        <div class="messageBox">
            <img src="${m.photo}">
            <div class="messageContent">
                <b>${m.user}</b>
                <span class="messageMeta">${timeAgo(m.time)}</span>
                <p>${m.text}</p>
            </div>
        </div>`;
    });
}


// Giriş Yap
function login() {
    let userInput = document.getElementById("loginUser").value;
    let passInput = document.getElementById("loginPass").value;

    let account = JSON.parse(localStorage.getItem("account"));

    if (!account) {
        alert("Kayıt bulunamadı!");
        return;
    }

    if (
        (userInput === account.user ||
         userInput === account.mail) &&
        passInput === account.pass
    ) {
        alert("Giriş başarılı!");
        window.location.href = "anasayfa.html";
    } else {
        alert("Bilgiler hatalı!");
    }
}

// Duyuru Forum Sınıf Forum Kayıt Alanları
if (!localStorage.getItem("forumMessages"))
    localStorage.setItem("forumMessages", JSON.stringify([]));

if (!localStorage.getItem("classForumMessages"))
    localStorage.setItem("classForumMessages", JSON.stringify([]));

if (!localStorage.getItem("announcements"))
    localStorage.setItem("announcements", JSON.stringify([]));


// Admin sayfasına git
function goAdmin() {
    window.location.href = "admin.html";
}

// 🔥 Çoklu Admin Listesi — İstediğin kadar admin ekleyebilirsin
const adminAccounts = [
    { user: "ogan", pass: "123321456", code: "3840" },
    { user: "ozge", pass: "213090", code: "1212" },
    { user: "aslı", pass: "607080", code: "9911" },
    { user: "yusuf", pass: "334455", code: "1180" }
];

// Admin Giriş
function adminLogin() {
    let user = document.getElementById("adminUser").value;
    let pass = document.getElementById("adminPass").value;
    let code = document.getElementById("adminCode").value;

    // Çoklu admin doğrulaması
    let found = adminAccounts.find(admin =>
        admin.user === user &&
        admin.pass === pass &&
        admin.code === code
    );

    if (found) {
        alert("Admin girişi başarılı!");
        window.location.href = "adminpanel.html";
    } 
    else {
        alert("Admin bilgileri yanlış!");
    }
}

// Kullanıcı panelindeki butonlar için yönlendirmeler
function openForum() {
    window.location.href = "forum.html";
}

function openClassForum() {
    window.location.href = "class_forum.html";
}

function openAnnouncements() {
    window.location.href = "announcements.html";
}

function openClassAnnouncements() {
    window.location.href = "class_announcements.html";
}

// ==== PANEL ORTAK YARDIMCI FONKSİYONLAR ====

// Mevcut kullanıcıyı al
function getCurrentAccount() {
    const raw = localStorage.getItem("account");
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

// Profil fotoğrafı (yoksa default)
function getProfilePicOrDefault(account) {
    if (account && account.profilePic) return account.profilePic;
    return "default_profile.png";
}

// Üstteki profil resmini ayarla
function setPanelProfilePic() {
    const img = document.getElementById("panelProfilePic");
    if (!img) return;
    const acc = getCurrentAccount();
    img.src = getProfilePicOrDefault(acc);
}

// Zaman formatlayıcı
function timeAgo(ts) {
    const now = Date.now();
    const diff = now - ts;
    const oneHour = 1000 * 60 * 60;
    const oneDay = oneHour * 24;

    if (diff < oneDay) {
        const h = Math.max(1, Math.floor(diff / oneHour));
        return "Bugün · " + h + " saat önce";
    } else if (diff < 2 * oneDay) {
        return "1 gün önce";
    } else {
        const d = new Date(ts);
        return d.toLocaleDateString("tr-TR") + " " +
               d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    }
}

// İlk kez girildiyse localStorage alanlarını hazırla
function initPanelStorage() {
    if (!localStorage.getItem("forumMessages"))
        localStorage.setItem("forumMessages", JSON.stringify([]));

    if (!localStorage.getItem("announcements"))
        localStorage.setItem("announcements", JSON.stringify([]));

    if (!localStorage.getItem("classForumMessages"))
        localStorage.setItem("classForumMessages", JSON.stringify([]));

    if (!localStorage.getItem("classAnnouncements"))
        localStorage.setItem("classAnnouncements", JSON.stringify([]));
}

// Şu an giriş yapan kullanıcı admin mi?
function isUserAdmin() {
    const acc = getCurrentAccount();
    if (!acc || typeof adminAccounts === "undefined") return false;
    return adminAccounts.some(a => a.user === acc.user);
}

// ==== FORUM ====

// Forum mesajı gönder
function sendForumMessage() {
    const acc = getCurrentAccount();
    if (!acc) {
        alert("Önce giriş yapmalısın.");
        return;
    }

    const input = document.getElementById("forumText");
    if (!input || !input.value.trim()) return;

    let list = JSON.parse(localStorage.getItem("forumMessages")) || [];
    list.push({
        user: acc.user,
        sinif: acc.sinif,
        sube: acc.sube,
        photo: getProfilePicOrDefault(acc),
        text: input.value.trim(),
        time: Date.now()
    });

    localStorage.setItem("forumMessages", JSON.stringify(list));
    input.value = "";
    loadForumMessages();
}

// Forum mesajlarını yükle
function loadForumMessages() {
    const wrap = document.getElementById("panel-messages");
    if (!wrap) return;
    wrap.innerHTML = "";

    const list = JSON.parse(localStorage.getItem("forumMessages")) || [];
    list.forEach(m => {
        wrap.innerHTML += `
        <div class="portal-message-card">
            <img src="${m.photo}" class="portal-message-avatar">
            <div class="portal-message-body">
                <div class="portal-message-header">
                    <span class="portal-message-username">${m.user}</span>
                    <span class="portal-message-time">${timeAgo(m.time)}</span>
                </div>
                <div class="portal-message-text">${m.text}</div>
            </div>
        </div>`;
    });
}

// ==== DUYURULAR ====

// Duyuru gönder (sadece admin)
function sendAnnouncement() {
    if (!isUserAdmin()) {
        alert("Sadece adminler duyuru gönderebilir.");
        return;
    }

    const acc = getCurrentAccount();
    if (!acc) {
        alert("Önce giriş yapmalısın.");
        return;
    }

    const input = document.getElementById("announcementText");
    if (!input || !input.value.trim()) return;

    let list = JSON.parse(localStorage.getItem("announcements")) || [];
    list.push({
        user: acc.user,
        photo: getProfilePicOrDefault(acc),
        text: input.value.trim(),
        time: Date.now()
    });

    localStorage.setItem("announcements", JSON.stringify(list));
    input.value = "";
    loadAnnouncements();
}

// Duyuruları yükle
function loadAnnouncements() {
    const wrap = document.getElementById("panel-messages");
    if (!wrap) return;
    wrap.innerHTML = "";

    const list = JSON.parse(localStorage.getItem("announcements")) || [];
    list.slice().reverse().forEach(m => { // son duyuru üstte olsun
        wrap.innerHTML += `
        <div class="portal-message-card">
            <img src="${m.photo}" class="portal-message-avatar">
            <div class="portal-message-body">
                <div class="portal-message-header">
                    <span class="portal-message-username">${m.user}</span>
                    <span class="portal-message-time">${timeAgo(m.time)}</span>
                </div>
                <div class="portal-message-text">${m.text}</div>
            </div>
        </div>`;
    });
}

// ==== SINIF FORUMU ====

// Sınıf forumuna mesaj gönder
function sendClassForumMessage() {
    const acc = getCurrentAccount();
    if (!acc) {
        alert("Önce giriş yapmalısın.");
        return;
    }

    const input = document.getElementById("classForumText");
    if (!input || !input.value.trim()) return;

    let list = JSON.parse(localStorage.getItem("classForumMessages")) || [];
    list.push({
        user: acc.user,
        sinif: acc.sinif,
        sube: acc.sube,
        photo: getProfilePicOrDefault(acc),
        text: input.value.trim(),
        time: Date.now()
    });

    localStorage.setItem("classForumMessages", JSON.stringify(list));
    input.value = "";
    loadClassForumMessages();
}

// Sadece aynı sınıf + şubeden mesajları yükle
function loadClassForumMessages() {
    const wrap = document.getElementById("panel-messages");
    if (!wrap) return;

    const acc = getCurrentAccount();
    if (!acc) {
        wrap.innerHTML = "<p>Mesajları görebilmek için giriş yapmalısın.</p>";
        return;
    }

    wrap.innerHTML = "";
    const list = JSON.parse(localStorage.getItem("classForumMessages")) || [];

    list
        .filter(m => m.sinif === acc.sinif && m.sube === acc.sube)
        .forEach(m => {
            wrap.innerHTML += `
            <div class="portal-message-card">
                <img src="${m.photo}" class="portal-message-avatar">
                <div class="portal-message-body">
                    <div class="portal-message-header">
                        <span class="portal-message-username">${m.user}</span>
                        <span class="portal-message-time">${timeAgo(m.time)}</span>
                    </div>
                    <div class="portal-message-text">${m.text}</div>
                </div>
            </div>`;
        });
}

// ==== SINIF DUYURULARI ====

// Sınıf duyurusu gönder (sadece admin)
function sendClassAnnouncement() {
    if (!isUserAdmin()) {
        alert("Sadece adminler sınıf duyurusu gönderebilir.");
        return;
    }

    const acc = getCurrentAccount();
    if (!acc) {
        alert("Önce giriş yapmalısın.");
        return;
    }

    const input = document.getElementById("classAnnouncementText");
    if (!input || !input.value.trim()) return;

    let list = JSON.parse(localStorage.getItem("classAnnouncements")) || [];
    list.push({
        user: acc.user,
        sinif: acc.sinif,
        sube: acc.sube,
        photo: getProfilePicOrDefault(acc),
        text: input.value.trim(),
        time: Date.now()
    });

    localStorage.setItem("classAnnouncements", JSON.stringify(list));
    input.value = "";
    loadClassAnnouncements();
}

// Sadece aynı sınıf + şubeden duyuruları yükle
function loadClassAnnouncements() {
    const wrap = document.getElementById("panel-messages");
    if (!wrap) return;

    const acc = getCurrentAccount();
    if (!acc) {
        wrap.innerHTML = "<p>Duyuruları görebilmek için giriş yapmalısın.</p>";
        return;
    }

    wrap.innerHTML = "";
    const list = JSON.parse(localStorage.getItem("classAnnouncements")) || [];

    list
        .filter(m => m.sinif === acc.sinif && m.sube === acc.sube)
        .slice()
        .reverse() // son duyuru üstte olsun
        .forEach(m => {
            wrap.innerHTML += `
            <div class="portal-message-card">
                <img src="${m.photo}" class="portal-message-avatar">
                <div class="portal-message-body">
                    <div class="portal-message-header">
                        <span class="portal-message-username">${m.user}</span>
                        <span class="portal-message-time">${timeAgo(m.time)}</span>
                    </div>
                    <div class="portal-message-text">${m.text}</div>
                </div>
            </div>`;
        });
}

// ==== PROFİL AÇ / RESİMLER ====

// Ana sayfadan ve panellerden profil sayfasına git
function openProfile() {
    window.location.href = "profile.html";
}

// Ana sayfadaki sağ üst profil fotoğrafını ayarla
function setMainProfilePic() {
    const img = document.getElementById("mainProfilePic");
    if (!img) return;
    const acc = getCurrentAccount();
    img.src = getProfilePicOrDefault(acc);
}

// Profil sayfasını ilk açarken verileri doldur
function initProfilePage() {
    const acc = getCurrentAccount();
    const usernameInput = document.getElementById("profileUsername");
    const preview = document.getElementById("profilePreview");

    if (!acc) {
        // Hesap yoksa unknown göster
        if (usernameInput) usernameInput.value = "Unknown User";
        if (preview) preview.src = "default_profile.png";
        return;
    }

    if (usernameInput) usernameInput.value = acc.user || "";
    if (preview) preview.src = getProfilePicOrDefault(acc);
}

// Profil fotoğrafını değiştirme
function handleProfileImageChange(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const acc = getCurrentAccount() || {};
        acc.profilePic = e.target.result; // base64 data url
        localStorage.setItem("account", JSON.stringify(acc));

        const preview = document.getElementById("profilePreview");
        if (preview) {
            preview.src = acc.profilePic;
        }

        // Diğer yerlerdeki profil resimlerini de güncelle
        setMainProfilePic();
        setPanelProfilePic();
    };
    reader.readAsDataURL(file);
}

// Kullanıcı adını kaydet
function saveProfileSettings() {
    const acc = getCurrentAccount();
    if (!acc) {
        alert("Giriş yapılmamış.");
        return;
    }

    const usernameInput = document.getElementById("profileUsername");
    const newUsername = usernameInput.value.trim();

    if (!newUsername) {
        alert("Kullanıcı adı boş olamaz.");
        return;
    }

    acc.user = newUsername;
    localStorage.setItem("account", JSON.stringify(acc));
    alert("Profil güncellendi!");
}

// Hesaptan çıkış yap (sadece login ekranına geri dönüyoruz)
function logout() {
    window.location.href = "index.html";
}

// Hesabı tamamen kapat
function closeAccount() {
    const acc = getCurrentAccount();
    if (!acc) {
        window.location.href = "index.html";
        return;
    }

    if (!confirm("Hesabını kapatmak istediğine emin misin? Bu işlem geri alınamaz.")) {
        return;
    }

    const oldUsername = acc.user;

    // Tüm mesaj ve duyurularda bu kullanıcıyı Unknown User yap
    function anonymizeList(key) {
        const list = JSON.parse(localStorage.getItem(key) || "[]");
        let changed = false;

        list.forEach(m => {
            if (m.user === oldUsername) {
                m.user = "Unknown User";
                m.photo = "default_profile.png";
                changed = true;
            }
        });

        if (changed) {
            localStorage.setItem(key, JSON.stringify(list));
        }
    }

    anonymizeList("forumMessages");
    anonymizeList("classForumMessages");
    anonymizeList("announcements");
    anonymizeList("classAnnouncements");

    // Hesap kaydını sil
    localStorage.removeItem("account");

    alert("Hesabın kapatıldı. Gönderdiğin mesajlar 'Unknown User' olarak görünecek.");
    window.location.href = "index.html";
}

function goHome() {
    window.location.href = "anasayfa.html";
}
