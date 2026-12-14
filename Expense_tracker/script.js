const categorySelect = document.getElementById("category");

const otherCategoryGroup = document.getElementById("other-category-group");

categorySelect.addEventListener("change", function() {

    if (categorySelect.value === "other") {
        otherCategoryGroup.hidden = false;
    } 
    else {
        otherCategoryGroup.hidden = true;
    }

});