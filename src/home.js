
export const content = document.getElementById('content');


let isCreated = false;

export function homeDOM(){
   
    content.innerHTML = '';
    isCreated = true;
    
    const homeContent = document.createElement('div');
    homeContent.classList = 'home-content';
    const header = document.createElement('h1');
    const paragraph = document.createElement('p');
    const aboutUs = document.createElement('button');
    paragraph.classList = 'paragraph';
    // paragraph.textContent = 'Professional ambient, with delicate lighting and clean area. Wonderful smells from our open kitchen, amazing fragrance, sending the guests into a different dimension.';
    paragraph.textContent = 'Bringing the best food on your plate, since 1980';

    header.id = 'header';
    header.textContent = 'Welcome to our restaurant';

    aboutUs.classList = 'abtBtn';
    aboutUs.textContent = 'About Us';
    
   
    content.appendChild(homeContent);
    homeContent.appendChild(paragraph);
    homeContent.insertAdjacentElement("afterbegin", header);
    homeContent.appendChild(aboutUs);
}