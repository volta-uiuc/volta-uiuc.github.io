const form=document.querySelector('#application');
const checks=[...form.querySelectorAll('#subteams input[type="checkbox"]')];
const other=document.querySelector('#other-subteam');
const response=document.querySelector('#other-response');
function validate(){checks[0].setCustomValidity(checks.some(c=>c.checked)?'':'Please choose at least one subteam.');response.disabled=!other.checked;response.required=other.checked;response.setCustomValidity(other.checked&&!response.value.trim()?'Please describe your other interest.':'');}
checks.forEach(c=>c.addEventListener('change',validate));response.addEventListener('input',validate);validate();
form.addEventListener('submit',()=>{document.querySelector('#form-status').textContent='Complete any prompts in the Google Forms tab and check its confirmation to verify your submission.';});
