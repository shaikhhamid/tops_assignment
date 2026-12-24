
document.addEventListener("DOMContentLoaded", function () {

    const blockFilter = document.getElementById("block-filter");
    const loadButton = document.getElementById("load-notices");
    const noticeArea = document.getElementById("notice-area");

    function loadNotices(value) {

        noticeArea.textContent = "Loading notices...";

        let url = "https://jsonplaceholder.typicode.com/posts";

        if (value !== "") {
            url += "?userId=" + encodeURIComponent(value);
        }

        fetch(url)
            .then(function (response) {

                if (!response.ok) {
                    throw new Error("HTTP error: " + response.status);
                }

                return response.json();

            })
            .then(function (data) {

                noticeArea.innerHTML = "";

                if (data.length === 0) {
                    noticeArea.textContent =
                        "No notices for this block";
                    return;
                }

                data.forEach(function (post) {

                    const notice = document.createElement("div");
                    notice.className = "notice";

                    const title = document.createElement("h3");
                    title.textContent = post.title;

                    const body = document.createElement("p");
                    body.textContent = post.body;

                    notice.append(title, body);
                    noticeArea.appendChild(notice);

                });

            })
            .catch(function (error) {

                console.error(error);

                noticeArea.textContent =
                    "Could not load notices. Check your internet.";

            });

    }

    loadButton.addEventListener("click", function () {
        loadNotices(blockFilter.value);
    });

    blockFilter.addEventListener("change", function () {
        loadNotices(blockFilter.value);
    });

});
