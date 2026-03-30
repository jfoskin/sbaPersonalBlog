// alert("hello");

//Declare Variables

const posts = JSON.parse(localStorage.getItem("posts")) || [];
let issueTitle = document.getElementById("issueTitle");
let issueDetails = document.getElementById("details");
const listOfIssues = document.getElementById("listOfIssues");
const submitBtn = document.getElementById("addIssueBtn");

const form = document.querySelector("form");
const updateForm = document.querySelector(".updateForm");

//Declare Functions
// localStorage.clear();
// function uid() {
// 	return Date.now().toString(36) + Math.random().toString(36).substr(2);
// }

function addIssue() {
	const issue = document.createElement("li");
	let uid = Date.now().toString(36) + Math.random().toString(36);
	let date = new Date();

	issue.innerHTML = `<div id='issuegroup'>
	<h4>${issueTitle.value}</h4>
	<p>${issueDetails.value}</p>
	<button class='edit'>Edit</button>
	<div class='modalBg'>
	<div class='modalContent'></div>
	</div>
	<button class='remove'>Delete</button>
	</div>`;

	posts.push({
		id: uid,
		issueTitle: issueTitle.value.trim(),
		issueDetails: issueDetails.value.trim(),
		createdAt: date,
	});
	// localStorage.setItem("posts", JSON.stringify(posts));

	console.log(posts);
	listOfIssues.appendChild(issue);

	issueTitle.value = "";
	issueDetails.value = "";
}
function handleSubmit(e) {
	e.preventDefault();
	if (issueTitle.value === "") {
		issueTitle.setCustomValidity("Enter a Title for your user");
	} else if (issueDetails.value === "") {
		issueDetails.setCustomValidity("Enter Issue Details");
	}
	addIssue();
}

function handleClick(e) {
	// console.log(e.target);
	if (e.target.classList.contains("remove")) {
		let item = e.target.closest("li");
		// console.log(item);
		item.remove();
		for (post of posts) {
			localStorage.removeItem(post);
		}
	} else if (e.target.classList.contains("edit")) {
		document.querySelector(".modalBg").style.display = "block";
		handleEdit(e);
		// let editMessage = e.target.nextElementSibling;
		// let editBox = document.createElement("textarea");
	}
}

function handleEdit(e) {
	let editMessage = e.target;
	const modalContent = document.querySelector(".modalContent");
	const close = document.createElement("div");
	let modalEditContent = document.createElement("form");

	let editTitle = document.createElement("input");
	let editBox = document.createElement("textarea");
	let update = document.createElement("button");

	update.classList = "updateIssue";
	modalEditContent.classList = "updateForm";
	update.textContent = "Update";
	close.classList = "close";
	close.textContent = `+`;
	console.log(editMessage);
	console.log(modalContent);
	// console.log(modalEditContent);
	// console.log(e);

	modalEditContent.appendChild(editTitle);
	modalEditContent.appendChild(editBox);
	modalEditContent.appendChild(update);
	modalContent.appendChild(close);
	modalContent.appendChild(modalEditContent);

	close.addEventListener("click", function (e) {
		document.querySelector(".modalBg").style.display = "none";
	});

	// updateForm.addEventListener("submit", function (e) {
	// 	for (post of posts) {
	// 		console.log(post)
	// 		post.issueTitle = editTitle.value;
	// 		post.issueDetails = editBox.value;
	// 	}
	// });
}

//Call Functions
form.addEventListener("submit", handleSubmit);
listOfIssues.addEventListener("click", handleClick);

window.addEventListener("load", function () {
	for (post of posts) {
		const savedPosts = document.createElement("li");
		// console.log(post);
		savedPosts.innerHTML = `<div id='issuegroup'>
		<h4>${post.issueTitle}</h4>
		<p>${post.issueDetails}</p>
		 <button class='edit'>Edit</button>
		 <div class='modalBg'>
		 <div class='modalContent'></div>
		 </div>
		 <button class='remove'>Delete</button>
		 </div>`;

		listOfIssues.appendChild(savedPosts);
	}
});
