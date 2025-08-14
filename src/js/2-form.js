

const formData = { email: "", message: "" };
const ST_KEY = "feedback-form-state";

const form = document.querySelector('.feedback-form');
const emailInput = form.elements.email;
const messageInput = form.elements.message;



form.addEventListener('input', event => {
    const {name, value} = event.target;

    // or 
    // const name = event.target.name;
    // const value = event.target.value;


// відпрацбовує делегування 
    formData[name] = value;
 
    // або 
    // if (name === "email") {
    //     formData.email = value;
    //   } else if (name === "message") {
    //     formData.message = value;
    //   }


    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
})



// відновлюєм дані після перезав сторінки 
const savedData = localStorage.getItem(STORAGE_KEY);






    if(savedData) {

        const parsedData = JSON.parse(savedData);

    //    підставляєм значення з локал сторедж в наші форми 
        emailInput.value = parsedData.email || '';
        messageInput.value = parsedData.message|| '';
    

        // оновлюєм внутр змінну обєкта формдата, щоб збігалась 
        // з формою і містила актуальний стан, а не починалась з 
        // порожніх полів 

        formData.email = parsedData.email || '';
        formData.message = parsedData.message || '';

    }


    form.addEventListener('submit', event => {
        event.preventDefault();
    
        if(formData.email === '' || formData.message === '') {
            alert("Fill please all fields");
            return;
        }
    
        console.log(formData);
        
    
      localStorage.removeItem(ST_KEY);
      form.reset();
    
      formData.email = '';
      formData.message = '';
       
    })
