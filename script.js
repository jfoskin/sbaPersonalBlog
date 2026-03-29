// alert("hello");

//Declare Variables

const posts = JSON.parse(localStorage.getItem("posts")) || [];
let issueTitle = document.getElementById("issueTitle");
let issueDetails = document.getElementById("details");
const listOfIssues = document.getElementById("listOfIssues");
const submitBtn = document.getElementById("addIssueBtn");
const form = document.querySelector("form");

//Declare Functions

function addIssue() {
	const issue = document.createElement("li");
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
		issueTitle: issueTitle.value.trim(),
		issueDetails: issueDetails.value.trim(),
	});
	localStorage.setItem("posts", JSON.stringify(posts));

	// console.log(posts);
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
	console.log(e.target);
	if (e.target.classList.contains("remove")) {
		let item = e.target.closest("li");
		console.log(item);
		item.remove();
		for (post of posts) {
			localStorage.removeItem(post);
		}
	} else if (e.target.classList.contains("edit")) {
		handleEdit(e);
		// let editMessage = e.target.nextElementSibling;
		// let editBox = document.createElement("textarea");
	}
}

function handleEdit(e) {
	let editMessage = e.target;

	let modalContent = document.createElement("div");
	let editBox = document.createElement("textarea");
	console.log(editMessage);
	console.log(e);
	modalContent.classList = "modalContent";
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
