const itemForm = document.getElementById('itemForm');
const itemInput = document.getElementById('itemInput');
const errorMessage = document.getElementById('errorMessage');
const itemList = document.getElementById('daftar');

itemForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const itemValue = itemInput.value.trim();

    if (itemValue === '') {
        errorMessage.textContent = "Field tidak boleh kosong";
        itemInput.classList.add('invalid');
        itemInput.classList.remove('valid');
    }

    else {
        errorMessage.textContent = "";
        itemInput.classList.remove('invalid');
        itemInput.classList.add('valid');

        const newItem = document.createElement('li');
        newItem.textContent = inputValue;
        itemList.append(newItem);
        itemInput.value = '';
    }
});
