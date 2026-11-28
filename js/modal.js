document.addEventListener("DOMContentLoaded", () => {

    const projectData = {
        minecraft: {
            desc: { 
                en: "Site for minecraft server. Rules, descripton and links to owner.",
                ru: "Сайт сервера Minecraft. Правила, описание и ссылки на владельца.",
                ua: "Сайт для сервера майнкрафт. Правила, опис та посилання на власника.",
                pl: "Strona dla serwera Minecraft. Zasady, opis i linki do właściciela."
            },
            tech: "Google site",
            img: "./image/preview_ms.png",
            url: "https://sites.google.com/view/server-maderatorworld"
        },
        myGame: {
            desc: { 
                en: "A browser-based game featuring 25 challenging levels, unique bosses, and intense gameplay. Built with HTML, CSS, JavaScript, and Canvas API.",
                ru: "Браузерная игра с 25 сложными уровнями, уникальными боссами и динамичным игровым процессом. Создана с использованием HTML, CSS, JavaScript и Canvas API.",
                ua: "Браузерна гра з 25 складними рівнями, унікальними босами та динамічним ігровим процесом. Створена за допомогою HTML, CSS, JavaScript і Canvas API.",
                pl: "Gra przeglądarkowa oferująca 25 wymagających poziomów, unikalnych bossów i intensywną rozgrywkę. Stworzona przy użyciu HTML, CSS, JavaScript i Canvas API.",
            },
            tech: "HTML, CSS, JavaScript",
            img: "./image/preview_my_game.png",
            url: "https://mpmotorobot.github.io/Blind-Pulse-game-/"
        },
        myWork: {
            desc: {
                en: "Explore my projects, where I showcase my skills, creativity, and experience in web development. Each project represents my progress and practical approach to solving problems.",
                ru: "Ознакомьтесь с моими проектами, в которых я демонстрирую свои навыки, креативность и опыт веб-разработки. Каждый проект отражает мой профессиональный рост и практический подход к решению задач.",
                ua: "Ознайомтеся з моїми проєктами, у яких я демонструю свої навички, креативність та досвід веброзробки. Кожен проєкт відображає мій професійний розвиток і практичний підхід до розв'язання завдань.",
                pl: "Poznaj moje projekty, w których prezentuję swoje umiejętności, kreatywność i doświadczenie w tworzeniu stron internetowych. Każdy projekt odzwierciedla mój rozwój i praktyczne podejście do rozwiązywania problemów."
            },
            tech: "JavaScript, HTML, CSS, PHP, MySQL",
            img: "./image/preview_my_work.png",
            url: "https://yujenixprojects.gt.tc"
        },
        testJS: {
            desc: {
                en: "Testing JS site.",
                ru: "Тестирование сайта на JavaScript.",
                ua: "Тестування JS сайту.",
                pl: "Testowanie witryny JS."
            },
            tech: "JavaScript, HTML, CSS",
            img: "./image/preview_js.png",
            url: "https://mpmotorobot.github.io/testingJS/"
        },
        testJSLS: {
            desc: {
                en: "Testing Local Storage in JS site.",
                ru: "Тестирование локального хранилища в JavaScript-файле.",
                ua: "Тестування локального сховища на JS-сайті.",
                pl: "Testowanie pamięci lokalnej w witrynie JS."
            },
            tech: "JavaScript, HTML, CSS",
            img: "./image/preview_js_ls.png",
            url: "https://mpmotorobot.github.io/testingLocalStorage/"
        }
    };




    const links = document.querySelectorAll(".link_site");
    const modal = document.getElementById("modal");
    const modalClose = document.getElementById("modal-close");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalTech = document.getElementById("modal-tech");
    const modalImg = document.getElementById("modal-img");
    const modalLink = document.getElementById("modal-link");

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            const key = link.dataset.i18n;
            const project = projectData[key];
            const currentLang = localStorage.getItem("language") || "en";

            if(project){
                modalTitle.textContent = link.textContent;
                modalDesc.textContent = project.desc[currentLang];
                modalTech.textContent = project.tech;
                modalImg.src = project.img;
                modalLink.href = project.url;
                modal.style.display = "flex";

                setTimeout(() => {
                    modal.style.opacity = "1";
                }, 10);
            }
        });
    });

    modalClose.addEventListener("click", () => {
        modal.style.opacity = "0";

        setTimeout(() => {
            modal.style.display = "none";
        }, 300);
    });
    window.addEventListener("click", (e) => {
        if(e.target === modal) {
            modal.style.opacity = "0";

            setTimeout(() => {
                modal.style.display = "none";
            }, 300)
        }
    })
});
