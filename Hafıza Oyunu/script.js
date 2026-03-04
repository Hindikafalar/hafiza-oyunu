let combinedNumbers = ''; // combinedNumbers değişkenini global scope'ta tanımlayın
let brokenHearts = 0;
let trueNumber = 0;
let time = 2000;
let digitCount = 3; // Başlangıç hane sayısı

function getRandomNumber() {
    return Math.floor(Math.random() * 10);
}

let hideTimeoutId;

function populateNumbers() {
    const numberElements = document.querySelectorAll('.number');
    combinedNumbers = '';
    
    // Önceki timer'ı iptal et
    if (hideTimeoutId) {
        clearTimeout(hideTimeoutId);
    }

    numberElements.forEach((element, index) => {
        if (index < digitCount) {
            const randomNumber = getRandomNumber();
            element.textContent = randomNumber;
            combinedNumbers += randomNumber;
        } else {
            element.textContent = "•";
        }
    });

    hideTimeoutId = setTimeout(() => {
        numberElements.forEach((element, index) => {
            if (index < digitCount) {
                element.textContent = "•";
            }
        });
    }, time);
}


// Sayfa ve tüm içerikler yüklendiğinde populateNumbers fonksiyonunu çağır
document.addEventListener('DOMContentLoaded', () => {
    populateNumbers();
});

function kontrolEt() {
    var inputValue = document.getElementById("input").value;
    var inputField = document.getElementById("input");
    var heart1 = document.getElementById("heart1"), heart2 = document.getElementById("heart2"), heart3 = document.getElementById("heart3");
    var shatter = document.getElementById("shatter");
    var correct = document.getElementById("correct");
    var numberArea = document.getElementById("numberArea");
    var loseBox = document.getElementById("loseBox"), arkaplan = document.getElementById("arkaplan"), winBox = document.getElementById("winBox");
    var number4 = document.getElementById("number4"), number5 = document.getElementById("number5");
    var trueNumDiv = document.getElementById("trueNumber");
    var puan = document.getElementById("puan"), puan2 = document.getElementById("puan2");
    var hearts2 = document.getElementById("hearts2");

    if (inputValue == combinedNumbers) {        
        correct.play();
        inputField.value = "";
        trueNumber++;
        trueNumDiv.textContent = trueNumber;
        time = time - 20;

        if (trueNumber == 6) {
            numberArea.style.paddingLeft = "140px";
            number4.style.opacity = "1";
            trueNumDiv.style.color = "yellow";
            time = time - 500;
            digitCount = 4; // Hane sayısını 4'e çıkar
        } else if (trueNumber == 10){
            numberArea.style.paddingLeft = "70px";
            number5.style.opacity = "1";
            trueNumDiv.style.color = "orange";
            time = time - 500;
            digitCount = 5; // Hane sayısını 5'e çıkar
        } else if (trueNumber == 13) {
            trueNumDiv.style.color = "red";
            time = time - 300;
        } else if (trueNumber == 16) {
            trueNumDiv.style.color = "green";
            puan2.style.color = "green";
            puan2.style.fontWeight = "bold";
            puan2.textContent = "Puanınız: " + trueNumber + " / 16";
            hearts2.textContent = "Kaybettiğiniz kalpler: " + brokenHearts + " / 3";
            winBox.style.display = "block";
            winBox.style.opacity = 1;
        }
    } else {
        shatter.play();
        time = time + 150;
        inputValue.value = "";
        if (brokenHearts == 0) {
            heart3.style.background = "url('kırık.png') no-repeat";
            heart3.style.backgroundSize = "contain";
            brokenHearts++;
            arkaplan.style.filter = "blur(35px)";
        } else if (brokenHearts == 1) {
            heart2.style.background = "url('kırık.png') no-repeat";
            heart2.style.backgroundSize = "contain";
            brokenHearts++;
            arkaplan.style.filter = "blur(75px)";
        } else if (brokenHearts == 2) {
            heart1.style.background = "url('kırık.png') no-repeat";
            heart1.style.backgroundSize = "contain";
            brokenHearts++;
            loseBox.style.display = "block";
            loseBox.style.opacity = 1;
            puan.textContent = "Puanınız: " + trueNumber + " / 16";
            arkaplan.style.filter = "blur(150px)";
        }
    }

    populateNumbers(); // Yeni soru oluşturmak için populateNumbers'ı tekrar çağır
}

document.getElementById("input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        kontrolEt();
    }
});

function restartGame() {
    // Sayfayı yeniden yükle
    location.reload();
}
