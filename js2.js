let rageValue = (Math.random() * 100).toFixed(2); //loading trap value, hidden from player
let currentDisplayValue = 0.00; //loading yaha se start hoga, aur rageValue pe rukna hai
let alarmCount = 0;
const totalAlarmsNeeded = 10; // Adjust number of circles if needed
let timerInterval; // Variable to hold the timer reference

// 1. Intro -> Landing
// 1. Intro -> Landing
function startLandingSequence() {
    const planet = document.querySelector('.planet');
    const introCard = document.querySelector('.intro-card');
    
    // Trigger the massive zoom
    planet.classList.add('planet-zoom');
    
    // Fade out the UI immediately so you just see the planet
    introCard.style.opacity = '0';
    introCard.style.transition = 'opacity 0.5s ease';
    
    // WAIT longer (2.5 seconds) to let the zoom animation play out
    // This sells the effect of "crashing" into the surface
    setTimeout(() => {
        document.getElementById('intro-screen').style.display = 'none';
        document.getElementById('loading-container').style.display = 'flex';
        startLoading();
    }, 2500); 
}

// 2. The Trap (Loading)
function startLoading() {
    const loadingText = document.getElementById('loading-text');
    

    let loadInterval = setInterval(() => {
        let increment = Math.random() * 2.5; 
        currentDisplayValue += increment;
        
        if (currentDisplayValue >= parseFloat(rageValue)) {
            // Stoping at the Trap Value
            loadingText.innerText = `${rageValue}%`;
            clearInterval(loadInterval);
            
            // loading value 3 seconds ke lliye display hoga then the circle thing
            setTimeout(() => {
                triggerEmergency();
            }, 3000);
        } else {
            loadingText.innerText = `${currentDisplayValue.toFixed(2)}%`;
        }
    }, 50);
}



// 3. The Emergency (Distraction)
function triggerEmergency() {
    document.getElementById('loading-container').style.display = 'none';
    document.getElementById('alarm-overlay').style.display = 'block';
    
    // Add chaos class
    document.body.classList.add('alarm-state');

    // 1. Divide rageValue by 10
    let calcValue = parseFloat(rageValue) / 10;
    
    // 2. Determine Time Limit (0-5 -> 5s, >5 -> 8s)
    let timeLimit = (calcValue >= 0 && calcValue <= 5) ? 8 : 10;
    
    // 3. Start the Countdown
    startTimer(timeLimit);
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    spawnAlarmNode();
}

function startTimer(seconds) {
    const display = document.getElementById('countdown-display');
    let remainingTime = seconds;
    
    display.innerText = remainingTime.toFixed(1);

    timerInterval = setInterval(() => {
        remainingTime -= 0.1;
        display.innerText = remainingTime.toFixed(1);
        
        // GAME OVER CONDITION
        if (remainingTime <= 0) {
            clearInterval(timerInterval);
            display.innerText = "0.0";
            alert("SYSTEM FAILURE: IMPACT IMMINENT.\n\nYou were too slow!");
            location.reload(); // again level 1 pe le jao, ya reload karo
        }
    }, 100);
}



function spawnAlarmNode() {
    if (alarmCount >= totalAlarmsNeeded) {
        stabilizeShip();
        return;
    }

    const node = document.createElement('div');
    node.className = 'alarm-node';
    node.innerText = "TAP!";
    
    const maxX = window.innerWidth - 90;
    const maxY = window.innerHeight - 90;
    
    // Ensure min coordinates are at least 10px
    const randomX = Math.max(10, Math.floor(Math.random() * maxX));
    const randomY = Math.max(10, Math.floor(Math.random() * maxY));

    node.style.left = `${randomX}px`;
    node.style.top = `${randomY}px`;

    // Use 'pointerdown' for faster reaction on mobile than 'click'
    node.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        
        // Visual feedback
        node.style.transform = "scale(1.2)";
        node.style.backgroundColor = "#fff";
        
        setTimeout(() => {
            node.remove();
            alarmCount++;
            if (navigator.vibrate) navigator.vibrate(50); // Haptic feedback
            spawnAlarmNode();
        }, 50);
    });

    document.body.appendChild(node);
}

// 4. Verification
function stabilizeShip() {
    // Stop the timer immediately!
    clearInterval(timerInterval);
    
    document.body.classList.remove('alarm-state');
    document.getElementById('alarm-overlay').style.display = 'none';
    document.getElementById('verify-screen').style.display = 'block';
}

function checkRageValue() {
    const userInput = document.getElementById('user-input').value;
    
    // Compare floats carefully
    if (parseFloat(userInput).toFixed(2) === rageValue) {
        alert("SYSTEM UNLOCKED. \n\nAgent 3000 has landed.");
        window.location.href = "level2.html"; 
    } else {
        alert(`ACCESS DENIED.\n\nRequired: ${rageValue}%\nEntered: ${parseFloat(userInput).toFixed(2)}%\n\nCRASH IMMINENT...`);
        location.reload(); 
    }
}