/* =====================================================
   UNDANGAN PERNIKAHAN TEDDY WAHYUDI & SITI HAMIMAH
   ===================================================== */


/* =====================================================
   1. DATA PERNIKAHAN
   ===================================================== */

const WEDDING = {
    groom: "Teddy Wahyudi",
    groomParents: "Putra dari Bapak Erikas Wanira dan Ibu Asih",

    bride: "Siti Hamimah",
    brideParents: "Putri dari Bapak Santa dan Ibu Darti",

    date: "Sabtu, 2 Januari 2027",

    // Countdown menuju resepsi
    isoDate: "2027-01-02T08:00:00+07:00",

    holyMatrimony: {
        date: "Jumat, 1 Januari 2027",
        venue: "Kp. Candali Kampung Anyar RT 04/RW 01 Desa Candali",
        time: "08.00 WIB",
        map: "https://www.google.com/maps/search/?api=1&query=Kp.+Candali+Kampung+Anyar+RT+04+RW+01+Desa+Candali"
    },

    luncheon: {
        date: "Sabtu, 2 Januari 2027",
        venue: "Kp. Candali Kampung Anyar RT 04/RW 01 Desa Candali",
        time: "08.00 WIB",
        map: "https://www.google.com/maps/search/?api=1&query=Kp.+Candali+Kampung+Anyar+RT+04+RW+01+Desa+Candali"
    },

    // URL Web App Google Apps Script 
    appsScriptUrl: "https://script.google.com/macros/s/AKfycbx0ANHGmN8u0HuB4GC9Ap-PAB1eHvmSoJ0I97eVaj41W9PXiSW7USjL6CiAQUrAWiFY/exec"
};


/* =====================================================
   2. FUNGSI DASAR
   ===================================================== */

function getElement(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const element = getElement(id);

    if (element) {
        element.textContent = value;
    }
}


/* =====================================================
   3. MENAMPILKAN DATA PERNIKAHAN
   ===================================================== */

function applyWeddingDetails() {

    const groomFirst = WEDDING.groom.split(" ")[0];
    const brideFirst = WEDDING.bride.split(" ")[0];

    const introCouple = getElement("intro-couple");

    if (introCouple) {
        introCouple.replaceChildren(
            document.createTextNode(groomFirst + " "),

            Object.assign(
                document.createElement("i"),
                { textContent: "&" }
            ),

            document.createTextNode(" " + brideFirst)
        );
    }

    setText("intro-date", WEDDING.date);

    setText("groom-name", WEDDING.groom);
    setText("groom-parents", WEDDING.groomParents);

    setText("bride-name", WEDDING.bride);
    setText("bride-parents", WEDDING.brideParents);

    setText(
        "closing-couple",
        WEDDING.groom + " & " + WEDDING.bride
    );
}


/* =====================================================
   4. NAMA TAMU DARI URL
   Contoh:
   domain.com/?to=Shafira%20dan%20Partner
   ===================================================== */

function setGuestName() {

    const params = new URLSearchParams(
        window.location.search
    );

    const guestName =
        params.get("to") ||
        params.get("nama") ||
        "Tamu Undangan";

    const cleanName = guestName
        .trim()
        .slice(0, 100) || "Tamu Undangan";

    // Tampilkan nama pada halaman pembuka
    setText("guest-name", cleanName);
}


/* =====================================================
   5. COUNTDOWN PERNIKAHAN
   ===================================================== */

function updateCountdown() {

    const targetDate = new Date(
        WEDDING.isoDate
    ).getTime();

    if (!Number.isFinite(targetDate)) return;

    const now = Date.now();

    const difference = Math.max(
        0,
        targetDate - now
    );

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    setText(
        "days",
        String(days).padStart(3, "0")
    );

    setText(
        "hours",
        String(hours).padStart(2, "0")
    );

    setText(
        "minutes",
        String(minutes).padStart(2, "0")
    );

    setText(
        "seconds",
        String(seconds).padStart(2, "0")
    );
}


/* =====================================================
   6. MUSIK UNDANGAN
   ===================================================== */

function updateMusicButton() {

    const audio = getElement("wedding-audio");
    const button = getElement("music-toggle");

    if (!audio || !button) return;

    const speakerOn =
        "https://img.icons8.com/?size=100&id=z0WYVuoL1Byn&format=png&color=000000";

    const speakerOff =
        "https://img.icons8.com/?size=100&id=x0OoJUjQjfaC&format=png&color=000000";

    const icon = getElement("music-icon");

    if (audio.paused) {

        if (icon) {
            icon.src = speakerOff;
            icon.alt = "Musik nonaktif";
        }

        button.title = "Nyalakan musik";
        button.setAttribute("aria-label", "Nyalakan musik");

    } else {

        if (icon) {
            icon.src = speakerOn;
            icon.alt = "Musik aktif";
        }

        button.title = "Matikan musik";
        button.setAttribute("aria-label", "Matikan musik");
    }
}


function setupMusic() {

    const audio = getElement("wedding-audio");
    const button = getElement("music-toggle");

    if (!audio || !button) return;

    if (button.dataset.musicReady === "true") return;

    button.dataset.musicReady = "true";

    audio.addEventListener("play", updateMusicButton);
    audio.addEventListener("pause", updateMusicButton);
    audio.addEventListener("ended", updateMusicButton);

    button.addEventListener("click", async function () {

        if (audio.paused) {

            try {
                await audio.play();
            } catch (error) {
                console.error("Musik gagal diputar:", error);
            }

        } else {

            audio.pause();

        }

        updateMusicButton();
    });

    updateMusicButton();
}


/* =====================================================
   7. MEMBUKA UNDANGAN
   ===================================================== */

function setupOpening() {

    const button = getElement("open-invitation");

    // ID halaman pembuka di HTML adalah "home"
    const intro = getElement("home");

    const invitation = getElement("invitation");
    const navigation = document.querySelector(".bottom-nav");
    const audio = getElement("wedding-audio");

    if (!button || !invitation) return;

    if (button.dataset.openingReady === "true") return;

    button.dataset.openingReady = "true";

    button.addEventListener("click", async function () {

        if (button.disabled) return;

        // Animasi halaman intro
        if (intro) {
            intro.classList.add("opened");
        }

        // Tampilkan isi undangan
        invitation.classList.add("visible");
        invitation.setAttribute("aria-hidden", "false");

        button.disabled = true;
        button.textContent = "Undangan Dibuka";

        // Tampilkan navigasi bawah
        if (navigation) {
            navigation.classList.add("visible");
        }

        // Putar musik setelah tombol diklik
        if (audio) {

            audio.volume = 0.8;

            try {
                await audio.play();
                updateMusicButton();

            } catch (error) {
                console.warn("Musik belum dapat diputar:", error);
            }
        }

        // Scroll menuju bagian mempelai
        setTimeout(function () {

            const couple =
                getElement("mempelai");

            if (couple) {
                couple.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        }, 500);

    });
}


/* =====================================================
   8. NAVIGASI BAWAH
   ===================================================== */

function setupNavigation() {

    const navItems = document.querySelectorAll(
        ".nav-item"
    );

    navItems.forEach(function (item) {

        item.addEventListener("click", function (event) {

            const targetId = item.dataset.target;

            if (!targetId) return;

            const target = getElement(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });


    // Mengubah menu aktif sesuai bagian yang terlihat
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                navItems.forEach(function (item) {

                    const isActive =
                        item.dataset.target === entry.target.id;

                    item.classList.toggle(
                        "active",
                        isActive
                    );
                });
            });
        },

        {
            rootMargin: "-35% 0px -45% 0px"
        }
    );


    navItems.forEach(function (item) {

        const targetId = item.dataset.target;

        if (!targetId) return;

        const section = getElement(targetId);

        if (section) {
            observer.observe(section);
        }
    });
}


/* =====================================================
   9. ADD TO CALENDAR
   Durasi masing-masing acara: 2 jam.
   Zona waktu: WIB.
   ===================================================== */

const CALENDAR_EVENTS = {

    akad: {
        title: "Akad Nikah - Teddy & Siti",
        start: "2027-01-01T08:00:00+07:00",
        end: "2027-01-01T10:00:00+07:00",
        location: "Kp. Candali Kampung Anyar RT 04/RW 01, Desa Candali"
    },

    resepsi: {
        title: "Resepsi Pernikahan - Teddy & Siti",
        start: "2027-01-02T08:00:00+07:00",
        end: "2027-01-02T10:00:00+07:00",
        location: "Kp. Candali Kampung Anyar RT 04/RW 01, Desa Candali"
    }

};


function toCalendarUtc(value) {

    return new Date(value)
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
}


function setupAddToCalendar() {

    // Tombol Google Calendar
    document.querySelectorAll(".google-calendar").forEach(function (link) {

        const event = CALENDAR_EVENTS[link.dataset.calendar];

        if (!event) return;

        const params = new URLSearchParams({

            action: "TEMPLATE",

            text: event.title,

            dates:
                toCalendarUtc(event.start) +
                "/" +
                toCalendarUtc(event.end),

            details:
                "Kami mengundang Anda untuk menghadiri acara pernikahan Teddy Wahyudi & Siti Hamimah.",

            location: event.location,

            ctz: "Asia/Jakarta"

        });

        link.href =
            "https://calendar.google.com/calendar/render?" +
            params.toString();

        link.target = "_blank";
        link.rel = "noopener noreferrer";

    });


    // Tombol unduh file kalender
    document.querySelectorAll(".download-calendar").forEach(function (button) {

        button.addEventListener("click", function () {

            const event = CALENDAR_EVENTS[button.dataset.calendar];

            if (!event) return;

            const ics = [

                "BEGIN:VCALENDAR",
                "VERSION:2.0",
                "PRODID:-//Teddy dan Siti//Wedding Invitation//ID",
                "CALSCALE:GREGORIAN",

                "BEGIN:VEVENT",

                "UID:" +
                    button.dataset.calendar +
                    "-teddy-siti-202701@wedding",

                "DTSTAMP:" +
                    toCalendarUtc(new Date().toISOString()),

                "DTSTART:" + toCalendarUtc(event.start),

                "DTEND:" + toCalendarUtc(event.end),

                "SUMMARY:" + event.title,

                "LOCATION:" +
                    event.location.replace(/,/g, "\\,"),

                "DESCRIPTION:Undangan pernikahan Teddy Wahyudi dan Siti Hamimah.",

                "END:VEVENT",
                "END:VCALENDAR"

            ].join("\r\n");


            const blob = new Blob(
                [ics],
                { type: "text/calendar;charset=utf-8" }
            );

            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");

            a.href = url;

            a.download =
                "jadwal-" +
                button.dataset.calendar +
                "-teddy-siti.ics";

            document.body.appendChild(a);

            a.click();

            a.remove();

            URL.revokeObjectURL(url);

        });
    });
}


/* =====================================================
   10. UCAPAN & DOA PERNIKAHAN
   GOOGLE SHEETS
   ===================================================== */

function loadWeddingWishes() {

    const list = getElement("wishes-list");

    if (!list) return;

    if (
        !WEDDING.appsScriptUrl ||
        WEDDING.appsScriptUrl.includes("PASTE_")
    ) {

        list.innerHTML =
            '<p class="wishes-empty">Ucapan akan tampil setelah Google Sheets dihubungkan.</p>';

        setText("wishes-count", "Belum terhubung");

        return;
    }


    const callbackName = "weddingWishesCallback";

    const oldScript = getElement("wishes-loader");

    if (oldScript) {
        oldScript.remove();
    }


    window[callbackName] = function (response) {

        if (
            !response ||
            response.success !== true ||
            !Array.isArray(response.wishes)
        ) {

            list.innerHTML =
                '<p class="wishes-empty">Ucapan belum dapat dimuat. Silakan muat ulang halaman.</p>';

            setText("wishes-count", "Gagal memuat");

            return;
        }


        list.replaceChildren();

        const wishes = response.wishes;

        setText(
            "wishes-count",
            wishes.length + " ucapan"
        );


        if (!wishes.length) {

            const empty = document.createElement("p");

            empty.className = "wishes-empty";

            empty.textContent =
                "Belum ada ucapan. Jadilah yang pertama mengirim doa!";

            list.appendChild(empty);

            return;
        }


        wishes.slice().reverse().forEach(function (wish) {

            const card = document.createElement("article");

            card.className = "wish-card";

            const name = document.createElement("h4");

            name.textContent =
                wish.name || "Tamu Undangan";

            const message = document.createElement("p");

            message.textContent =
                wish.message || "";

            const date = document.createElement("small");

            date.textContent =
                wish.date || "";

            card.append(name, message, date);

            list.appendChild(card);

        });
    };


    const script = document.createElement("script");

    script.id = "wishes-loader";

    script.src =
        WEDDING.appsScriptUrl +
        "?action=getWishes&callback=" +
        callbackName +
        "&t=" +
        Date.now();

    script.onerror = function () {

        list.innerHTML =
            '<p class="wishes-empty">Koneksi ucapan gagal. Silakan coba muat ulang halaman.</p>';

        setText("wishes-count", "Gagal terhubung");

    };

    document.body.appendChild(script);
}


function setupWeddingWishes() {

    const form = getElement("wishes-form");

    if (!form || form.dataset.wishesReady === "true") return;

    form.dataset.wishesReady = "true";


    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        const nameInput = getElement("wishes-name");

        const messageInput = getElement("wishes-message");

        const status = getElement("wishes-status");

        const button = getElement("wishes-submit");

        const name = nameInput.value.trim();

        const message = messageInput.value.trim();


        if (!name || !message) {

            status.textContent =
                "Nama dan ucapan wajib diisi.";

            return;
        }


        if (
            !WEDDING.appsScriptUrl ||
            WEDDING.appsScriptUrl.includes("PASTE_")
        ) {

            status.textContent =
                "Form ucapan belum terhubung ke Google Sheets.";

            return;
        }


        button.disabled = true;

        button.textContent = "Mengirim...";

        status.textContent = "Mengirim ucapan Anda...";


        try {

            await fetch(WEDDING.appsScriptUrl, {

                method: "POST",

                mode: "no-cors",

                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded;charset=UTF-8"
                },

                body: new URLSearchParams({

                    type: "wish",

                    name: name,

                    message: message

                }).toString()

            });


            form.reset();

            status.textContent =
                "Terima kasih! Ucapan Anda telah dikirim. Daftar ucapan akan diperbarui.";


            window.setTimeout(
                loadWeddingWishes,
                1800
            );

        } catch (error) {

            console.error(
                "Gagal mengirim ucapan:",
                error
            );

            status.textContent =
                "Ucapan gagal dikirim. Silakan coba kembali.";

        } finally {

            button.disabled = false;

            button.textContent = "Kirim Ucapan";

        }

    });


    // Muat ucapan ketika halaman dibuka
    loadWeddingWishes();

    // Perbarui daftar ucapan setiap 30 detik
    window.setInterval(
        loadWeddingWishes,
        30000
    );
}


/* =====================================================
   11. INISIALISASI WEBSITE
   ===================================================== */

function initializeWeddingInvitation() {

    // Tampilkan informasi pengantin
    applyWeddingDetails();

    // Ambil nama tamu dari URL
    setGuestName();

    // Jalankan countdown
    updateCountdown();

    // Aktifkan musik
    setupMusic();

    // Aktifkan tombol pembukaan undangan
    setupOpening();

    // Aktifkan navigasi bawah
    setupNavigation();

    // Aktifkan tombol kalender
    setupAddToCalendar();

    // Aktifkan formulir ucapan
    setupWeddingWishes();

    // Perbarui countdown setiap detik
    window.setInterval(
        updateCountdown,
        1000
    );
}


/* =====================================================
   12. JALANKAN SETELAH HTML SELESAI DIMUAT
   ===================================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWeddingInvitation,
        { once: true }
    );

} else {

    initializeWeddingInvitation();

}