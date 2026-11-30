loginRequest("./not-logged-in.html");
const errorBox = document.getElementById("form-error");
const speciesSelect = document.getElementById('species');
const breedSelect = document.getElementById('breed');
const petForm = document.querySelector('.add-pet-form');

const breedsBySpecies = {
    cat: ['Domestic Shorthair', 'Domestic Longhair', 'Siamese', 'Persian', 'Maine Coon', 'Ragdoll', 'Bengal', 'Other', 'Mixed', 'Unknown'],
    dog: ['Labrador Retriever', 'German Shepherd', 'Golden Retriever', 'French Bulldog', 'Poodle', 'Bulldog', 'Beagle', 'Corgi', 'Pug', 'Other', 'Mixed', 'Unknown']
};

speciesSelect.addEventListener('change', () => {
    const breeds = breedsBySpecies[speciesSelect.value];
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Select a breed';
    placeholder.disabled = true;
    placeholder.selected = true;

    breedSelect.replaceChildren(placeholder);
    breeds.forEach((breed) => {
        const option = document.createElement('option');
        option.value = breed.toLowerCase().replaceAll(' ', '-');
        option.textContent = breed;
        breedSelect.append(option);
    });
    breedSelect.disabled = false;
});

//allows for readable data in db
//instead of golden-retriever it'll be
//Golden Retriever
function selectedText(select){
    return select.selectedOptions[0].textContent;
}

function optionalValue(value){
    const trimmed = value.trim();
    return trimmed === '' ? null: trimmed;
}

petForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorBox.textContent="";

    const data = {
        petName: petForm.elements['petName'].value.trim(),
        age: Number(petForm.elements['age'].value),
        weight: petForm.elements['weight'].value.trim(),
        species: selectedText(speciesSelect),
        breed: selectedText(breedSelect),
        gender: selectedText(petForm.elements['gender']),
        spayedOrNeutered: selectedText(petForm.elements['alteredStatus']),
        priorConditions: optionalValue(petForm.elements['priorConditions'].value),
        medications: optionalValue(petForm.elements['medications'].value),
        notes: optionalValue(petForm.elements['notes'].value)
    };

    try{
        const response = await fetch('/api/pets' , {
            method: "POST",
            headers: { 'Content-type' : 'applicaiton/json'},
            body: JSON.stringify(data)
        });
        
        if(response.status === 201){
            window.location.assign('./add-pet-success.html');
            return;
        }
        if(response.status === 401){
            window.location.href = './not-logged-in.html';
            return;
        }
        errorBox.textContent = "Could not add your pet. Please check the form and try again. ";
    } catch(error){
        errorBox.textContent = "Could not reach the server, please try again. ";
    }
});

