document.addEventListener('DOMContentLoaded', () => {
    const questionText = document.getElementById('questionText');
    const optionButtons = document.querySelectorAll('.option-btn');
    const nextButton = document.getElementById('nextBtn');
    const qnoText = document.getElementById('questionNumber');

    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    const difficulty = params.get('difficulty');
    const amount = params.get('amount') || 5;

    let query = `amount=${amount}&type=multiple`;
    if (category) query += `&category=${category}`;
    if (difficulty) query += `&difficulty=${difficulty}`;
    const API_URL = `https://opentdb.com/api.php?${query}`;

    let questions = [];
    let current = 0;
    let score = 0;

    loadQuiz();

    async function loadQuiz() {
        const res = await fetch(API_URL);
        const data = await res.json();
        questions = data.results;
        renderQuestion();
    }

    function renderQuestion() {
        const q = questions[current];
        const options = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);

        nextButton.disabled = true;
        nextButton.classList.add('disabled');

        qnoText.textContent = `Question ${current+1} of ${questions.length}`;
        questionText.innerHTML = decode(q.question);

        optionButtons.forEach((btn,i)=>{
            btn.textContent = decode(options[i]);
            btn.classList.remove('correct','wrong','disabled','selected');
            btn.disabled = false;
            btn.onclick = checkAnswer;
        });
    }

    function checkAnswer(e){
        const selected = e.target;
        const correct = decode(questions[current].correct_answer);

        optionButtons.forEach(btn=>btn.classList.remove("selected"));
        selected.classList.add("selected");

        if(selected.textContent === correct){
            selected.classList.add('correct');
            score++;
        }else{
            selected.classList.add('wrong');
            optionButtons.forEach(btn=>{
                if(btn.textContent === correct) btn.classList.add('correct');
            });
        }

        optionButtons.forEach(btn=>{
            btn.disabled = true;
            btn.classList.add('disabled');
        });

        nextButton.disabled = false;
        nextButton.classList.remove('disabled');
    }

    nextButton.addEventListener('click',()=>{
        current++;
        if(current < questions.length){
            renderQuestion();
        }else{
            location.href = `result.html?score=${score}&total=${questions.length}`;
        }
    });

    function decode(html){
        const txt = document.createElement('textarea');
        txt.innerHTML = html;
        return txt.value;
    }
});
