function nextPage(pageNumber) {

    // Remove active class from all pages

    document
        .querySelectorAll(".page")
        .forEach(function(page) {

            page.classList.remove("active");

        });


    // Show selected page

    document
        .getElementById("page" + pageNumber)
        .classList.add("active");

}