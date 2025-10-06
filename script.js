document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado, iniciando script...');
    

    const container = document.querySelector(".container");
    const btnSignIn = document.getElementById("btn-sign-in");
    const btnSignUp = document.getElementById("btn-sign-up");
    const btnLogin = document.getElementById("btnLogin");
    const btnRegister = document.getElementById("btnRegister");
    const btnLogout = document.getElementById("btnLogout");
    const dashboard = document.getElementById("dashboard");
    const loginContainer = document.getElementById("login");


    console.log('Elementos encontrados:', {
        container: !!container,
        btnSignIn: !!btnSignIn,
        btnSignUp: !!btnSignUp,
        btnLogin: !!btnLogin,
        btnRegister: !!btnRegister,
        btnLogout: !!btnLogout,
        dashboard: !!dashboard,
        loginContainer: !!loginContainer
    });


    if (btnSignIn) {
        btnSignIn.addEventListener("click", () => {
            console.log('Click en botón sign in');
            container.classList.remove("toggle");
        });
    }

    if (btnSignUp) {
        btnSignUp.addEventListener("click", () => {
            console.log('Click en botón sign up');
            container.classList.add("toggle");
        });
    }


    function showDashboard() {
        console.log('Ejecutando showDashboard...');
        
        if (loginContainer) {
            loginContainer.style.display = "none";
            console.log('Login container oculto');
        }
        
        if (dashboard) {
            dashboard.classList.remove("hidden");
            dashboard.style.display = "flex";
            console.log('Dashboard mostrado');
            

            setTimeout(() => {
                const sidebar = document.querySelector(".sidebar");
                if (sidebar) {
                    sidebar.classList.add("show");
                    console.log('Sidebar animado');
                }
            }, 100);
        }
    }


    function showLogin() {
        console.log('Ejecutando showLogin...');
        
        if (dashboard) {
            dashboard.style.display = "none";
            dashboard.classList.add("hidden");
            
            const sidebar = document.querySelector(".sidebar");
            if (sidebar) {
                sidebar.classList.remove("show");
            }
        }
        
        if (loginContainer) {
            loginContainer.style.display = "flex";
            console.log('Login container mostrado');
        }
    }

    if (btnLogin) {
        btnLogin.addEventListener("click", function(e) {
            console.log('Click en botón login');
            e.preventDefault();
            showDashboard();
        });
    }

    if (btnRegister) {
        btnRegister.addEventListener("click", function(e) {
            console.log('Click en botón register');
            e.preventDefault();
            showDashboard();
        });
    }

    if (btnLogout) {
        btnLogout.addEventListener("click", function() {
            console.log('Click en botón logout');
            showLogin();
        });
    }

    const menuLinks = document.querySelectorAll('.sidebar .menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            menuLinks.forEach(l => {
                l.style.backgroundColor = '';
                l.style.color = 'white';
            });
            
            this.style.backgroundColor = 'rgba(253, 149, 61, 0.2)';
            this.style.color = '#FD953D';
            
            const section = this.getAttribute('href').substring(1);
            console.log(`Navegando a sección: ${section}`);
            
            updateContent(section);
        });
    });

    function updateContent(section) {
        const content = document.querySelector('.content');
        if (!content) return;

        const contentMap = {
            'platillos': {
                title: 'Gestión de Platillos',
                description: 'Administra el menú de tu restaurante, precios y disponibilidad.'
            },
            'bebidas': {
                title: 'Gestión de Bebidas', 
                description: 'Controla el inventario de bebidas y crea promociones.'
            },
            'ingredientes': {
                title: 'Control de Ingredientes',
                description: 'Monitorea el stock de ingredientes y proveedores.'
            },
            'empleados': {
                title: 'Gestión de Personal',
                description: 'Administra horarios, roles y información de empleados.'
            },
            'finanzas': {
                title: 'Panel Financiero',
                description: 'Revisa reportes de ventas, gastos y ganancias.'
            }
        };

        const sectionData = contentMap[section] || {
            title: 'Panel de Control',
            description: 'Selecciona una opción del menú para comenzar.'
        };

        const h1 = content.querySelector('h1');
        const p = content.querySelector('p');
        
        if (h1) h1.textContent = sectionData.title;
        if (p) p.textContent = sectionData.description;
    }

    console.log('Script completamente inicializado');
});