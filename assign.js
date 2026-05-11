let form = document.getElementById('scoreForm');
let subjectsContainer = document.getElementById('subjectsContainer');
let addBtn = document.getElementById('addSubjectBtn');
let resultEl = document.getElementById('result');

let subjectCount = 4;

addBtn.addEventListener('click', function(){
    if(subjectCount >= 4){
        addBtn.disabled = true;
        return;
    }

    subjectCount++;

    let newRow = document.createElement('div');
    newRow.className = 'flex gap-4';

    newRow.innerHTML =
        '<input type="text" name="subject" class="flex-1 h-10 border-2 border-gray-400 rounded px-4 bg-white" placeholder="Subject name">' +
        '<input type="text" name="score" class="flex-1 h-10 border-2 border-gray-400 rounded px-4 bg-white" placeholder="Score 0-100">';

    subjectsContainer.appendChild(newRow);

    if(subjectCount === 4){
        addBtn.disabled = true;
    }
});

form.addEventListener('submit', function(e){
    e.preventDefault();

    resultEl.className = 'text-lg font-bold mt-4';
    resultEl.innerHTML = '';

    let scoreInputs = form.querySelectorAll('input[name="score"]');
    let subjectInputs = form.querySelectorAll('input[name="subject"]');

    let total = 0;
    let validCount = 0;
    let errors = "";

    for(let i = 0; i < scoreInputs.length; i++){
        let subjectName = subjectInputs[i].value.trim();
        if(subjectName === ""){
            subjectName = "Subject " + (i + 1);
        }

        let scoreVal = scoreInputs[i].value.trim();

        if(scoreVal === ""){
            errors = errors + subjectName + ": Please enter a score<br>";
        } else if(isNaN(scoreVal)){
            errors = errors + subjectName + ': "' + scoreVal + '" is not a number<br>';
        } else {
            let scoreNum = Number(scoreVal);

            if(scoreNum < 0){
                errors = errors + subjectName + ": Score cannot be negative<br>";
            } else if(scoreNum > 100){
                errors = errors + subjectName + ": Score cannot be above 100<br>";
            } else {
                total = total + scoreNum;
                validCount++;
            }
        }
    }

    if(errors!== ""){
        resultEl.innerHTML = errors;
        resultEl.classList.add('text-red-500');
        return;
    }

    if(validCount === 0){
        resultEl.innerHTML = 'Please enter at least one valid score';
        resultEl.classList.add('text-red-500');
        return;
    }

    let average = total / validCount;
    let grade = "";

    if(average >= 70 && average <= 100){
        grade = "A";
    } else if(average >= 60 && average < 70){
        grade = "B";
    } else if(average >= 50 && average < 60){
        grade = "C";
    } else if(average >= 45 && average < 50){
        grade = "D";
    } else if(average >= 40 && average < 45){
        grade = "E";
    } else {
        grade = "F";
    }

    let firstName = document.getElementById('firstName').value;
    let lastName = document.getElementById('lastName').value;

    resultEl.innerHTML = `Student: ${firstName} ${lastName}<br>Average Score: ${average.toFixed(2)}<br>Grade: <span class="text-2xl">${grade}</span>`;

    resultEl.classList.add('text-green-600');
});