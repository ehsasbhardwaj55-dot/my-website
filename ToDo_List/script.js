function addTask(event){
	event.preventDefault() ;

	let input = document.getElementById("taskInput") ;
	let task = input.value ;

	if (task === ""){
		alert("please enter a task !") ;
		return ;
	}

	let li = document.createElement("li")
	li.innerHTML = task ;

	document.getElementById("taskList").appendChild(li) ;

	input.value = "" ;
	
}