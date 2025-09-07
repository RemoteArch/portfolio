var cv = {
    nom : "RemoteArch",
    posts:["Web Developpeur" , "Linux System Architect" , "Backend Developpeur" ],
    profile:{
        url:"favicon.png",
        dateNais:"4 Aout 2002",
        phone:"+237672849066",
        city:"Douala cameroun",
        email:"arcelkenmoe@gmail.com",
        description:"Développeur expérimenté et passionné, avec un intérêt prononcé pour le développement logiciel et l'intelligence artificielle. Grâce à une maîtrise approfondie des concepts fondamentaux et à leur application concrète dans divers projets, j'ai développé une expertise solide dans ces domaines. Fort de mon expérience en Python, Angular, HTML, CSS, Tailwind, Java et C++, je me distingue par ma capacité à concevoir et mettre en œuvre des algorithmes permettant de résoudre des problèmes concrets dans l'industrie. Mon objectif est de créer des solutions innovantes et performantes adaptées aux enjeux du monde réel.",
    },
    interests:[
        {nom:"Software Development" , icon:"ri-global-line" , color:"#ffbb2c"},
        {nom:"Machine Learning" , icon:"ri-database-2-line" , color:"#5578ff"},
        {nom:"Computer Vision" , icon:"ri-camera-3-line" , color:"#e80368"},
        {nom:"Natural Language Processing" , icon:"ri-english-input" , color:"#1c7d32"},
        {nom:"Software Engineering" , icon:"ri-code-s-slash-fill" , color:"#28a745"},
        {nom:"Visualization" , icon:"ri-bar-chart-box-line" , color:"#f1081f"},
        {nom:"Algorithms" , icon:"ri-file-list-3-line" , color:"#47aeff"},
        {nom:"Image Processing" , icon:"ri-image-line" , color:"#ffc107"},
    ],
    education:[
        {img:"assets/img/education/logoiug.png" , titre:"BTS en TELECOMMUNICATION" , dateDebut:"Octobre 2022" , dateFin:"Juin 2023" , cours:["Traitement de signal" ,"transmission numerique","Transmission analogique"]},
        {img:"assets/img/education/logoiuc.png" , titre:"Licence en GENIE LOGICIEL" , dateDebut:"octobre 2023" , dateFin:"juin 2024" , cours:["Ingenierie Logiciel" ,"Technologie Web","Gestion de projets"]},
    ],
    certificate:[
        // {img:"assets/img/certification/stanford.jpg" , titre:"Machine Learning" , url:""},
    ],
    experience:[
        {entreprise:"PROTON " , url:"https://remotearch.free.nf/proton" , dateDebut:"Janvier 2023" , dateFin:"Avril 2023" , titre:"Stagiaire" , taches:["mise en place du reseau local de l'entreprise","installation des camera des video surveillance"]},
    ],
    skill:[
        {titre:"Languages and Databases" , imgs:[
            "https://www.vectorlogo.zone/logos/python/python-horizontal.svg",
            "https://www.vectorlogo.zone/logos/java/java-horizontal.svg",
            "https://www.vectorlogo.zone/logos/w3_html5/w3_html5-ar21.svg",
            "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
            "https://www.vectorlogo.zone/logos/mysql/mysql-horizontal.svg",
        ]},
        {titre:"Frameworks" , imgs:[
            "https://www.vectorlogo.zone/logos/pocoo_flask/pocoo_flask-ar21.svg",
            "https://www.vectorlogo.zone/logos/djangoproject/djangoproject-ar21.svg",
            "https://www.vectorlogo.zone/logos/nodejs/nodejs-horizontal.svg",
            "https://www.vectorlogo.zone/logos/tensorflow/tensorflow-ar21.svg",
            "https://www.vectorlogo.zone/logos/pytorch/pytorch-ar21.svg",
            "https://www.vectorlogo.zone/logos/opencv/opencv-ar21.svg",
        ]},
        {titre:"Tools" , imgs:[
            "https://www.vectorlogo.zone/logos/git-scm/git-scm-ar21.svg",
            "https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-ar21.svg",
            "https://www.vectorlogo.zone/logos/google_cloud/google_cloud-ar21.svg",
            "https://www.vectorlogo.zone/logos/jupyter/jupyter-ar21.svg"
        ]}
    ],
    project:[
        {titre:"Proton Mobile App" , img:"assets/img/project/proton.png" , url:"https://remotearch.free.nf/proton"},
        {titre:"NGUEME " , img:"assets/img/project/ngueme.png" , url:"https://remotearch.free.nf/ngueme/login.html"},
        {titre:"VIDRESSING " , img:"assets/img/project/vidressing.png" , url:"https://vidressing-5f95f.web.app/"},
        {titre:"TCS BUSSINESS SHOP" , img:"assets/img/project/tcs.png" , url:"https://tcs-business-tech.web.app"},
        {titre:"LEARN GENUIS" , img:"assets/img/project/learngenuis.png" , url:"https://remotearch.free.nf/learnGenuis"},
        {titre:"BEST DOWNLOAD YOUTUBE VIDEO" , img:"assets/img/project/bdyv.png" , url:"https://remotearch.free.nf/bdyv"},
        {titre:"STUDENT SPACE" , img:"assets/img/project/studentspace.png" , url:"https://studentspace-c4b63.web.app/"},
    ],
    url:"./assets/doc/cv.pdf",
    socials:{
        linkedin:"https://www.linkedin.com/in/arcel-kenmoe-4a1534275",
        github:"https://www.github.com/remotearch",
        gmail:"mailto:arcelkenmoe@gmail.com"
    }
}

function setPost(posts){
    new Typed('.typing',{
        strings: posts,
        loop: true,
        typeSpeed: 65,
        backSpeed: 65
    });
}

function setInterest(interest){
    let ints = document.querySelector("#interestList")
    let int = document.querySelector("#interestItem")
    for(let inter of interest){
        let tempInt = int.cloneNode(true)
        tempInt.classList.remove("hidden")
        tempInt.querySelector("h3").textContent = inter.nom
        tempInt.querySelector("i").classList.add(inter.icon)
        tempInt.querySelector("i").style.color = inter.color
        ints.appendChild(tempInt)
    }
}

function setEducation(education){
    let ints = document.querySelector("#educationList")
    let int = document.querySelector("#educationItem")
    for(let educ of education){
        let tempInt = int.cloneNode(true)
        tempInt.classList.remove("hidden")
        tempInt.style.display = "inline-block"
        tempInt.querySelector("img").setAttribute("src",educ.img)
        tempInt.querySelector("em").textContent = educ.titre
        tempInt.querySelector("#dateDebut").textContent = educ.dateDebut
        tempInt.querySelector("#dateFin").textContent = educ.dateFin
        let ulc = tempInt.querySelector("ul")
        for(let cour of educ.cours){
            let lic = document.createElement("li")
            lic.textContent = cour
            ulc.appendChild(lic)
        }
        ints.appendChild(tempInt)
    }
}

function setCertificate(certificates){
    let ints = document.querySelector("#certificateList")
    let int = document.querySelector("#certificateItem")
    for(let cert of certificates){
        let tempInt = int.cloneNode(true)
        tempInt.classList.remove("hidden")
        tempInt.querySelector("img").setAttribute("src",cert.img)
        tempInt.querySelector("a").setAttribute("href",cert.url)
        tempInt.querySelector("h4").textContent = cert.titre
        ints.appendChild(tempInt)
    }
}

function setExperience(experience){
    let ints = document.querySelector("#experienceList")
    let int = document.querySelector("#experienceItem")
    for(let exp of experience){
        let tempInt = int.cloneNode(true)
        tempInt.classList.remove("hidden")
        tempInt.querySelector("a").setAttribute("href",exp.url)
        tempInt.querySelector("#entreprise").textContent = exp.entreprise
        tempInt.querySelector("#dateDebut").textContent = exp.dateDebut
        tempInt.querySelector("#dateFin").textContent = exp.dateFin
        tempInt.querySelector("em").textContent = exp.titre
        let ule = tempInt.querySelector("ul")
        for(let cour of exp.taches){
            let lie = document.createElement("li")
            lie.textContent = cour
            ule.appendChild(lie)
        }
        ints.appendChild(tempInt)
    } 
}


function setProject(projects){
    let ints = document.querySelector("#projectList")
    let int = document.querySelector("#projectItem")
    for(let proj of projects){
        let tempInt = int.cloneNode(true)
        tempInt.classList.remove("hidden")
        tempInt.querySelector("h4").textContent = proj.titre
        tempInt.querySelector("img").setAttribute("src" , proj.img)
        tempInt.querySelector("a").setAttribute("href" , proj.url)
        ints.appendChild(tempInt)
    }
}

function setSkill(skills){
    let ints = document.querySelector("#skillList")
    let int = document.querySelector("#skillItem")
    for(let skil of skills){
        let tempInt = int.cloneNode(true)
        tempInt.classList.remove("hidden")
        tempInt.querySelector("h4").textContent = skil.titre
        let skilimg = tempInt.querySelector("p")
        for(let img of skil.imgs){
            let lie = document.createElement("img")
            lie.setAttribute("src" , img)
            lie.style.maxHeight = "40px"
            lie.style.marginInline = "10px"
            skilimg.appendChild(lie)
        }
        ints.appendChild(tempInt)
    }
}

window.onload = ()=>{
    // set title 
    document.title = cv.nom+" portfolio"
    // set posts
    setPost(cv.posts)
    // set name
    document.querySelector("#nom").textContent = cv.nom
    // set google mail
    document.querySelectorAll("#google").forEach((el)=>{
        el.setAttribute("href" , cv.socials.gmail)
    })
    // set github url
    document.querySelectorAll("#github").forEach((el)=>{
        el.setAttribute("href" , cv.socials.github)
    })
    // set linkedin url
    document.querySelectorAll("#linkedin").forEach((el)=>{
        el.setAttribute("href" , cv.socials.linkedin)
    })
    // set cv url
    document.querySelector("#cvurl").setAttribute("href" , cv.url)
    // set profile url
    document.querySelector("#profileUrl").setAttribute("src" , cv.profile.url)
    // set description
    document.querySelector("#profileDescription").textContent = cv.profile.description
    // set date naissance
    document.querySelector("#profileDateNais").textContent = cv.profile.dateNais
    // set profile phone
    document.querySelectorAll("#profilePhone").forEach((el)=>{
        el.textContent = cv.profile.phone
    })
    // set profile city
    document.querySelectorAll("#profileCity").forEach((el)=>{
        el.textContent = cv.profile.city
    })
    // set profile email
    document.querySelectorAll("#profileEmail").forEach((el)=>{
        el.textContent = cv.profile.email
    })
    // set interest
    setInterest(cv.interests)
    // set education
    setEducation(cv.education)
    // set certificate 
    setCertificate(cv.certificate)
    // set experience
    setExperience(cv.experience)
    // set projects
    setProject(cv.project)
    // set Skill
    setSkill(cv.skill)

}