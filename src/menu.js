
import { content } from "./home";



const menu =
    {
        "APPETIZER": { item: ['Spinach Dip with Crostini', 'Crispy Buffalo Cauliflower Bites', 'Bruschetta Trio', 'Smoked Salmon Cucumber Rounds', 'Stuffed Jalapeno Poppers'], price: 5}, 

        "MAIN COURSE": { item:['Prime Rib with Red Wine Reduction', 'Lobster Tail with Garlic Butter', 'Vegetarian Eggplant Parmesan', 'Beef Tenderloin Medallions with Mushroom Sauce', 'Chicken Marsala with Creamy Polenta', 'Seared Scallops with Lemon Caper Sauce', 'Vegetable Stir-Fry with Tofu in Ginger Soy Glaze'], price: 8},

        "DRINKS":{ item: ['Tropical Paradise Punch', 'Sparkling Berry Lemonade', 'Iced Caramel Macchiato', 'Minty Mojito', 'Espresso Martini', 'Mango Tango Smoothie ', 'Classic Old-Fashioned', 'Strawberry Kiwi Infused Water'], price: 3},

        "DESSERTS":{ item: ['Triple Chocolate Fudge Cake', 'Raspberry White Chocolate Cheesecake', 'Tiramisu Parfait', 'Warm Apple Crisp with Vanilla Ice Cream', 'Red Velvet Cupcakes with Cream Cheese Frosting'], price: 5} 
        
}


    

export function menuDom(){
    
  
    content.innerHTML = '';
    const courseContainer = document.createElement('div');
    courseContainer.classList = 'course-container';
    const headMenu = document.createElement('h1');
    const headWrapper = document.createElement('div');
    headWrapper.classList = 'head-wrapper';

    headMenu.classList = 'head-menu';
    headMenu.textContent = 'Menu';
    headWrapper.appendChild(headMenu);
    courseContainer.appendChild(headWrapper);
    for(let name in menu){
        let value = menu[name];
        let p = value.price;
        
        const menuTitle = document.createElement('h3');
        menuTitle.classList = 'menu-title';
        
        const titleWrapper = document.createElement('div');
        titleWrapper.classList = 'title-wrapper';

        const coursePrice = document.createElement('span');
        

        coursePrice.textContent = `$${p}`;
        
        /* coursePrice.textContent = menu.price; */
        /* console.log(name); */ //name is the name of the course: Appetizer and so on;
        /* console.log(value); */ //value is the food list of each course;
        
        const container = document.createElement('div');

        container.classList = 'menu-courses';
        menuTitle.textContent = name;
        content.appendChild(courseContainer);
        titleWrapper.appendChild(menuTitle);
        titleWrapper.appendChild(coursePrice);
        container.appendChild(titleWrapper);
        courseContainer.appendChild(container);
        

        const ul = document.createElement('ul');

        
        for(let items of value.item){
            const listItems = document.createElement('li');
            listItems.textContent = items;
            
            container.appendChild(ul);
            ul.appendChild(listItems);
            
            
          
        }
        /* console.log(name);
        console.log(value); */
    }
    
}