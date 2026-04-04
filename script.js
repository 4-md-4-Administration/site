function scrollToSection(id) {
  const section = document.getElementById(id);
  if(section){
    section.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}

const textarea = document.getElementById('msg');
  const counter = document.getElementById('counter');

  textarea.addEventListener('input', () => {
    const length = textarea.value.length;
    counter.textContent = `${length}/300`;
  });


  // Подключение Supabase
const supabaseUrl = 'https://xnqmufjppkknexqoykkb.supabase.co';
const supabaseKey = 'sb_publishable_qYO3nuXgJch66X8OxHdkbg_cpDh5F7N';

const client = window.supabase.createClient(supabaseUrl, supabaseKey);


// загрузка услуг
async function loadServices() {
  const { data, error } = await client
    .from('services')
    .select('id, Name');

  const select = document.getElementById("serviceSelect");

  if (error) {
    console.error(error);
    return;
  }

  select.innerHTML = '<option value="">Выберите услугу</option>';

  data.forEach(service => {
    const option = document.createElement("option");
    option.value = service.id;
    option.textContent = service.Name;
    select.appendChild(option);
  });
}


// отправка формы
document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const { error } = await client
    .from('Clients')
    .insert([
      {
        "Name": formData.get("name"),
        "E-mail": formData.get("email"),
        "Phone Number": formData.get("phone"),
        "service_id": formData.get("service_id"),
        "Message": formData.get("message")
      }
    ]);

  if (error) {
    console.error(error);
    alert("Ошибка");
  } else {
    alert("Отправлено");
    e.target.reset();
  }
});


loadServices();