window.PORTFOLIO_DATA = {
  "meta": {
    "defaultLang": "en",
    "availableLangs": ["pt", "en"]
  },

  "en": {
    "brandName": "Abdul Cadre",
    "brandLocation": "Mozambique",

    "nav": [
      { "id": "hero",      "label": "Home",      "icon": "house" },
      { "id": "about",     "label": "About", "icon": "user-round" },
      { "id": "skills",    "label": "Skills",    "icon": "layers" },
      { "id": "projects",  "label": "Projects",  "icon": "folder-git-2" },
      { "id": "reviews",   "label": "Reviews", "icon": "message-square-quote" },
      { "id": "education", "label": "Experience", "icon": "briefcase" },
      { "id": "contact",   "label": "Contact",   "icon": "mail" }
    ],

    "actions": {
      "contact": "Get in touch",
      "viewCV": "View CV",
      "cvUrl": "cv/"
    },

    "hero": {
      "name": "Abdul Cadre",
      "subtitle": "Front-end and Back-end Developer",
      "inspector": {
        "location": "Moçambique",
        "email": "abdullcadre@gmail.com",
        "stack": ["Laravel", "Python FastAPI", ".NET", "UI/UX", "Figma", "GitHub"],
        "university": "Licungo University",
        "year": "2021"
      }
    },

    "about": {
      "title": "About Me",
      "photoAlt": "Illustration of Abdul Cadre",
      "text": [
        "I am a front-end and back-end developer and UI/UX designer, passionate about technology, about teaching and about turning challenges into practical solutions.",
        "I believe programming goes far beyond writing code: it means solving problems, working with people and creating value through technology.",
        "My focus is web development, with good UI/UX practices and clean code. I work well in a team, enjoy sharing what I know, and try to learn and improve every day."
      ],
      "cta": "Tell me about your project",
      "ctaUrl": "https://wa.me/258840122758?text=Hello%20Abdul%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk%20about%20a%20project."
    },

    "skills": {
      "title": "Skills & Specialties",
      "subtitle": "Competencies developed in academic and professional contexts.",
      "list": [
        {"icon": "smartphone", "tag": "Mobile", "title": "Mobile Dev", "description": "Mobile applications focused on usability and performance.", "certificate": {"image": "certificates/google-associate-android-developer-java-2019.jpg", "title": "Associate Android Developer (Java)", "issuer": "Google Developers", "date": "1 Aug 2019 – 1 Aug 2022"}},
        {"icon": "palette", "tag": "UI/UX", "title": "UI/UX", "description": "Clear, consistent interfaces designed around the user.", "certificate": {"image": "certificates/figma-ui-ux-design-essentials-udemy-2023.jpg", "title": "Figma UI UX Design Essentials", "issuer": "Udemy", "date": "11 Mar 2023"}},
        {"icon": "github", "tag": "Tools", "title": "GitHub", "description": "Version control with Git and collaboration on projects.", "certificate": {"image": "certificates/git-github-dio-2023.jpg", "title": "Introdução ao Git e ao GitHub", "issuer": "Digital Innovation One (DIO)", "date": "14 Nov 2023"}},
        {"icon": "square-kanban", "tag": "Scrum", "title": "Agile Projects", "description": "Agile project management with Scrum.", "certificate": {"image": "certificates/scrum-projectos-ageis-dio-2022.jpg", "title": "Projetos ágeis com SCRUM", "issuer": "Digital Innovation One (DIO)", "date": "27 Aug 2022"}},
        {"icon": "code-xml", "tag": "Code", "title": "Java", "description": "Programming in Java.", "certificate": {"image": "certificates/java-introducao-sololearn-2023.jpg", "title": "Introduction to Java", "issuer": "Sololearn", "date": "10 Oct 2023"}},
        {"icon": "code-xml", "tag": "Code", "title": "C#", "description": "Programming in C#.", "certificate": {"image": "certificates/csharp-introducao-sololearn-2023.jpg", "title": "Introduction to C#", "issuer": "Sololearn", "date": "7 Aug 2023"}},
        {"icon": "code-xml", "tag": "Code", "title": "C", "description": "Programming knowledge in C."},
        {"icon": "image", "tag": "Design", "title": "Photoshop", "description": "Image editing and graphic design with Photoshop."},
        {"icon": "users", "tag": "Training", "title": "ICT Training", "description": "Training in information and communication technologies."},
        {"icon": "git-merge", "tag": "Software", "title": "Software Engineering", "description": "Planning, developing and maintaining software systems."},
        {"icon": "wrench", "tag": "Support", "title": "Maintenance", "description": "Diagnostics, repair and optimization of systems and equipment."}
      ]
    },

    "projects": {
      "title": "Selected Projects",
      "subtitle": "Mobile and full-stack applications, several of them published on Google Play.",
      "b4xLink": "View all my work",
      "b4xUrl": "https://www.b4x.com/android/forum/forums/share-your-creations.33/?starter_id=115614",
      "storeLink": "View my Google Play developer profile",
      "storeUrl": "https://play.google.com/store/apps/dev?id=8265678583658672495&hl=pt",
      "list": [
        { "icon": "store", "tag": "Sales", "title": "SalesPoint", "image": "img/projects/salespoint.webp", "description": "Point of sale for shops, bakeries and bottle stores: sales, stock, purchases, cash and reports. With a server or offline.", "tech": "Desktop, Android", "status": "New", "siteUrl": "salespoint/en/" },
        { "icon": "map-pin", "tag": "HR", "title": "Ponto Digital", "image": "img/projects/ponto-digital.webp", "description": "Employees clock in and log their breaks on the phone, and the manager follows the day on a dashboard. Built with Elshadai Software, in Brazil.", "tech": "Web", "status": "Client project" },
        { "icon": "files", "tag": "Documents", "title": "LoteDoc", "image": "img/projects/lotedoc.webp", "description": "Creates certificates, letters and invitations in bulk from a template and an Excel list.", "tech": "Desktop, Android", "status": "New", "siteUrl": "lotedoc/en/" },
        { "icon": "tv", "tag": "Utilities", "title": "Smart TV Remote", "image": "img/projects/smart-tv-remote.webp", "description": "Turns your phone into the remote of an Android TV: touchpad, keyboard, files, TV screen and marquee.", "tech": "Android", "status": "New", "siteUrl": "smarttvremote/en/" },
        { "icon": "graduation-cap", "tag": "Education", "title": "ABCMOZ", "image": "img/projects/abc-moz.webp", "description": "Children learn by playing: letters, numbers, games and the culture of Mozambique. Offline, with no ads.", "tech": "Android", "status": "New", "siteUrl": "abcmoz/en/" },
        { "icon": "message-square", "tag": "Lifestyle", "title": "Quotey", "image": "img/projects/quotey.webp", "description": "Turns sentences and code into images ready to share. Works offline.", "tech": "Android", "status": "New", "siteUrl": "quotey/en/" }
      ]
    },

    "reviews": {
      "title": "What Developers Say",
      "subtitle": "Comments on my UI kits, by members of the B4X forum.",
      "readLabel": "Read on the forum",
      "list": [
        { "text": "Come on man, how on earth you make such beautiful designs !! Really great talent you have.", "name": "AnandGupta", "role": "Expert", "date": "Feb 2024", "url": "https://www.b4x.com/android/forum/threads/b4a-2-ui-kit.159124/post-977013" },
        { "text": "What can I say other than absolutely gorgeous! This why UX designer is a job in its own right.", "name": "Unobtainius", "role": "Active member", "date": "Feb 2024", "url": "https://www.b4x.com/android/forum/threads/b4a-2-ui-kit.159124/post-977951" },
        { "text": "Very good templates.", "name": "Rubsanpe (Rubén)", "role": "Active member", "date": "Aug 2022", "url": "https://www.b4x.com/android/forum/threads/b4a-ui-kits.139774/post-901416" },
        { "text": "Amazing !!!! Fantastic again ! I sent payment for both.", "name": "Leandro Vaufran Stievano", "role": "Member", "date": "Feb 2024", "url": "https://www.b4x.com/android/forum/threads/b4a-2-ui-kit.159124/post-977689" },
        { "text": "Great work done @Abdull Cadre. I just love the layouts.", "name": "ProjectGroup19", "role": "Active member", "date": "Aug 2023", "url": "https://www.b4x.com/android/forum/threads/b4a-ui-kits.139774/post-947601" }
      ]
    },

    "education": {
      "title": "Experience & Education",
      "cvLink": "See the full CV",
      "list": [
        { "year": "2026", "level": "Software Developer and Support Officer", "description": "Africa Technology Operations and Maintenance (ATOM), since September" },
        { "year": "2026", "level": "Assistant Lecturer", "description": "Save University, Chongoene, since August" },
        { "year": "2022", "level": "Android Developer", "description": "2ibi, Beira" },
        { "year": "2021", "level": "BSc in Computer Science", "description": "Licungo University, Beira. Final grade 14/20" }
      ]
    },

    "contact": {
      "title": "Get in Touch",
      "subtitle": "",
      "items": [
        { "icon": "mail",  "label": "Email",     "value": "abdullcadre@gmail.com", "url": "mailto:abdullcadre@gmail.com" },
        { "icon": "phone", "label": "WhatsApp",  "value": "+258 84 012 2758",      "url": "https://wa.me/258840122758" },
        { "icon": "phone", "label": "Phone",     "value": "+258 86 812 2758",      "url": "tel:+258868122758" }
      ],
      "socials": [
        { "icon": "linkedin",  "label": "LinkedIn",  "url": "https://www.linkedin.com/in/abdullcadre/" },
        { "icon": "facebook",  "label": "Facebook",  "url": "https://www.facebook.com/abdulllcadre" },
        { "icon": "instagram", "label": "Instagram", "url": "https://www.instagram.com/abdulllcadre/" },
        { "icon": "code-xml",    "label": "Forum", "url": "https://www.b4x.com/android/forum/forums/share-your-creations.33/?starter_id=115614" }
      ]
    },

    "footer": {
      "rights": "All rights reserved",
      "tag": "Front-end, back-end, mobile"
    }
  },

  "pt": {
    "brandName": "Abdul Cadre",
    "brandLocation": "Moçambique",

    "nav": [
      { "id": "hero",      "label": "Início",       "icon": "house" },
      { "id": "about",     "label": "Sobre", "icon": "user-round" },
      { "id": "skills",    "label": "Competências", "icon": "layers" },
      { "id": "projects",  "label": "Projectos",     "icon": "folder-git-2" },
      { "id": "reviews",   "label": "Testemunhos", "icon": "message-square-quote" },
      { "id": "education", "label": "Experiência", "icon": "briefcase" },
      { "id": "contact",   "label": "Contacto",     "icon": "mail" }
    ],

    "actions": {
      "contact": "Entrar em contacto",
      "viewCV": "Ver CV",
      "cvUrl": "cv/"
    },

    "hero": {
      "name": "Abdul Cadre",
      "subtitle": "Programador Front-end e Back-end",
      "inspector": {
        "location": "Moçambique",
        "email": "abdullcadre@gmail.com",
        "stack": ["Laravel", "Python FastAPI", ".NET", "UI/UX", "Figma", "GitHub"],
        "university": "Universidade Licungo",
        "year": "2021"
      }
    },

    "about": {
      "title": "Sobre mim",
      "photoAlt": "Ilustração de Abdul Cadre",
      "text": [
        "Sou programador front-end e back-end e designer UI/UX, apaixonado por tecnologia, por ensinar e por transformar desafios em soluções práticas.",
        "Acredito que programar vai muito além de escrever código: é resolver problemas, colaborar com pessoas e criar valor através da tecnologia.",
        "O meu foco é o desenvolvimento web, com boas práticas de UI/UX e código limpo. Trabalho bem em equipa, gosto de partilhar o que sei e procuro aprender e melhorar todos os dias."
      ],
      "cta": "Fale-me do seu projecto",
      "ctaUrl": "https://wa.me/258840122758?text=Ol%C3%A1%20Abdul%2C%20vi%20o%20seu%20portf%C3%B3lio%20e%20gostava%20de%20falar%20sobre%20um%20projecto."
    },

    "skills": {
      "title": "Especialidades",
      "subtitle": "Competências desenvolvidas em contextos académicos e profissionais.",
      "list": [
        {"icon": "smartphone", "tag": "Mobile", "title": "Mobile Dev", "description": "Aplicações móveis com foco em usabilidade e desempenho.", "certificate": {"image": "certificates/google-associate-android-developer-java-2019.jpg", "title": "Associate Android Developer (Java)", "issuer": "Google Developers", "date": "01/08/2019 – 01/08/2022"}},
        {"icon": "palette", "tag": "UI/UX", "title": "UI/UX", "description": "Interfaces claras e consistentes, pensadas para o utilizador.", "certificate": {"image": "certificates/figma-ui-ux-design-essentials-udemy-2023.jpg", "title": "Figma UI UX Design Essentials", "issuer": "Udemy", "date": "11/03/2023"}},
        {"icon": "github", "tag": "Ferramentas", "title": "GitHub", "description": "Controlo de versões com Git e colaboração em projectos.", "certificate": {"image": "certificates/git-github-dio-2023.jpg", "title": "Introdução ao Git e ao GitHub", "issuer": "Digital Innovation One (DIO)", "date": "14/11/2023"}},
        {"icon": "square-kanban", "tag": "Scrum", "title": "Projectos Ágeis", "description": "Gestão ágil de projectos com Scrum.", "certificate": {"image": "certificates/scrum-projectos-ageis-dio-2022.jpg", "title": "Projetos ágeis com SCRUM", "issuer": "Digital Innovation One (DIO)", "date": "27/08/2022"}},
        {"icon": "code-xml", "tag": "Código", "title": "Java", "description": "Programação em Java.", "certificate": {"image": "certificates/java-introducao-sololearn-2023.jpg", "title": "Introduction to Java", "issuer": "Sololearn", "date": "10/10/2023"}},
        {"icon": "code-xml", "tag": "Código", "title": "C#", "description": "Programação em C#.", "certificate": {"image": "certificates/csharp-introducao-sololearn-2023.jpg", "title": "Introduction to C#", "issuer": "Sololearn", "date": "07/08/2023"}},
        {"icon": "code-xml", "tag": "Código", "title": "C", "description": "Conhecimentos de programação em C."},
        {"icon": "image", "tag": "Design", "title": "Photoshop", "description": "Edição de imagem e design gráfico com Photoshop."},
        {"icon": "users", "tag": "Formação", "title": "Formação em TIC", "description": "Formação em tecnologias de informação e comunicação."},
        {"icon": "git-merge", "tag": "Software", "title": "Engenharia de Software", "description": "Planeamento, desenvolvimento e manutenção de sistemas de software."},
        {"icon": "wrench", "tag": "Suporte", "title": "Manutenção", "description": "Diagnóstico, reparação e optimização de sistemas e equipamentos."}
      ]
    },

    "projects": {
      "title": "Projectos Seleccionados",
      "subtitle": "Aplicações móveis e web, várias delas publicadas na Google Play.",
      "b4xLink": "Ver todos os trabalhos",
      "b4xUrl": "https://www.b4x.com/android/forum/forums/share-your-creations.33/?starter_id=115614",
      "storeLink": "Ver o meu perfil de programador na Google Play",
      "storeUrl": "https://play.google.com/store/apps/dev?id=8265678583658672495&hl=pt",
      "list": [
        { "icon": "store", "tag": "Vendas", "title": "SalesPoint", "image": "img/projects/salespoint.webp", "description": "Ponto de venda para lojas, padarias e bottle stores: vendas, stock, compras, caixa e relatórios. Com servidor ou offline.", "tech": "Desktop, Android", "status": "Novo", "siteUrl": "salespoint/" },
        { "icon": "map-pin", "tag": "Recursos humanos", "title": "Ponto Digital", "image": "img/projects/ponto-digital.webp", "description": "Os funcionários marcam a entrada e os intervalos no telemóvel, e o gestor acompanha o dia num painel. Feito com a Elshadai Software, no Brasil.", "tech": "Web", "status": "Projecto de cliente" },
        { "icon": "files", "tag": "Documentos", "title": "LoteDoc", "image": "img/projects/lotedoc.webp", "description": "Cria certificados, cartas e convites em lote, a partir de um modelo e de uma lista em Excel.", "tech": "Desktop, Android", "status": "Novo", "siteUrl": "lotedoc/" },
        { "icon": "tv", "tag": "Utilitários", "title": "Smart TV Remote", "image": "img/projects/smart-tv-remote.webp", "description": "Transforma o telemóvel no comando de uma TV Android: touchpad, teclado, ficheiros, ecrã da TV e letreiro.", "tech": "Android", "status": "Novo", "siteUrl": "smarttvremote/" },
        { "icon": "graduation-cap", "tag": "Educação", "title": "ABCMOZ", "image": "img/projects/abc-moz.webp", "description": "As crianças aprendem a brincar: letras, números, jogos e a cultura de Moçambique. Sem internet e sem anúncios.", "tech": "Android", "status": "Novo", "siteUrl": "abcmoz/" },
        { "icon": "message-square", "tag": "Lazer", "title": "Quotey", "image": "img/projects/quotey.webp", "description": "Transforma frases e código em imagens prontas a partilhar. Funciona sem internet.", "tech": "Android", "status": "Novo", "siteUrl": "quotey/" }
      ]
    },

    "reviews": {
      "title": "O que dizem outros programadores",
      "subtitle": "Comentários aos meus kits de interface, de membros do fórum B4X. No inglês original.",
      "readLabel": "Ler no fórum",
      "list": [
        { "text": "Come on man, how on earth you make such beautiful designs !! Really great talent you have.", "name": "AnandGupta", "role": "Perito", "date": "Fev. 2024", "url": "https://www.b4x.com/android/forum/threads/b4a-2-ui-kit.159124/post-977013" },
        { "text": "What can I say other than absolutely gorgeous! This why UX designer is a job in its own right.", "name": "Unobtainius", "role": "Membro activo", "date": "Fev. 2024", "url": "https://www.b4x.com/android/forum/threads/b4a-2-ui-kit.159124/post-977951" },
        { "text": "Very good templates.", "name": "Rubsanpe (Rubén)", "role": "Membro activo", "date": "Ago. 2022", "url": "https://www.b4x.com/android/forum/threads/b4a-ui-kits.139774/post-901416" },
        { "text": "Amazing !!!! Fantastic again ! I sent payment for both.", "name": "Leandro Vaufran Stievano", "role": "Membro", "date": "Fev. 2024", "url": "https://www.b4x.com/android/forum/threads/b4a-2-ui-kit.159124/post-977689" },
        { "text": "Great work done @Abdull Cadre. I just love the layouts.", "name": "ProjectGroup19", "role": "Membro activo", "date": "Ago. 2023", "url": "https://www.b4x.com/android/forum/threads/b4a-ui-kits.139774/post-947601" }
      ]
    },

    "education": {
      "title": "Experiência e Formação",
      "cvLink": "Ver o CV completo",
      "list": [
        { "year": "2026", "level": "Programador e Técnico de Suporte de Software", "description": "Africa Technology Operations and Maintenance (ATOM), desde Setembro" },
        { "year": "2026", "level": "Assistente Universitário", "description": "Universidade Save, Chongoene, desde Agosto" },
        { "year": "2022", "level": "Programador Android", "description": "2ibi, Beira" },
        { "year": "2021", "level": "Licenciatura em Informática", "description": "Universidade Licungo, Beira. Nota final: 14 valores" }
      ]
    },

    "contact": {
      "title": "Entrar em Contacto",
      "subtitle": "",
      "items": [
        { "icon": "mail",  "label": "Email",     "value": "abdullcadre@gmail.com", "url": "mailto:abdullcadre@gmail.com" },
        { "icon": "phone", "label": "WhatsApp",  "value": "+258 84 012 2758",      "url": "https://wa.me/258840122758" },
        { "icon": "phone", "label": "Telefone",  "value": "+258 86 812 2758",      "url": "tel:+258868122758" }
      ],
      "socials": [
        { "icon": "linkedin",  "label": "LinkedIn",  "url": "https://www.linkedin.com/in/abdullcadre/" },
        { "icon": "facebook",  "label": "Facebook",  "url": "https://www.facebook.com/abdulllcadre" },
        { "icon": "instagram", "label": "Instagram", "url": "https://www.instagram.com/abdulllcadre/" },
        { "icon": "code-xml",    "label": "Fórum", "url": "https://www.b4x.com/android/forum/forums/share-your-creations.33/?starter_id=115614" }
      ]
    },

    "footer": {
      "rights": "Todos os direitos reservados",
      "tag": "Front-end, back-end, mobile"
    }
  }
};
