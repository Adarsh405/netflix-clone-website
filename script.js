//footer section
let questionsContainerEl = document.getElementById("questionsContainer");
let questionsList = [{
        questionName: "What is Netflix?",
        questionDescription: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.",
        additionalInfo: "You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!",
        qId: 1,
        is_clicked: false
    },
    {
        questionName: "How much does Netflix cost?",
        questionDescription: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
        additionalInfo: "",
        qId: 2,
        is_clicked: false

    },

    {
        questionName: "Where can I watch?",
        questionDescription: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.",
        additionalInfo: "You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.",
        qId: 3,
        is_clicked: false
    },
    {
        questionName: "How do I cancel?",
        questionDescription: "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
        additionalInfo: "",
        qId: 4,
        is_clicked: false
    },
    {
        questionName: "What can I watch on Netflix?",
        questionDescription: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
        additionalInfo: "",
        qId: 5,
        is_clicked: false
    },
    {
        questionName: "Is Netflix good for kids?",
        questionDescription: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.",
        additionalInfo: "Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.",
        qId: 6,
        is_clicked: false
    }
]

function createAndAppendQuestion(eachQuestion) {
    //question item
    let questionMainContainer = document.createElement("li");
    questionMainContainer.classList.add("question-main-container", "shadow-lg")
    questionMainContainer.id = eachQuestion.qId;
    //question container
    let questionCardContainer = document.createElement("div");
    questionCardContainer.classList.add("d-flex", "flex-row", "question-container", "p-3");

    //question name element
    let qNameEl = document.createElement("h1");
    qNameEl.textContent = eachQuestion.questionName;
    questionCardContainer.appendChild(qNameEl);

    //question icon
    let questionIconContainer = document.createElement("div");
    //questionIconContainer.id="icon"+eachQuestion.qId;
    questionIconContainer.classList.add("ml-auto")
    let qIconEl = document.createElement("i");
    qIconEl.id = "icon" + eachQuestion.qId;
    qIconEl.classList.add("fa-solid", "fa-plus");

    //appending elements
    questionIconContainer.appendChild(qIconEl);
    questionCardContainer.appendChild(questionIconContainer);
    questionMainContainer.appendChild(questionCardContainer);
    questionsContainerEl.appendChild(questionMainContainer);
    //description
    let Qitem = eachQuestion
    let descriptionContainerEl = document.createElement("div");
    descriptionContainerEl.classList.add("question-container", "des-margin", "d-none");
    let descriptionEl = document.createElement("p");
    descriptionEl.textContent = Qitem.questionDescription;
    let breakStatement = document.createElement("br");
    let additionalInfo = document.createElement("p");
    additionalInfo.textContent = Qitem.additionalInfo;
    descriptionContainerEl.appendChild(descriptionEl);
    descriptionContainerEl.appendChild(breakStatement);
    descriptionContainerEl.appendChild(additionalInfo);
    questionMainContainer.appendChild(descriptionContainerEl);


    questionMainContainer.addEventListener("click", function() {
        descriptionContainerEl.classList.toggle("d-none");
        qIconEl.classList.toggle("fa-plus");
        qIconEl.classList.toggle("fa-xmark");
    });


}

for (let eachQuestion of questionsList) {
    createAndAppendQuestion(eachQuestion);
}