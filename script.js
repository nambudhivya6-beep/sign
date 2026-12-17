
// PAGE NAVIGATION

function showPage(pageName) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    window.scrollTo(0, 0);
}


// LOGIN

document.getElementById("loginForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        if (email && password.length >= 4) {

            alert("Welcome to SignGen AI!");

            showPage("dashboard");

        } else {

            alert("Enter valid login details.");

        }
    }
);


// VIDEO UPLOAD

let videoFile = document.getElementById("videoFile");

let fileName = document.getElementById("fileName");

let continueBtn = document.getElementById("continueBtn");

let selectedVideo = null;

let videoURL = null;


videoFile.addEventListener("change", function() {

    let file = this.files[0];

    if (file) {

        if (!file.type.startsWith("video/")) {

            alert("Please select a valid video.");

            this.value = "";

            continueBtn.disabled = true;

            return;
        }

        selectedVideo = file;

        fileName.innerText = "Selected: " + file.name;

        continueBtn.disabled = false;

    }

});


// VIDEO PREVIEW

continueBtn.addEventListener("click", function() {

    if (selectedVideo) {

        if (videoURL) {
            URL.revokeObjectURL(videoURL);
        }

        videoURL = URL.createObjectURL(selectedVideo);

        document.getElementById("videoPreview").src = videoURL;

        document.getElementById("videoTitle").innerText =
            "Video: " + selectedVideo.name;

        showPage("translation");

    } else {

        alert("Please upload a video first.");

    }

});
