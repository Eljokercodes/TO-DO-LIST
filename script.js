let theInput = document.querySelector('.add-task input');
let theAddButton = document.querySelector(".add-task  .plus");

let tasksContainer = document.querySelector(".tasks-content");

let tasksCount =document.querySelector('.task-counts span');
let tasksCompleted =document.querySelector('.task-completed span');

//focus on input field

window.onload = function(){
    theInput.focus();
}

// adding the task

theAddButton.onclick = function(){
    // if input is Empty
    if(theInput.value === ''){
        console.log('no value')
    }else {
        let noTasksMsg = document.querySelector('.no-tasks-messages');

        if (document.body.contains(document.querySelector('.no-tasks-messages'))){
            // remove no task message
        noTasksMsg.remove();
        }

        
        // create span element
        let mainSpan = document.createElement('span');

        // craete btn delete
        let deleteBtn = document.createElement('span');

        //create the  text to span 
        let text = document.createTextNode(theInput.value);

        //create the  text to Delete 
        let deleteText = document.createTextNode('Delete');

        //add text to span  
        mainSpan.appendChild(text);
        // add class to span 
        mainSpan.className = 'task-box'

        //add text to span to delete btn
        deleteBtn.appendChild(deleteText);

        // add class to delete button
        deleteBtn.className = 'delete';
        
        // add delete button to main span
        mainSpan.appendChild(deleteBtn);

        // add the task to the container 
        tasksContainer.appendChild(mainSpan);
        
        //Empty the input
        theInput.value ='';

        //focus on the field
        theInput.focus();

        //claculate tasks
        calculateTasks();
    }
}



document.addEventListener('click',function(e){
    //Delete tasks
    if (e.target.className=='delete'){

        //remove current element
        e.target.parentNode.remove();

        //check number of tasks inside the container 
        if(tasksContainer.childElementCount==0){
            createNoTasks();
        }
    }

    //finish task

    if (e.target.classList.contains('task-box')){

        //toggle class finished
        e.target.classList.toggle('finished');
        
    }

    //claculate tasks
        calculateTasks();
} )


// function to create no tasks message 
function createNoTasks(){
    //create message span element 
    let msgSpan =document.createElement('span') ;
    // create the text messgae 
    let msgTxt = document.createTextNode('No Tasks To Show');
    // add text to message span element 
    msgSpan.appendChild(msgTxt);
    // add class to message span
    msgSpan.className = 'no-tasks-messages';
    // apend the message span element to task container 
    tasksContainer.appendChild(msgSpan)
}

//function to calculate 

function calculateTasks(){
    // calculate all task 
    tasksCount.innerHTML = document.querySelectorAll('.tasks-content .task-box').length;


    // calculate completed tasks
    tasksCompleted.innerHTML = document.querySelectorAll('.tasks-content .finished').length;

}