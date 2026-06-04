document.getElementById("sendBtn").addEventListener("click", function() {

    let feedback = document.getElementById("feedback");

    if(feedback.value.trim() === ""){
        alert("Please enter your feedback first.");
        return;
    }

    alert("Your feedback has been received. Thank you for your feedback!");

    feedback.value = "";
});

