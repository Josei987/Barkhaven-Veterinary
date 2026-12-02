loginRequest("./not-logged-in.html"); // checks this first, if good return email if no, redirect to this
const form = document.getElementById('appointmentForm');
const successMessage = document.getElementById('successMessage');
const ownerSelect = document.getElementById('owner');
const petSelect = document.getElementById('pet');

async function init() {
    const me = await loginRequest("./not-logged-in.html");
    if (!me){
        return;
    }

    ownerSelect.replaceChildren();
    const ownerOption = document.createElement('option');
    ownerOption.value = me.userId;
    ownerOption.textContent = me.firstName + " " + me.lastName;
    ownerSelect.append(ownerOption);

    const petResponse = await fetch('/api/pets');
    if (!petResponse.ok){
        return;
    }
    const pets = await petResponse.json();

    const placeHolder = document.createElement('option');
    placeHolder.value = "";
    placeHolder.textContent = pets.length === 0 ? "No pets have been added yet, Please add a pet first." : "Select pet";
    placeHolder.disabled = true;
    placeHolder.selected = true;
    petSelect.replaceChildren(placeHolder);

    pets.forEach((pet) => {
        const option = document.createElement('option');
        option.value = pet.petId;
        option.textContent = pet.petName;
        petSelect.append(option);
    });

    init();

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const data = {
            petId: Number(form.elements['pet'].value),
            apptType: form.elements['visitType'].value,
            vet: form.elements['vet'].value,
            date: form.elements['date'].value,
            time: form.elements['time'].value,
            reason: form.elements['reason'].value
        }

        try{
            const response = await fetch('/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (response.status === 401) {
                window.location.href = "./not-logged-in.html";
                return;
            }

            if (!response.ok) {
                throw new Error("Server responsed with " + response.status);
            }

            await response.json();
            successMessage.classList.add('success-message--visible');
            form.reset();
            setTimeout(() => successMessage.classList.remove('success-message--visible'), 5000);
        } catch (error){
            console.error("Booking failed ", error);
        }
    })
}
