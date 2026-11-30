function initStepper(root) {
    const steps = [...root.querySelectorAll(".stepper__step")];
    const nextButton = root.querySelector(".stepper__next");
    const backButton = root.querySelector(".stepper__back");
    const submitButton = root.querySelector(".stepper__submit");
    const counter = root.querySelector(".stepper__count");
    const length = steps.length;
    
    let current = 0;

    show(current);

    root.addEventListener("click", (e) => {
        const next = e.target.classList.contains("stepper__next");
        const back = e.target.classList.contains("stepper__back");

        if(next) {
            goNext();
        }
        else if(back) {
            if (current - 1 >= 0) {
                current--;
                show(current);
                focusFirstField();
            }
        }
    })

    root.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
        if (current < length - 1) {
            e.preventDefault();   // stop the browser's implicit submit
            goNext();
        }
    });

    function show(current) {
        // show only current page
        steps.forEach((step, index) => {
            if (index === current){
                step.classList.remove("is-inactive");
            } else {
                step.classList.add("is-inactive");
            }
        })

        if (current === 0) {
            submitButton.classList.add("is-hidden");
            backButton.classList.add("is-hidden");
            nextButton.classList.remove("is-hidden");
        } else if (current === length - 1) {
            nextButton.classList.add("is-hidden");
            backButton.classList.remove("is-hidden");
            submitButton.classList.remove("is-hidden");
        } else {
            nextButton.classList.remove("is-hidden");
            backButton.classList.remove("is-hidden");
            submitButton.classList.add("is-hidden");
        }

        //update step indicator
        counter.textContent = `${current + 1} / ${length}`;
    }

    function currentStepIsValid() {
        const fields = steps[current].querySelectorAll("input, select, textarea");
        return [...fields].every(field => field.reportValidity());
    }

    function goNext() {
        if (currentStepIsValid() && current + 1 <= length - 1) {
            current++;
            show(current);
            focusFirstField();
        }
    }

    function focusFirstField() {
        steps[current].querySelector("input, select, textarea")?.focus();
    }
}

document.querySelectorAll(".stepper").forEach(initStepper);
