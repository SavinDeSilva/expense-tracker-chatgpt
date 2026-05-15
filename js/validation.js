
function validateForm(
title,
amount,
category,
type
){

if(!title.trim() || !category || !type){

return "All fields are required";

}

if(isNaN(amount) || Number(amount) <= 0){

return "Amount must be greater than 0";

}

return null;

}
