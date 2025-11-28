

function cranny() {
    var crannyButton = document.getElementById("crannySwitch");
    var crannyUnlockText = document.getElementById("crannyUnlockText");
    var crannyLockText = document.getElementById("crannyLockText");


    if (crannyButton.checked == true) {
        crannyUnlockText.style.display = "block";
        crannyLockText.style.display = "none";

    } else {
        crannyUnlockText.style.display = "none";
        crannyLockText.style.display = "block";

    }
    
}

