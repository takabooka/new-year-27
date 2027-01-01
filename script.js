const button = document.getElementById("continueBtn");
const container = document.getElementById("mainContainer");

button.addEventListener("click", function() {

    container.innerHTML = `
        <h1>First of all...</h1>
        <p>HAPPY NEW YEAR 2027!!!</p>
        <p>But first... I have a question.</p>
        <button id="nextBtn">Continue</button>
    `;

    const nextBtn = document.getElementById("nextBtn");

    nextBtn.addEventListener("click",function() {

        container.innerHTML = `
            <h1>iMPORTANT QUESTION</h1>
            <p>Will you be my best friend forever?</p>

            <button id="yesBtn">YES</button>
            <button id="noBtn">NO</button>

            <p id="response"></p>
        `;

        const yesBtn = document.getElementById("yesBtn");
        const noBtn = document.getElementById("noBtn")
        const response = document.getElementById("response")

        let attempts = 0;

        const messages = [
            "Are you sure?",
            "Seriously???!!!",
            "Broooo that's not an option!!!",
            "This is not an acceptable answer, you know that!!!!",
            "GO PRESS YES !!!!!",
        ];
        noBtn.addEventListener("mouseenter", function() {
            const maxX = window.innerWidth - noBtn.offsetWidth -20;
            const maxY = window.innerHeight - noBtn.offsetHeight - 20;

            noBtn.style.position = "fixed"
            noBtn.style.left = Math.random() * maxX + "px";
            noBtn.style.top = Math.random() * maxY + "px";

            response.textContent=messages[
                Math.min(attempts, messages.length - 1)
            ];

            attempts++;

        });


        yesBtn.addEventListener("click",function(){

            container.innerHTML = `
            <h1> good choice </h1>
            <p> You are a True True True friend! </p>
            <p> You have been forced to sign the... </p>
            <p> Permanent Friendship contract </p>
            <p> Please review your contract carefully (Idc if you don't agree the terms)</p>

            <div class = "clipboard">

                <div class="clip"></div>

                <div class="paper">

                    <h2> Friendship Contract </h2>
                    <p class="subtitle">Official document</p>

                    <hr>


                    <h3>True True Friend forever </h3>
                    <p> Cannot be changed under any circumstances</p>
                    <p> Duration : Permeanent </p>

                    <hr>

                    <p> Date: 01/01/2027 </p>

                   <img 
                   src = "wax-seal.png"
                   class = "seal"
                   id = "waxSeal"
                   alt= "Friendship wax seal"
                   >
            </div>
        </div>

        <p> Stamp to confirm</p>

        <button id="agreeBtn"> I agree to terms </button>
        <p id="signstatus"></p>
        <button id="letterBtn" style = "display:none">
            Neeeexxxxt!
        </button>
    `;

    const agreeBtn = document.getElementById("agreeBtn");
    const waxSeal = document.getElementById("waxSeal");
    const signstatus = document.getElementById("signstatus");
    const letterBtn = document.getElementById("letterBtn");
    
    agreeBtn.addEventListener("click",function() {

        waxSeal.classList.add("sealed");

        signstatus.textContent =
            "Contract officially sealed";
        
        agreeBtn.style.display="none";

        letterBtn.style.display = "inline-block";
    });

    letterBtn.addEventListener("click",function() {

        container.innerHTML = `
            <h1> CONTRACT ACCEPTED </h1>
            <p>Something here...</p>
            <p>⬇️⬇️⬇️⬇️⬇️⬇️⬇️ </p>


            <img src="envelope.png" alt="Open the letter" class="envelope" id="envelope">

            <button id="openLetterBtn">Open my letter</button>

            <div id="letterContent" class="letter-content">

                <h2>Pamela,</h2>

                <p>
                    HAPPY NEW YEAR!!! Can't believe is 2027 already...
                </p>

                <p>
                    Thank you for being my friend for the past 1931 days :)
                </p>

                <p>
                    We need to hang out cause I haven't give you your card and gift 🥳🥳🥳
                </p>

                <p>
                    You will see more stuff in your christmas card,so I will leave this short for now 😁
                </p>

                <p class="signature">
                    Tirzah
                </p>

            </div>
        `;

        const openLetterBtn =
            document.getElementById("openLetterBtn");

        const letterContent =
            document.getElementById("letterContent");

        const envelope =
            document.getElementById("envelope");

        openLetterBtn.addEventListener("click", function() {

            envelope.style.display = "none";

            letterContent.classList.add("show");

            openLetterBtn.style.display = "none";
        });
    });
});
});
});

<div id="mobileWarning">
    <h1>Oops!</h1>
    <p>This website is designed for laptops and desktops.</p>
    <p>Please open it on a computer for the best experience!</p>
    <p>💌 Happy New Year 2027!</p>
</div>
