import {content} from './home';

const field = [
    {labelFor: 'name', inputType: 'text', id: 'name', labelText: 'Full Name', placeholder: 'Enter your name'},
    {labelFor: 'email', inputType: 'email', id: 'email', labelText: 'Email', placeholder: 'Enter your email'},
    {labelFor: 'phone', inputType: 'tel', id: 'phone', labelText: 'Phone', placeholder: 'Enter your number'},
    {labelFor: 'start', inputType: 'date', id: 'calendar-date', labelText: 'Booking date'},
    
]



export function contactDOM(){
    content.innerHTML = '';
    const contactForm = document.createElement('div');
    const form = document.createElement('form');
    const button = document.createElement('button');
    const headContent = document.createElement('div');
    const textArea = document.createElement('textarea');
    const textLabel = document.createElement('label');
    const formGroup = document.createElement('div');
    const booking = document.createElement('h2');
    booking.textContent = 'Book your reservation down below';
    booking.classList = 'booking';
    headContent.appendChild(booking);

    formGroup.classList = 'form-group';
    textLabel.setAttribute('for', 'message');
    textLabel.textContent = 'Message';
    textArea.setAttribute('id', 'message');
    textArea.setAttribute('name', 'message');
    textArea.setAttribute('rows', '8');
    textArea.setAttribute('cols', '40');

    formGroup.appendChild(textLabel);
    formGroup.appendChild(textArea);
    

    headContent.classList = 'head-content';
    contactForm.appendChild(headContent);

    contactForm.classList = 'contact-form';
    contactForm.appendChild(form);
    button.classList = 'submit-btn';
    button.textContent = 'Submit';
    
    for(let f in field){
        
        let value = field[f];
        const formGroup = document.createElement('div');
        const label = document.createElement('label');
        const input = document.createElement('input');


        formGroup.classList = 'form-group';
        label.setAttribute('for', value.labelFor);
        input.setAttribute('type', value.inputType);
        input.setAttribute('id', value.id);
        input.setAttribute('required', true);
        input.setAttribute('placeholder', value.placeholder);

        formGroup.appendChild(label);
        formGroup.appendChild(input);
        form.appendChild(formGroup);
        
        label.textContent = value.labelText;


    }
    content.appendChild(contactForm);
    form.appendChild(formGroup);
    
    form.appendChild(button);
}

